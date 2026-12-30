import Link from 'next/link';
import { postHref, type ListedPost } from '@/lib/post-view';
import { parseWeek } from '@/lib/weekly';

/** 주간 정리를 달마다 묶어 주 번호로 고르게 한다. 새 달이 앞에 온다 */
export function WeeklyIndex({ posts }: { posts: ListedPost[] }) {
  const weeks = posts
    .flatMap((post) => {
      const label = parseWeek(post.slug);
      return label ? [{ ...label, order: label.year * 1000 + label.month * 10 + label.week, post }] : [];
    })
    .sort((a, b) => b.order - a.order);
  if (weeks.length === 0) return null;

  const newest = weeks[0];
  const months = [...Map.groupBy(weeks, ({ year, month }) => `${year}년 ${month}월`)];

  return (
    <section className="mt-20 flex flex-wrap gap-x-10 gap-y-5 border-t-2 border-foreground pt-6">
      <div className="flex-[0_1_290px]">
        <h2 className="text-[30px] font-bold leading-[1.6] tracking-[-0.03em]">주간 정리</h2>
        <p className="mt-1.5 text-muted-foreground">국내와 미국 ETF를 섹터별 수익률로 줄 세운 글 {weeks.length}편.</p>
      </div>
      <div className="flex min-w-0 flex-[1_1_560px] flex-wrap items-start gap-x-8 gap-y-5">
        {months.map(([name, items], index) => {
          const sameYear = index > 0 && months[index - 1][1][0].year === items[0].year;
          return (
            <div key={name}>
              <p className="mb-1.5 text-sm text-muted-foreground">{sameYear ? `${items[0].month}월` : name}</p>
              <div className="flex gap-1.5">
                {items.toReversed().map((item) => (
                  <Link
                    key={item.order}
                    href={postHref(item.post)}
                    prefetch={false}
                    aria-label={`${name} ${item.week}주`}
                    className={`border border-foreground px-[11px] py-2.5 font-semibold leading-[1.6] decoration-2 underline-offset-[5px] hover:underline ${
                      item === newest ? 'bg-primary text-primary-foreground' : ''
                    }`}
                  >
                    {item.week}주
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
