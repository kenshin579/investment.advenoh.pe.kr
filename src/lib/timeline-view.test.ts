import { describe, expect, it } from 'vitest';
import type { SeriesData, SeriesKey, TimelineEvent } from '@/components/timeline/types';
import { findCollisions, toBox } from './label-collisions';
import { buildEventTable, placeLabels, type LabelPlace, type LabelSpan } from './timeline-view';

describe('placeLabels', () => {
  const size = { width: 1000, height: 400 };
  /** 달마다 10px 씩 가는 평평한 선. 높이 200px */
  const flat = Array.from({ length: 101 }, (_, index) => ({ x: index / 100, y: 0.5 }));
  /** 모두 자리가 있는 경우 */
  const placeAll = (points: typeof flat, spans: LabelSpan[]) => placeLabels(points, spans, size) as LabelPlace[];

  it('선에 닿지 않게 8px 띄우고, 점과 가까우면 세로줄을 긋지 않는다', () => {
    const [place] = placeAll(flat, [{ from: 50, to: 50 }]);
    expect(place).toMatchObject({ left: 50, side: 'center', leader: { height: 0 } });
    expect(toBox(place, size).bottom).toBeCloseTo(192);
  });

  it('위가 막혀 있으면 가장 낮은 점 아래에 놓는다', () => {
    // 사건 바로 옆에 솟은 곳이 있어 위에 놓으려면 멀리 가야 한다
    const points = flat.map((point, index) => (index === 53 ? { ...point, y: 0.1 } : point));
    const [place] = placeAll(points, [{ from: 50, to: 50 }]);
    expect(toBox(place, size).top).toBeCloseTo(208);
    expect(findCollisions(points, [place], size)).toEqual([]);
  });

  it('그래프의 양 끝에서도 밖으로 나가지 않는다', () => {
    const places = placeAll(flat, [{ from: 0, to: 0 }, { from: 100, to: 100 }]);
    const [first, last] = places.map((place) => toBox(place, size));
    expect(first.left).toBe(0);
    expect(last.right).toBe(size.width);
  });

  it('몰려 있는 사건은 서로 비켜 놓고, 옆으로 뺐거나 멀어진 것은 세로줄로 잇는다', () => {
    const spans = [46, 48, 50, 52, 54].map((index) => ({ from: index, to: index }));
    const places = placeAll(flat, spans);
    expect(findCollisions(flat, places, size)).toEqual([]);

    const isAside = places.map(({ side }) => side !== 'center');
    expect(isAside).toContain(true);
    places.forEach((place, index) => {
      const { top, bottom } = toBox(place, size);
      const distance = Math.max(200 - bottom, top - 200);
      expect(place.leader.height > 0).toBe(isAside[index] || distance >= 18);
    });
  });

  it('좁은 화면에서는 크게 움직인 사건부터 놓고, 자리가 없는 이름은 뺀다', () => {
    const spans = [1, 2, 3, 4, 5].map((weight, index) => ({ from: 49 + index, to: 49 + index, weight }));
    const places = placeLabels(flat, spans, { width: 300, height: 120 }, { crowded: true });
    expect(places.map((place) => place !== null)).toEqual([false, false, false, true, true]);
  });

  it('바로 앞 화면에서 아래에 있던 이름표는 조금 멀어도 아래에 둔다', () => {
    // 사건 바로 밑에 20px 내려간 곳이 있어 위가 더 가깝다
    const points = flat.map((point, index) => (index === 52 ? { ...point, y: 0.55 } : point));
    const span = { from: 50, to: 50 };
    const [above] = placeAll(points, [span]);
    expect(above.isAbove).toBe(true);
    const [kept] = placeAll(points, [{ ...span, previous: { ...above, isAbove: false } }]);
    expect(kept.isAbove).toBe(false);
  });
});

describe('buildEventTable', () => {
  const event = {
    slug: '1973-oil-shock',
    title: '오일쇼크 - 부제',
    label: '오일쇼크',
    summary: '한 줄 요약.',
    kind: 'drawdown',
    markerAt: '1973-01',
    peak: '1973-01',
    trough: '1974-10',
    href: '/history/1973-oil-shock',
    stub: false,
    ongoing: false,
    drawdown: -40,
    dailyKeys: [],
    indicators: {
      sp500: { kind: 'change', value: -40 },
      nasdaq: { kind: 'change', value: -50 },
      gold: { kind: 'change', value: 160 },
      ust10y: { kind: 'delta', value: 1.25, unit: '%p' },
      policyRate: { kind: 'delta', value: -5, unit: '%p' },
      cpi: { kind: 'change', value: 900 },
      kospi: { kind: 'unavailable', note: '1981년 이후' },
    },
  } satisfies TimelineEvent;
  const older = {
    ...event,
    slug: '1937-recession',
    label: '1937 불황',
    href: '/history/1937-recession',
    indicators: {
      ...event.indicators,
      sp500: { kind: 'change', value: 0 },
      gold: { kind: 'fixed', note: '고정 $35/oz' },
    },
  } satisfies TimelineEvent;
  const data = (from?: string): SeriesData => ({ unit: '', from, values: [] });
  const series: Record<SeriesKey, SeriesData> = {
    sp500: data(),
    nasdaq: data('1971-02'),
    gold: data(),
    ust10y: data(),
    policyRate: data('1914-11'),
    cpi: data(),
    kospi: data('1981-01'),
  };
  const { columns, rows } = buildEventTable([older, event], series);

  it('열마다 자료가 언제부터 있는지 적는다', () => {
    expect(columns.map(({ label, note }) => [label, note])).toEqual([
      ['S&P 500', undefined],
      ['나스닥', '1971년부터'],
      ['금', '1968년 전은 고정가'],
      ['미 10년물 금리', undefined],
      ['기준금리', '1914년부터'],
      ['한국 증시', '1981년부터'],
    ]);
  });

  it('줄마다 이름과 기간과 글 주소를 적는다', () => {
    expect(rows[1]).toMatchObject({
      name: '오일쇼크',
      period: '1973.01 – 1974.10',
      summary: '한 줄 요약.',
      href: '/history/1973-oil-shock/',
    });
  });

  it('막대는 %끼리, %p끼리 가장 크게 움직인 값을 100 으로 본다. 표에 없는 물가는 세지 않는다', () => {
    expect(rows[1].cells.map(({ text, tone, bar }) => [text, tone, bar])).toEqual([
      ['−40.0%', 'down', 25],
      ['−50.0%', 'down', 31.3],
      ['+160.0%', 'up', 100],
      ['+1.25%p', 'up', 25],
      ['−5.00%p', 'down', 100],
      ['집계 전', 'note', 0],
    ]);
  });

  it('움직이지 않은 값과 고정된 금값에는 막대가 없다', () => {
    const [sp500, , gold] = rows[0].cells;
    expect(sp500).toMatchObject({ text: '0.0%', tone: 'flat', bar: 0 });
    expect(gold).toMatchObject({ text: '$35 고정', tone: 'note', bar: 0 });
  });
});
