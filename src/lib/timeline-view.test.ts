import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { buildEvent, type EventFrontMatter } from '../../scripts/lib/timeline/buildEvents';
import type { SeriesData, SeriesKey, TimelineEvent } from '@/components/timeline/types';
import { buildMarketHistory, CHART_HEIGHT } from './market-history';
import { buildEventTable, LABEL, LABEL_INSET, placeLabels, type LabelPlace } from './timeline-view';

interface Size {
  width: number;
  height: number;
}

/** 자리에서 이름표가 놓이는 상자(px)를 되돌린다. history-chart.tsx 의 CSS 와 같은 셈이다 */
function toBox({ left, side, top }: LabelPlace, { width, height }: Size) {
  const tip = (left / 100) * width;
  const start = { center: tip - LABEL.width / 2, left: tip + LABEL_INSET - LABEL.width, right: tip - LABEL_INSET }[side];
  const x = Math.min(Math.max(start, 0), width - LABEL.width);
  const y = (top / 100) * height;
  return { left: x, right: x + LABEL.width, top: y, bottom: y + LABEL.height };
}

/** 이름표끼리, 이름표와 선이나 남의 세로줄이 겹치거나 그래프를 벗어난 곳을 모두 적는다 */
function findCollisions(ys: number[], places: LabelPlace[], size: Size): string[] {
  const boxes = places.map((place) => toBox(place, size));
  const points = ys.map((y, index) => ({ x: (index / (ys.length - 1)) * size.width, y: (y / CHART_HEIGHT) * size.height }));
  const problems: string[] = [];

  boxes.forEach((box, index) => {
    if (box.top < 0 || box.bottom > size.height) problems.push(`${index}번이 그래프 밖`);
    if (points.some(({ x, y }) => x >= box.left && x <= box.right && y > box.top && y < box.bottom)) {
      problems.push(`${index}번과 선`);
    }
    boxes.forEach((other, otherIndex) => {
      if (otherIndex === index) return;
      const isBeside = box.right <= other.left || other.right <= box.left;
      const isApart = box.bottom <= other.top || other.bottom <= box.top;
      if (otherIndex > index && !isBeside && !isApart) problems.push(`${index}번과 ${otherIndex}번`);

      const { left, leader } = places[otherIndex];
      const x = (left / 100) * size.width;
      const top = (leader.top / 100) * size.height;
      const bottom = top + (leader.height / 100) * size.height;
      if (leader.height > 0 && x > box.left && x < box.right && bottom > box.top && top < box.bottom) {
        problems.push(`${index}번과 ${otherIndex}번의 세로줄`);
      }
    });
  });
  return problems;
}

describe('placeLabels', () => {
  const size = { width: 1000, height: 400 };
  /** 달마다 10px 씩 가는 평평한 선. 높이 200px */
  const flat = Array.from({ length: 101 }, () => CHART_HEIGHT / 2);

  it('선에 닿지 않게 8px 띄우고, 점과 가까우면 세로줄을 긋지 않는다', () => {
    const [place] = placeLabels(flat, [{ from: 50, to: 50 }], size);
    expect(place).toMatchObject({ left: 50, side: 'center', leader: { height: 0 } });
    expect(toBox(place, size).bottom).toBeCloseTo(192);
  });

  it('위가 막혀 있으면 가장 낮은 점 아래에 놓는다', () => {
    // 사건 바로 옆에 솟은 곳이 있어 위에 놓으려면 멀리 가야 한다
    const ys = flat.map((y, index) => (index === 53 ? 200 : y));
    const [place] = placeLabels(ys, [{ from: 50, to: 50 }], size);
    expect(toBox(place, size).top).toBeCloseTo(208);
    expect(findCollisions(ys, [place], size)).toEqual([]);
  });

  it('그래프의 양 끝에서도 밖으로 나가지 않는다', () => {
    const places = placeLabels(flat, [{ from: 0, to: 0 }, { from: 100, to: 100 }], size);
    const [first, last] = places.map((place) => toBox(place, size));
    expect(first.left).toBe(0);
    expect(last.right).toBe(size.width);
  });

  it('몰려 있는 사건은 서로 비켜 놓고, 옆으로 뺐거나 멀어진 것은 세로줄로 잇는다', () => {
    const spans = [46, 48, 50, 52, 54].map((index) => ({ from: index, to: index }));
    const places = placeLabels(flat, spans, size);
    expect(findCollisions(flat, places, size)).toEqual([]);

    const isAside = places.map(({ side }) => side !== 'center');
    expect(isAside).toContain(true);
    places.forEach((place, index) => {
      const { top, bottom } = toBox(place, size);
      const distance = Math.max(200 - bottom, top - 200);
      expect(place.leader.height > 0).toBe(isAside[index] || distance >= 18);
    });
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
  const { ys, events: spans } = buildMarketHistory(seriesFile.series.sp500.values, events);

  // 좁은 화면은 480px, 넓은 화면은 632px 높이로 자리를 잡는다. 실제 그래프는 그보다 넓거나 높을 수만 있다
  it.each([
    { placed: { width: 1100, height: 480 }, shown: { width: 1100, height: 480 } },
    { placed: { width: 1100, height: 480 }, shown: { width: 1100, height: 600 } },
    { placed: { width: 1100, height: 632 }, shown: { width: 1100, height: 632 } },
    { placed: { width: 1100, height: 632 }, shown: { width: 1344, height: 632 } },
  ])('$shown.width × $shown.height 그래프에서 이름표가 겹치지 않는다', ({ placed, shown }) => {
    expect(findCollisions(ys, placeLabels(ys, spans, placed), shown)).toEqual([]);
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
