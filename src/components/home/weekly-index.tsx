import { WeekLinks } from '@/components/posts/week-links';
import type { ListedPost } from '@/lib/post-view';
import { groupByMonth } from '@/lib/weekly';

/** 주간 정리를 달마다 묶어 주 번호로 고르게 한다. 새 달이 앞에 온다 */
export function WeeklyIndex({ posts }: { posts: ListedPost[] }) {
  const months = groupByMonth(posts).reverse();
  if (months.length === 0) return null;
  const count = months.reduce((sum, { weeks }) => sum + weeks.length, 0);

  return (
    <section className="mt-20 flex flex-wrap gap-x-10 gap-y-5 border-t-2 border-foreground pt-6">
      <div className="flex-[0_1_290px]">
        <h2 className="text-[30px] font-bold leading-[1.6] tracking-[-0.03em]">주간 정리</h2>
        <p className="mt-1.5 text-muted-foreground">국내와 미국 ETF를 섹터별 수익률로 줄 세운 글 {count}편.</p>
      </div>
      <div className="flex min-w-0 flex-[1_1_560px] flex-wrap items-start gap-x-8 gap-y-5">
        <WeekLinks months={months} newest={months[0].weeks.at(-1)?.post} />
      </div>
    </section>
  );
}
