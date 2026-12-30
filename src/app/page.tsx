import { Metadata } from 'next'
import Link from 'next/link'
import { getAllBlogPosts } from '@/lib/blog'
import { buildMarketHistory } from '@/lib/market-history'
import { hasCategory, postHref } from '@/lib/post-view'
import { extractQuizBlocks } from '@/lib/quiz'
import { parseQuiz } from '@/lib/quiz-parse'
import { generateStructuredData } from '@/lib/structured-data'
import { getTimeline } from '@/lib/timeline-server'
import { LegacyLinks } from '@/components/home/legacy-links'
import { MarketHistory } from '@/components/home/market-history'
import { QuizBox } from '@/components/home/quiz-box'
import { SeriesPicks } from '@/components/home/series-picks'
import { WeeklyIndex } from '@/components/home/weekly-index'
import { PostLead } from '@/components/posts/post-lead'
import { PostRow } from '@/components/posts/post-row'
import { SectionHead } from '@/components/section-head'

export const metadata: Metadata = {
  title: '투자 인사이트 - 주식, ETF, 채권, 펀드 전문 블로그',
  description: '투자에 대한 깊이 있는 인사이트와 실전 경험을 공유하는 전문 금융 블로그입니다.',
}

/** 최신 글에 보이는 수. 맨 앞 하나는 크게 놓는다 */
const LATEST_COUNT = 8

export default async function HomePage() {
  const { events, series } = await getTimeline()
  const allPosts = (await getAllBlogPosts()).filter((post) => !post.stub)

  // 투자 역사는 위의 그래프가, 주간 정리는 아래의 달별 단추가 보여 준다
  const posts = allPosts.filter((post) => !hasCategory(post, 'History'))
  const [lead, ...rows] = posts.filter((post) => !hasCategory(post, 'Weekly')).slice(0, LATEST_COUNT)

  const seriesCounts = new Map<string, number>()
  for (const { series: name } of allPosts) {
    if (name) seriesCounts.set(name, (seriesCounts.get(name) ?? 0) + 1)
  }

  // 퀴즈가 있는 가장 새 글의 첫 O/X 문제
  const quizPosts = allPosts.filter((post) => post.quizCount)
  const quiz = quizPosts
    .flatMap((post) =>
      extractQuizBlocks(post.content)
        .flatMap(parseQuiz)
        .filter((question) => question.type === 'ox')
        .map((question) => ({ post, question })),
    )
    .at(0)

  const structuredData = generateStructuredData('website', {
    name: '투자 인사이트',
    description: '투자에 대한 깊이 있는 인사이트와 실전 경험을 공유하는 전문 금융 블로그입니다.',
    url: process.env.SITE_URL
  })

  return (
    <div className="mx-auto w-full max-w-page px-gutter">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <LegacyLinks />

      <MarketHistory history={buildMarketHistory(series.sp500.values, events)}>
        <h1 className="text-[clamp(40px,6.2vw,90px)] font-bold leading-[1.12] tracking-[-0.04em]">
          위기마다 무너지는 자리가 다르다
        </h1>
        <p className="mt-[22px] max-w-[520px] text-lg leading-[1.65] text-muted-foreground">
          1900년부터 지금까지 시장을 흔든 사건 {events.length}개를 S&amp;P 500 위에 표시했다. 사건을 고르면 그때 금과
          금리, 한국 증시가 어떻게 움직였는지 보인다.
        </p>
        <Link
          href="/timeline/"
          className="mt-6 inline-flex min-h-12 items-center bg-primary px-[22px] font-semibold text-primary-foreground decoration-2 underline-offset-[5px] hover:underline"
        >
          사건 {events.length}개 견주어 보기
        </Link>
      </MarketHistory>

      <section className="pt-[72px]">
        <SectionHead title="최신 글" more={{ href: '/posts/', label: `글 ${posts.length}편 모두 보기` }} />
        {lead && <PostLead post={lead} />}
        {rows.map((post) => (
          <PostRow key={post.slug} post={post} />
        ))}
      </section>

      <div className="flex flex-wrap items-stretch gap-x-16 gap-y-12 pt-20">
        {quiz && (
          <QuizBox
            question={quiz.question}
            href={`${postHref(quiz.post)}#quiz`}
            total={quiz.post.quizCount ?? 0}
            postCount={quizPosts.length}
          />
        )}
        <SeriesPicks counts={seriesCounts} />
      </div>

      <WeeklyIndex posts={posts.filter((post) => hasCategory(post, 'Weekly'))} />
    </div>
  )
}
