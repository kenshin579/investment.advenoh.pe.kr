import type { CSSProperties } from 'react';
import Link from 'next/link';
import { Figure } from '@/components/posts/figure';
import { QUIZ_ID } from '@/lib/post-document';
import { figureWidth, formatLongDay, splitTitle } from '@/lib/post-view';
import { seriesHref } from '@/lib/series';
import type { BlogPost } from '@/types/blog';

interface ArticleLeadProps {
  post: BlogPost;
  /** "둘째 글". 이어 읽을 글이 있는 시리즈일 때만 넘긴다 */
  seriesOrder?: string;
}

const LINK = '-my-2 inline-block py-2 underline underline-offset-[5px] hover:decoration-2';

/** 글 화면의 머리. 왼쪽에 목록에서 본 큰 숫자, 오른쪽에 제목 */
export function ArticleLead({ post, seriesOrder }: ArticleLeadProps) {
  // 투자 역사와 주간 정리는 줄표 대신 하이픈으로 나눠 적었다
  const { main, sub } = splitTitle(post.title.replace(' - ', ' — '));

  return (
    <header className="grid gap-x-10 gap-y-7 pb-11 pt-14 split:grid-cols-[290px_minmax(0,1fr)]">
      <div className="[container-type:inline-size]">
        {post.figure && (
          // 숫자가 길면 자리에 맞게 줄인다
          <p
            style={{ '--figure-width': figureWidth(post.figure) } as CSSProperties}
            className="text-[length:min(160px,calc(100cqw/var(--figure-width)))] leading-[0.76] tracking-[-0.05em]"
          >
            <Figure value={post.figure} />
          </p>
        )}
        {post.figureNote && (
          <p className="mt-[22px] text-[15px] leading-[1.55] text-muted-foreground">{post.figureNote}</p>
        )}
      </div>
      <div className="min-w-0">
        <h1>
          <span className="block text-[clamp(36px,5.4vw,76px)] font-bold leading-[1.14] tracking-[-0.04em]">{main}</span>
          {sub && <span className="mt-3 block text-[clamp(20px,2vw,27px)] font-normal leading-[1.45]"> {sub}</span>}
        </h1>
        <p className="mt-[26px] flex flex-wrap gap-x-5 gap-y-1 text-[15px] text-muted-foreground">
          <span>Frank Oh</span>
          <time dateTime={post.date}>{formatLongDay(post.date)}</time>
          {post.updated && <time dateTime={post.updated}>{formatLongDay(post.updated)} 고침</time>}
          <span>{post.readingTime}분 읽기</span>
          {post.quizCount && (
            <a href={`#${QUIZ_ID}`} className={LINK}>
              퀴즈 {post.quizCount}문항
            </a>
          )}
          {post.series && seriesOrder && (
            <span>
              <Link href={seriesHref(post.series)} prefetch={false} className={LINK}>
                {post.series}
              </Link>{' '}
              시리즈의 {seriesOrder}
            </span>
          )}
        </p>
      </div>
    </header>
  );
}
