import type { CSSProperties } from 'react';
import Link from 'next/link';
import { Figure } from '@/components/posts/figure';
import { figureWidth, formatDay, postHref, splitTitle, type ListedPost } from '@/lib/post-view';

/** 홈 맨 앞에 크게 놓는 가장 새 글 */
export function PostLead({ post }: { post: ListedPost & { series?: string } }) {
  const { main, sub } = splitTitle(post.title);

  return (
    <article className="flex flex-wrap items-end gap-x-12 gap-y-5 border-b pb-10 pt-11">
      {post.figure && (
        <div className="max-w-full flex-[0_1_460px] [container-type:inline-size]">
          {/* 숫자가 길면 자리에 맞게 줄인다 */}
          <p
            style={{ '--figure-width': figureWidth(post.figure) } as CSSProperties}
            className="text-[length:min(clamp(120px,17vw,236px),calc(100cqw/var(--figure-width)))] leading-[0.8] tracking-[-0.05em]"
          >
            <Figure value={post.figure} />
          </p>
        </div>
      )}
      <div className="min-w-0 flex-[1_1_440px]">
        <p className="text-[17px] text-muted-foreground">{post.figureNote}</p>
        <h3 className="mt-2.5 text-[clamp(28px,3vw,42px)] font-bold leading-[1.25] tracking-[-0.03em]">
          <Link href={postHref(post)} className="decoration-2 underline-offset-[5px] hover:underline">
            {main}
          </Link>
        </h3>
        {sub && <p className="mt-1.5 text-[19px]">{sub}</p>}
        <p className="mt-[18px] flex flex-wrap gap-x-[18px] text-sm text-muted-foreground">
          <time dateTime={post.date}>{formatDay(post.date)}</time>
          <span>{post.readingTime}분</span>
          {post.quizCount && <span>퀴즈 {post.quizCount}</span>}
          {post.series && <span>{post.series} 시리즈</span>}
        </p>
      </div>
    </article>
  );
}
