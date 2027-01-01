import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { AdSlot } from '@/components/ad-slot'
import { ArticleAuthor } from '@/components/article/article-author'
import { ArticleColumns } from '@/components/article/article-columns'
import { ArticleLead } from '@/components/article/article-lead'
import { ArticleToc } from '@/components/article/article-toc'
import { EventChart } from '@/components/article/event-chart'
import { RichText } from '@/components/article/rich-text'
import { BlogHtmlEmbed } from '@/components/blog-html-embed'
import { PostRow } from '@/components/posts/post-row'
import { SectionHead } from '@/components/section-head'
import { AD_TAG, withMiddleAd } from '@/lib/ad-position'
import { ADS } from '@/lib/ads'
import { getAllBlogPosts, getBlogPost } from '@/lib/blog'
import { buildEventChart } from '@/lib/event-chart'
import { BLOG_HTML_TAG, isOneLine, parsePost, tocOf } from '@/lib/post-document'
import { hasCategory, postHref } from '@/lib/post-view'
import { ordinalPost, relatedPosts, seriesPosts } from '@/lib/related-posts'
import { generateStructuredData } from '@/lib/structured-data'
import { getTimeline } from '@/lib/timeline-server'

interface ArticlePageProps {
  params: Promise<{
    category: string
    slug: string
  }>
}

/** 구역이 이보다 적으면 차례를 보이지 않는다 */
const MIN_TOC_ITEMS = 3

/** 이보다 긴 차례를 한 줄짜리 머리말 옆에 세우면 오른쪽이 크게 빈다 */
const MAX_TOC_BESIDE_ONE_LINE = 7

export async function generateStaticParams() {
  const posts = await getAllBlogPosts()
  return posts.map((post) => ({
    category: (post.categories[0] || 'etc').toLowerCase(),
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getBlogPost(slug)
  if (!post) return {}

  const images = post.featuredImage ? [post.featuredImage] : []
  return {
    title: post.title,
    description: post.excerpt,
    keywords: [...post.tags, ...post.categories],
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      url: postHref(post),
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [post.author],
      tags: post.tags,
      images: images.map((url) => ({ url, alt: post.title })),
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images,
    },
  }
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { category, slug } = await params
  const post = await getBlogPost(slug)
  if (!post || !hasCategory(post, category)) notFound()

  const document = parsePost(post.content, `/contents/${category}/${slug}/`)
  const toc = tocOf(document, post.blogHtml?.headings)
  const hasToc = toc.length >= MIN_TOC_ITEMS

  const posts = await getAllBlogPosts()
  const series = seriesPosts(post, posts)
  const related = relatedPosts(post, posts)

  const { events, series: marketSeries } = await getTimeline()
  const event = events.find((item) => item.slug === slug)

  const { blogHtml } = post
  const ad = ADS.article
  const components = {
    ...(blogHtml && {
      [BLOG_HTML_TAG]: () => (
        <BlogHtmlEmbed src={blogHtml.src} title={`${post.title} 본문`} headings={blogHtml.headings} ad={ad} />
      ),
    }),
    ...(ad && { [AD_TAG]: () => <AdSlot unit={ad} className="article-ad" /> }),
  }
  const { intro } = document
  const hasOpening = event !== undefined || intro.length > 0
  const isTocBeside =
    hasToc &&
    (event !== undefined || (intro.length > 0 && !(isOneLine(intro) && toc.length > MAX_TOC_BESIDE_ONE_LINE)))
  // 자리를 정하는 것은 위의 판단이 끝난 뒤다. 머리말에 광고 자리가 끼면 한 줄짜리인지 알 수 없다
  const body = ad ? withMiddleAd(document) : document

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateStructuredData('article', post)) }}
      />
      <div className="mx-auto w-full max-w-page px-gutter">
        <article>
          <ArticleLead
            post={post}
            seriesOrder={series.length > 0 ? ordinalPost(series.findIndex((item) => item.slug === slug)) : undefined}
          />

          {hasOpening && (
            <ArticleColumns side={isTocBeside && <ArticleToc items={toc} />} className="border-t-2">
              <div className="article-text">
                {event && <EventChart chart={buildEventChart(event, marketSeries)} />}
                <RichText nodes={body.intro} components={components} />
              </div>
            </ArticleColumns>
          )}
          {hasToc && !isTocBeside && (
            <div className={hasOpening ? 'mt-7' : 'border-t-2 border-foreground pt-6'}>
              <ArticleToc items={toc} />
            </div>
          )}

          {body.sections.map(({ id, heading, body: nodes, linksOnly }, index) => (
            <ArticleColumns
              key={id}
              id={id}
              side={
                <h2 className="text-[30px] font-bold leading-[1.3] tracking-[-0.03em] [&_code]:[font-family:inherit]">
                  <RichText nodes={heading} />
                </h2>
              }
              className={index === 0 && !hasOpening && !hasToc ? 'border-t-2' : 'mt-[52px] border-t'}
            >
              <div className={linksOnly ? 'article-links' : 'article-text'}>
                <RichText nodes={nodes} components={components} />
              </div>
            </ArticleColumns>
          ))}

          <ArticleAuthor tags={post.tags} />
        </article>

        {related.length > 0 && (
          <section className="mt-[76px]">
            <SectionHead title="이어서 읽기" />
            {related.map(({ post: item, relation }) => (
              <PostRow key={item.slug} post={item} relation={relation} />
            ))}
          </section>
        )}
      </div>
    </>
  )
}
