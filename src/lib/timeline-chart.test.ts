import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { buildEvent, type EventFrontMatter } from '../../scripts/lib/timeline/buildEvents';
import type { Point, TimelineEvent } from '@/components/timeline/types';
import { findCollisions } from './label-collisions';
import { COMPACT_LABEL, LABEL } from './timeline-view';
import {
  buildScale,
  buildTimelineChart,
  fitView,
  fullView,
  gridLines,
  isCompact,
  MIN_MONTHS,
  monthName,
  placeEvents,
  sliceLine,
  toLine,
  yearTicks,
  zoomView,
} from './timeline-chart';

/** 2000-01 부터 10년. 달마다 100 */
const series: Point[] = Array.from({ length: 120 }, (_, i) => [
  `${2000 + Math.floor(i / 12)}-${String((i % 12) + 1).padStart(2, '0')}`,
  100,
]);

const event = {
  slug: 'shock',
  title: '쇼크',
  label: '쇼크',
  summary: '한 줄.',
  kind: 'drawdown',
  markerAt: '2004-07',
  peak: '2004-07',
  trough: '2004-08',
  href: '/history/shock',
  stub: false,
  ongoing: false,
  drawdown: -20,
  dailyKeys: ['sp500'],
  closes: [
    { date: '2004-07-16', value: 110 },
    { date: '2004-08-31', value: 88 },
  ],
  indicators: {
    sp500: { kind: 'change', value: -20 },
    nasdaq: { kind: 'change', value: -20 },
    gold: { kind: 'change', value: 1 },
    ust10y: { kind: 'delta', value: 1, unit: '%p' },
    policyRate: { kind: 'delta', value: 1, unit: '%p' },
    cpi: { kind: 'change', value: 1 },
    kospi: { kind: 'change', value: 1 },
  },
} satisfies TimelineEvent;

describe('buildTimelineChart', () => {
  it('고점과 저점이 든 달은 그달 평균 대신 그날의 종가를 그날 자리에 찍는다', () => {
    const chart = buildTimelineChart(series, [event]);
    expect(chart.values).toHaveLength(120);
    expect(chart.values.slice(53, 57)).toEqual([100, 110, 88, 100]);
    // 7월 16일은 31일 가운데 한가운데이고, 8월 31일은 달의 끝이다
    expect(chart.dated).toEqual([
      [54, 54],
      [55, 55.48],
    ]);
    expect(chart.events).toMatchObject([{ slug: 'shock', from: 54, to: 55, move: { text: '−20.0%', tone: 'down' } }]);
  });

  it('고점이 사건을 잰 첫 달의 앞뒤 달에 있으면 그 달로 옮긴다', () => {
    const closes: TimelineEvent['closes'] = [{ date: '2004-06-30', value: 110 }, event.closes[1]];
    expect(buildTimelineChart(series, [{ ...event, closes }]).events[0]).toMatchObject({ from: 53, to: 55 });
  });

  it('종가가 없는 사건은 달 평균 그대로 둔다', () => {
    const chart = buildTimelineChart(series, [{ ...event, closes: undefined }]);
    expect(chart.values).toEqual(series.map(([, value]) => value));
    expect(chart.dated).toEqual([]);
    expect(chart.events[0]).toMatchObject({ from: 54, to: 55 });
  });

  it('저점이 자료의 마지막 달이면 그달 평균을 달 끝에 한 번 더 찍는다', () => {
    const chart = buildTimelineChart(series.slice(0, 56), [event]);
    expect(chart.values.slice(-3)).toEqual([110, 88, 100]);
    expect(fullView(toLine(chart))).toEqual({ from: 0, to: 55.5 });
    // 마지막 점은 그달로 읽는다
    expect(monthName(chart.start, 55.5)).toBe('2004년 8월');
  });
});

describe('보이는 기간', () => {
  const full = { from: 0, to: 119 };

  it('3년보다 좁히지 않고, 그래프 밖으로 나가지 않는다', () => {
    expect(fitView({ from: 50, to: 60 }, full)).toEqual({ from: 50, to: 50 + MIN_MONTHS });
    expect(fitView({ from: -20, to: 40 }, full)).toEqual({ from: 0, to: 60 });
    expect(fitView({ from: 90, to: 150 }, full)).toEqual({ from: 59, to: 119 });
    expect(fitView({ from: -50, to: 500 }, full)).toEqual(full);
  });

  it('마우스가 있는 곳을 그 자리에 둔 채 확대한다', () => {
    const view = zoomView(full, 0.5, 89.25, full);
    expect(view.to - view.from).toBeCloseTo(59.5);
    // 왼쪽에서 3/4 되는 곳이 그대로 3/4 이다
    expect((89.25 - view.from) / (view.to - view.from)).toBeCloseTo(0.75);
  });

  it('끝까지 축소하면 전체로 돌아온다', () => {
    const view = zoomView({ from: 50, to: 100 }, 10, 60, full);
    expect(view.from).toBeCloseTo(0);
    expect(view.to).toBeCloseTo(119);
  });
});

