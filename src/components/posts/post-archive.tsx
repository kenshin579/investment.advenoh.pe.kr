import type { ReactNode } from 'react';
import { PostRow } from '@/components/posts/post-row';
import { SectionHead } from '@/components/section-head';
import type { ListedPost } from '@/lib/post-view';

interface PostArchiveProps {
  title: string;
  /** 새 글부터 */
  posts: ListedPost[];
  /** 글 수 옆에 덧붙이는 안내 */
  children?: ReactNode;
}

/** 글 목록 화면. 연도로 끊어 보여 준다 */
export function PostArchive({ title, posts, children }: PostArchiveProps) {
  const years = Map.groupBy(posts, (post) => post.date.slice(0, 4));

  return (
    <div className="mx-auto w-full max-w-page px-gutter pt-11">
      <h1 className="text-[clamp(40px,6.2vw,72px)] font-bold leading-[1.12] tracking-[-0.04em]">{title}</h1>
      <p className="mt-3 text-lg text-muted-foreground">
        글 {posts.length}편{children}
      </p>
      {[...years].map(([year, items]) => (
        <section key={year} className="pt-14">
          <SectionHead title={`${year}년`} />
          {items.map((post) => (
            <PostRow key={post.slug} post={post} />
          ))}
        </section>
      ))}
    </div>
  );
}
