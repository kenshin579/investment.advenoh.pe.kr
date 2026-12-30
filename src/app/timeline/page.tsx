import type { Metadata } from 'next';

import { TimelinePageClient } from '@/components/timeline/TimelinePageClient';
import { getTimeline } from '@/lib/timeline-server';

export const metadata: Metadata = {
  title: '투자 역사 타임라인',
  description:
    '1900년부터 현재까지 S&P 500 위에 표시한 투자 역사의 큰 사건들. 각 사건에서 지수·금·금리·채권이 어떻게 움직였는지 함께 정리했습니다.',
};

export default async function TimelinePage() {
  const { events, series } = await getTimeline();

  return <TimelinePageClient events={events} series={series.sp500.values} />;
}