describe('sliceLine', () => {
  const line = { at: [0, 1, 2, 3], logs: [0, 10, 20, 0] };

  it('두 끝이 점 사이에 있으면 이은 선에서 자른다', () => {
    expect(sliceLine(line, { from: 0.5, to: 2.5 })).toEqual([
      [0.5, 5],
      [1, 10],
      [2, 20],
      [2.5, 10],
    ]);
  });

  it('두 끝이 점이면 그 점에서 시작하고 끝난다', () => {
    expect(sliceLine(line, { from: 0, to: 3 })).toEqual([
      [0, 0],
      [1, 10],
      [2, 20],
      [3, 0],
    ]);
  });
});

describe('실제 투자 역사 글', () => {
  const seriesFile = JSON.parse(readFileSync('data/timeline/series.json', 'utf-8'));
  const events = readdirSync('contents/history')
    .map((slug) => {
      const [, header] = readFileSync(`contents/history/${slug}/index.md`, 'utf-8').split(/^---$/m);
      const { title, event } = parse(header) as { title: string; event: EventFrontMatter };
      return buildEvent(slug, title, event, false, seriesFile);
    })
    .sort((a, b) => a.markerAt.localeCompare(b.markerAt));
  const chart = buildTimelineChart(seriesFile.series.sp500.values, events);
  const line = toLine(chart);
  const full = fullView(line);

  it.each(chart.events.map((event, index) => ({ event, index, label: event.label })))(
    '$label: 선이 이름표에 적힌 만큼 움직인다',
    ({ event, index }) => {
      const moved = (chart.values[event.to] / chart.values[event.from] - 1) * 100;
      const { indicators } = events[index];
      expect(indicators.sp500.kind === 'change' && Math.abs(indicators.sp500.value - moved)).toBeLessThan(0.06);
    },
  );

  it('점은 왼쪽에서 오른쪽으로만 간다', () => {
    line.at.forEach((at, index) => index > 0 && expect(at).toBeGreaterThan(line.at[index - 1]));
  });

  const pointsIn = (view: typeof full, size: { width: number; height: number }) => {
    const scale = buildScale(line, view, size);
    return line.at.map((at, index) => ({ x: scale.x(at), y: scale.y(line.logs[index]) }));
  };

  // 정적 HTML 은 좁은 화면과 넓은 화면의 가장 좁은 폭에서 자리를 잡는다. 실제 그래프는 그보다 넓을 수만 있다
  it.each([
    { placed: { width: 1000, height: 632 }, shown: { width: 1000, height: 632 } },
    { placed: { width: 1000, height: 632 }, shown: { width: 1344, height: 632 } },
  ])('전체를 볼 때 폭 $shown.width 에서 사건 이름이 모두 나오고 겹치지 않는다', ({ placed, shown }) => {
    const places = placeEvents(line, chart.events, full, placed);
    expect(places).not.toContain(null);
    expect(findCollisions(pointsIn(full, shown), places, shown)).toEqual([]);
  });

  it.each([288, 328, 600, 768, 1000, 1344])('폭 %i 에서 어디를 확대해도 이름표가 겹치지 않는다', (width) => {
    const size = { width, height: width < 1000 ? 300 : 632 };
    const label = isCompact(width) ? COMPACT_LABEL : LABEL;
    for (const length of [MIN_MONTHS, 60, 120, 300, 700, full.to]) {
      for (let from = 0; from + length <= full.to; from += length / 3) {
        const view = { from, to: from + length };
        const places = placeEvents(line, chart.events, view, size);
        expect(findCollisions(pointsIn(view, size), places, size, label), `${from}~${from + length}`).toEqual([]);
      }
    }
  });

  it('2018년부터 보면 그 뒤의 사건 여섯 개가 모두 나온다', () => {
    const view = { from: 1416, to: full.to };
    const places = placeEvents(line, chart.events, view, { width: 1344, height: 632 });
    expect(places.filter(Boolean)).toHaveLength(6);
  });

  it('눈금은 전체를 볼 때 그대로 두고, 확대하면 보이는 값에 맞춘다', () => {
    const size = { width: 1344, height: 632 };
    expect(gridLines(buildScale(line, full, size), true).map(({ label }) => label)).toEqual(['100', '1,000']);
    expect(yearTicks(chart.start, full, true, size.width).map(({ label }) => label)).toEqual(['1900', '1920', '1940', '1960', '1980', '2000', '2020']);

    const near = { from: 1416, to: 1523 };
    expect(gridLines(buildScale(line, near, size), false).map(({ label }) => label)).toEqual(['3,000', '4,000', '5,000', '6,000', '7,000']);
    expect(yearTicks(chart.start, near, false, size.width).map(({ label }) => label)).toEqual(['2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026']);
  });
});
