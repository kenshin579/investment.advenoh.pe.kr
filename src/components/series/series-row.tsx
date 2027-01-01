import Link from 'next/link';
import { Figure } from '@/components/posts/figure';
import { WeekLinks } from '@/components/posts/week-links';
import { hasCategory, postHref, splitTitle } from '@/lib/post-view';
import { readingMinutes, seriesHref } from '@/lib/series';
import { groupByMonth } from '@/lib/weekly';
import type { BlogPost, Series } from '@/types/blog';

/** 시리즈 하나. 왼쪽에 편수, 오른쪽에 이름과 실린 글 모두 */
export function SeriesRow({ series: { name, note, posts } }: { series: Series }) {
  const [year, month] = posts[posts.length - 1].date.split('-');

  return (
    <article className="relative flex flex-wrap gap-x-10 gap-y-3 border-b pb-[34px] pt-[30px] max-[880px]:pb-7 max-[880px]:pt-[26px]">
      {/* 좁은 화면에서는 편수를 이름 옆에 작게 둔다 */}
      <p className="w-[290px] max-w-full text-[64px] leading-none tracking-[-0.03em] max-[880px]:absolute max-[880px]:right-0 max-[880px]:top-[29px] max-[880px]:w-auto max-[880px]:text-[30px]">
        <Figure value={`${posts.length}편`} />
      </p>
      <div className="min-w-0 flex-[1_1_420px]">
        <h3 className="text-[26px] font-bold leading-[1.4] tracking-[-0.025em] max-[880px]:pr-[76px]">
          <Link
            href={seriesHref(name)}
            prefetch={false}
            className="-my-1 inline-block py-1 decoration-2 underline-offset-[5px] hover:underline"
          >
            {name}
          </Link>
        </h3>
        {note && <p className="mt-0.5 text-muted-foreground">{note}</p>}
        {posts.every((post) => hasCategory(post, 'Weekly')) ? (
          <div className="mt-5 flex flex-wrap items-start gap-x-6 gap-y-4">
            <WeekLinks months={groupByMonth(posts)} />
          </div>
        ) : (
          <PostStrip posts={posts} />
        )}
      </div>
      <p className="mt-2 flex w-[116px] flex-col gap-x-4 text-right text-sm text-muted-foreground max-[880px]:mt-0 max-[880px]:w-full max-[880px]:flex-row max-[880px]:text-left">
        <span>
          {year}.{month}까지
        </span>
        <span>모두 {readingMinutes(posts)}분</span>
      </p>
    </article>
  );
}

/** 시리즈에 실린 글을 숫자와 제목으로 늘어놓는다 */
function PostStrip({ posts }: { posts: BlogPost[] }) {
  return (
    <ol className="mt-[22px] grid grid-cols-[repeat(auto-fill,minmax(min(210px,42%),1fr))] gap-x-8 gap-y-[22px]">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link href={postHref(post)} prefetch={false} className="group block">
            {post.figure && (
              <span className="block text-[36px] leading-[1.1] tracking-[-0.03em]">
                <Figure value={post.figure} />
              </span>
            )}
            <span className="mt-1 block text-[15px] leading-[1.45] decoration-2 underline-offset-[5px] group-hover:underline">
              {splitTitle(post.title).main}
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
