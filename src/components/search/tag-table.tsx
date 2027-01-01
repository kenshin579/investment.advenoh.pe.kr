import Link from 'next/link';
import type { TagCount } from '@/lib/tags';

/** 태그를 글이 많은 것부터 늘어놓은 표. 밑줄의 굵은 부분이 글 수다 */
export function TagTable({ tags }: { tags: TagCount[] }) {
  const most = Math.max(...tags.map(({ count }) => count));

  return (
    <ul className="columns-[4_240px] gap-x-10 pt-1 max-[880px]:columns-[2_140px] max-[880px]:gap-x-5">
      {tags.map(({ tag, count }) => (
        <li key={tag} className="break-inside-avoid">
          <Link
            href={`/search/?tag=${encodeURIComponent(tag)}`}
            prefetch={false}
            className="relative flex min-h-[52px] items-baseline justify-between gap-3 border-b pb-3 pt-[11px] hover:bg-muted"
          >
            <span className="text-lg font-semibold leading-normal max-[880px]:text-base">{tag}</span>
            <span className="font-number text-[22px] font-semibold leading-none">{count}</span>
            <span
              aria-hidden="true"
              style={{ width: `${(count / most) * 100}%` }}
              className="absolute -bottom-px left-0 h-1 bg-primary"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
