import Link from 'next/link';
import { postHref, type ListedPost } from '@/lib/post-view';
import type { WeeklyMonth } from '@/lib/weekly';

interface WeekLinksProps {
  months: WeeklyMonth<ListedPost>[];
  /** 눈에 띄게 칠할 글 */
  newest?: ListedPost;
}

/** 주간 정리를 고르는 주 번호 단추. 달마다 한 묶음이고, 여러 해에 걸치면 해마다 첫 달에 연도를 적는다 */
export function WeekLinks({ months, newest }: WeekLinksProps) {
  const oneYear = months.every(({ year }) => year === months[0].year);

  return months.map(({ year, month, weeks }, index) => (
    <div key={`${year}-${month}`}>
      <p className="mb-1.5 text-sm text-muted-foreground">
        {oneYear || months[index - 1]?.year === year ? `${month}월` : `${year}년 ${month}월`}
      </p>
      <div className="flex gap-1.5">
        {weeks.map(({ week, post }) => (
          <Link
            key={post.slug}
            href={postHref(post)}
            prefetch={false}
            aria-label={`${year}년 ${month}월 ${week}주`}
            className={`border border-foreground px-[11px] py-2.5 font-semibold leading-[1.6] decoration-2 underline-offset-[5px] hover:underline ${
              post === newest ? 'bg-primary text-primary-foreground' : ''
            }`}
          >
            {week}주
          </Link>
        ))}
      </div>
    </div>
  ));
}
