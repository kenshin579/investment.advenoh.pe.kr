import type { Metadata } from 'next';
import { EventTable } from '@/components/timeline/event-table';
import { HistoryChart } from '@/components/timeline/history-chart';
import { getTimeline } from '@/lib/timeline-server';

export const metadata: Metadata = {
  title: '투자 역사 타임라인',
  description:
    '1900년부터 현재까지 S&P 500 위에 표시한 투자 역사의 큰 사건들. 각 사건에서 지수·금·금리·채권이 어떻게 움직였는지 함께 정리했습니다.',
};

export default async function TimelinePage() {
  const { events, series } = await getTimeline();
  // 이 사건들만 하루 종가 대신 월평균으로 잰 값을 쓴다
  const monthly = events.filter((event) => event.drawdownSource === 'monthly').map((event) => event.label);

  return (
    <div className="mx-auto w-full max-w-page">
      <HistoryChart events={events} series={series.sp500.values}>
        <h1 className="text-[clamp(40px,6.2vw,90px)] font-bold leading-[1.12] tracking-[-0.04em]">투자 역사 타임라인</h1>
        <p className="mt-3.5 max-w-[500px] text-lg leading-[1.65] text-muted-foreground wide:mt-[18px]">
          1900년부터 지금까지 시장을 흔든 사건 {events.length}개를 S&amp;P 500 위에 표시했다.{' '}
          <span className="[@container_(min-width:1185px)]:hidden">옆으로 밀면 지금까지 이어진다. </span>
          이름을 누르면 아래 표의 그 사건으로 간다.
        </p>
      </HistoryChart>

      <p className="px-gutter pt-2.5 text-[13px] text-muted-foreground">
        S&amp;P 500 월별 지수, 로그 눈금. 색을 입힌 곳이 아래 표에서 잰 기간이다.
      </p>

      <section className="pt-[52px]">
        <div className="px-gutter">
          <h2 className="text-[30px] font-bold leading-[1.6] tracking-[-0.03em]">그때 무엇이 얼마나 움직였나</h2>
          <p className="mb-6 mt-1.5 max-w-[760px] leading-[1.6] text-muted-foreground">
            오른 값은 빨강, 내린 값은 파랑이다. 막대는 지수 셋과 금이 같은 눈금이고, 금리 둘은 %p 눈금을 따로 쓴다.
            고점에서 저점까지 쟀고, 기간에 &lsquo;앞뒤 1년&rsquo;이라고 적은 사건은 그달의 앞뒤 1년을 쟀다.
          </p>
        </div>
        <EventTable events={events} series={series} />
        <p className="mt-4 px-gutter text-sm leading-[1.6] text-muted-foreground">
          <span className="block max-w-[860px]">
            S&amp;P 500은 하루 종가로 쟀고, {monthly.join(', ')}만 그달 평균으로 쟀다. 다른 지표는 모두 달 단위 값이라
            실제로 움직인 폭보다 작게 나올 수 있다. 출처: Robert Shiller / datasets.io, FRED, LBMA
          </span>
        </p>
      </section>
    </div>
  );
}
