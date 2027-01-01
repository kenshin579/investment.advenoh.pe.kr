import type { Metadata } from 'next';
import { EventTable } from '@/components/timeline/event-table';
import { HistoryChart } from '@/components/timeline/history-chart';
import { buildTimelineChart } from '@/lib/timeline-chart';
import { getTimeline } from '@/lib/timeline-server';

export const metadata: Metadata = {
  title: '투자 역사 타임라인',
  description:
    '1900년부터 현재까지 S&P 500 위에 표시한 투자 역사의 큰 사건들. 각 사건에서 지수·금·금리·채권이 어떻게 움직였는지 함께 정리했습니다.',
};

export default async function TimelinePage() {
  const { events, series } = await getTimeline();
  // 주가를 하루 종가가 아니라 달 단위 값으로 잰 사건. 한국 증시만 그런 사건은 따로 적는다
  const monthly = events.filter((event) => !event.dailyKeys.includes('sp500')).map((event) => event.label);
  const monthlyKospi = events
    .filter(({ dailyKeys, indicators }) => dailyKeys.includes('sp500') && !dailyKeys.includes('kospi') && indicators.kospi.kind === 'change')
    .map((event) => `${event.label}의 한국 증시`);

  return (
    <div className="mx-auto w-full max-w-page">
      <HistoryChart chart={buildTimelineChart(series.sp500.values, events)}>
        <h1 className="text-[clamp(40px,6.2vw,90px)] font-bold leading-[1.12] tracking-[-0.04em]">투자 역사 타임라인</h1>
        <p className="mt-3.5 max-w-[500px] text-lg leading-[1.65] text-muted-foreground wide:mt-[18px]">
          1900년부터 지금까지 시장을 흔든 사건 {events.length}개를 S&amp;P 500 위에 표시했다.{' '}
          이름을 누르면 아래 표의 그 사건으로 간다.
        </p>
      </HistoryChart>

      <p className="px-gutter pt-2.5 text-[13px] text-muted-foreground">
        <span className="block max-w-[860px] leading-[1.6]">
          <span className="[@media(hover:none)]:hidden">
            그래프 위에서 ⌘(윈도는 Ctrl)를 누르고 휠을 굴리면 확대되고, 확대한 뒤에는 잡고 끌어 옮긴다.{' '}
          </span>
          <span className="[@media(hover:hover)]:hidden">두 손가락으로 벌리면 확대되고, 확대한 뒤에는 옆으로 밀어 옮긴다. </span>
          S&amp;P 500의 달 평균을 이은 선이고 로그 눈금이다. 색을 입힌 곳이 아래 표에서 잰 기간이고, 그 양 끝은 고점과 저점 날의
          종가다. {monthly.join(', ')}만 양 끝도 달 평균이다.
        </span>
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
            S&amp;P 500과 나스닥, 한국 증시는 S&amp;P 500의 고점과 저점 날의 하루 종가로 쟀다. 한국 장이 쉰 날은 바로 앞
            거래일의 종가다. 나스닥과 한국 증시를 저마다의 고점에서 재면 이보다 더 내렸을 수 있다.{' '}
            {[...monthly, ...monthlyKospi].join(', ')}만 주가도 달 단위 값으로 쟀다. 금과 금리는 모두 달 단위 값이라 같은 두 날짜의
            하루 값으로 잰 것과 폭이 다르고, 오르내린 방향이 반대로 나올 때도 있다. 출처: Robert Shiller / datasets.io, Yahoo Finance, Yardeni Research, FRED, 한국은행, LBMA
          </span>
        </p>
      </section>
    </div>
  );
}
