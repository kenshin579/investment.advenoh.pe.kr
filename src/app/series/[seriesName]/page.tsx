import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHead } from '@/components/page-head';
import { PostRow } from '@/components/posts/post-row';
import { getAllBlogPosts } from '@/lib/blog';
import { postHref } from '@/lib/post-view';
import { groupSeries, readingMinutes } from '@/lib/series';
import type { Series } from '@/types/blog';

interface SeriesPageProps {
  params: Promise<{ seriesName: string }>;
}

async function getAllSeries(): Promise<Series[]> {
  const { picks, rest } = groupSeries(await getAllBlogPosts());
  return [...picks, ...rest];
}

async function findSeries(params: SeriesPageProps['params']): Promise<Series | undefined> {
  const name = decodeURIComponent((await params).seriesName);
  return (await getAllSeries()).find((series) => series.name === name);
}

export async function generateStaticParams() {
  return (await getAllSeries()).map(({ name }) => ({ seriesName: name }));
}

export async function generateMetadata({ params }: SeriesPageProps): Promise<Metadata> {
  const series = await findSeries(params);
  if (!series) return {};
  const { name, note, posts } = series;
  return {
    title: `${name} 시리즈`,
    description: `${note ? `${note}. ` : ''}시리즈의 글 ${posts.length}편을 먼저 쓴 글부터 모았습니다.`,
  };
}

export default async function SeriesPage({ params }: SeriesPageProps) {
  const series = await findSeries(params);
  if (!series) notFound();
  const { name, note, posts } = series;

  return (
    <div className="mx-auto w-full max-w-page px-gutter pt-11">
      <p className="mb-2.5">
        <Link
          href="/series/"
          className="-my-2.5 inline-block py-2.5 font-semibold underline underline-offset-[5px] hover:decoration-2"
        >
          시리즈
        </Link>
      </p>
      <PageHead title={name}>
        {note && `${note}. `}글 {posts.length}편을 다 읽는 데 {readingMinutes(posts)}분.
      </PageHead>
      {posts.length > 1 && (
        <Link
          href={postHref(posts[0])}
          className="mt-6 inline-flex min-h-12 items-center bg-primary px-[22px] font-semibold text-primary-foreground decoration-2 underline-offset-[5px] hover:underline"
        >
          처음부터 읽기
        </Link>
      )}
      <section className="mt-12 border-t-2 border-foreground">
        {posts.map((post, index) => (
          <PostRow key={post.slug} post={post} order={index + 1} />
        ))}
      </section>
    </div>
  );
}
