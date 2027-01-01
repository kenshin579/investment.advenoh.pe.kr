import Link from 'next/link';
import { Figure } from '@/components/posts/figure';
import { findCategory } from '@/lib/categories';
import { formatDay, postHref, splitTitle, type ListedPost } from '@/lib/post-view';

interface PostRowProps {
  post: ListedPost;
  /** 지금 읽는 글과의 사이. 설명 앞에 붙는다. "같은 시리즈의 첫 글" */
  relation?: string;
  /** 시리즈의 몇째 글인가. 제목 앞에 붙는다 */
  order?: number;
}

/** 목록 한 줄. 왼쪽에 그 글의 숫자, 오른쪽에 제목과 숫자 설명 */
export function PostRow({ post, relation, order }: PostRowProps) {
  return (
    <article className="flex flex-wrap items-center gap-x-10 gap-y-1.5 border-b py-[26px]">
      <p className="w-[290px] max-w-full text-[64px] leading-none tracking-[-0.03em]">
        {post.figure ? (
          <Figure value={post.figure} />
        ) : (
          <span className="text-[36px] font-semibold text-faint">{findCategory(post.categories[0])?.label}</span>
        )}
      </p>
      <div className="min-w-0 flex-[1_1_420px]">
        <h3 className="flex gap-3 text-[21px] font-semibold leading-[1.4] tracking-[-0.015em]">
          {order !== undefined && <span className="shrink-0 tabular-nums text-faint">{order}</span>}
          {/* 화면에 보이는 글마다 미리 받으면 데이터를 많이 쓴다 */}
          <Link
            href={postHref(post)}
            prefetch={false}
            className="-my-[9px] inline-block py-[9px] decoration-2 underline-offset-[5px] hover:underline"
          >
            {splitTitle(post.title).main}
          </Link>
        </h3>
        <p className="mt-1 text-muted-foreground">{[relation && `${relation}.`, post.figureNote].filter(Boolean).join(' ')}</p>
      </div>
      <p className="flex w-[116px] flex-col gap-x-4 text-right text-sm text-muted-foreground max-[880px]:w-full max-[880px]:flex-row max-[880px]:text-left">
        <time dateTime={post.date}>{formatDay(post.date)}</time>
        <span>
          {post.readingTime}분{post.quizCount ? `, 퀴즈 ${post.quizCount}` : ''}
        </span>
      </p>
    </article>
  );
}
