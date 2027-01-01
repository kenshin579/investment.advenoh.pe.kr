import { describe, expect, it } from 'vitest';
import type { Indicator, SeriesData, SeriesKey, TimelineEvent } from '@/components/timeline/types';
import { buildEventChart, chartScale, spreadLabels } from './event-chart';

const KEYS: SeriesKey[] = ['sp500', 'nasdaq', 'gold', 'ust10y', 'policyRate', 'cpi', 'kospi'];

/** 2000-01 부터 달마다 1씩 커지는 계열 */
function rising(start: number, count = 120, skip = 0): SeriesData {
  const values = Array.from({ length: count }, (_, i): [string, number] => [
    `${2000 + Math.floor(i / 12)}-${String((i % 12) + 1).padStart(2, '0')}`,
    start + i,
  ]);
  return { unit: 'index', values: values.slice(skip) };
}

const series = Object.fromEntries(KEYS.map((key) => [key, rising(100)])) as Record<SeriesKey, SeriesData>;

function event(overrides: Partial<TimelineEvent>): TimelineEvent {
  const change: Indicator = { kind: 'change', value: -10 };
  return {
    slug: 'a',
    title: '사건',
    label: '사건',
    summary: '',
    kind: 'drawdown',
    markerAt: '2004-01',
    peak: '2004-01',
    trough: '2005-12',
    href: '/history/a',
    stub: false,
    ongoing: false,
    drawdown: -10,
    dailyKeys: [],
    indicators: Object.fromEntries(KEYS.map((key) => [key, change])) as Record<SeriesKey, Indicator>,
    ...overrides,
  };
}

describe('buildEventChart', () => {
  it('사건 앞뒤로 여섯 달을 더 보여 주고 고점을 100으로 맞춘다', () => {
    const chart = buildEventChart(event({}), series);
    expect(chart.months[0]).toBe('2003-07');
    expect(chart.months.at(-1)).toBe('2006-06');
    expect(chart.span).toEqual([6, 29]);
    expect(chart.prices[0].values[6]).toBe(100);
    expect(chart.prices[0].values[0]).toBeLessThan(100);
    expect(chart.prices[0].values).toHaveLength(chart.months.length);
  });

  it('짧은 사건은 24개월이 되게 넓힌다', () => {
    const chart = buildEventChart(event({ peak: '2004-02', trough: '2004-03' }), series);
    expect(chart.months).toHaveLength(24);
    expect(chart.span).toEqual([11, 12]);
  });

  it('한 시점의 사건은 그달을 가리키고, 고점이라고 적지 않는다', () => {
    const chart = buildEventChart(event({ kind: 'moment', markerAt: '2005-01', trough: '2006-01' }), series);
    expect(chart.months[chart.span[0]]).toBe('2005-01');
    expect(chart.span[0]).toBe(chart.span[1]);
    expect(chart.note).toContain('1년 전인 2004년 1월을 100으로');
    expect(chart.note).not.toContain('고점');
  });

  it('한국 주가는 한 시점의 사건에만 그린다', () => {
    const keysOf = (item: TimelineEvent) => buildEventChart(item, series).prices.map((line) => line.key);
    expect(keysOf(event({}))).not.toContain('kospi');
    expect(keysOf(event({ kind: 'moment' }))).toContain('kospi');
  });

  it('기준 달에 값이 없는 계열과 고정된 금값은 빼고 까닭을 적는다', () => {
    const base = event({});
    const chart = buildEventChart(
      { ...base, indicators: { ...base.indicators, gold: { kind: 'fixed', note: '고정 $35/oz' } } },
      { ...series, nasdaq: rising(100, 120, 60) },
    );
    expect(chart.prices.map((line) => line.key)).toEqual(['sp500', 'cpi']);
    expect(chart.note).toContain('나스닥은 1971년부터');
    expect(chart.note).toContain('온스당 $35 고정이라');
  });

  it('낙폭이 하루 종가 기준이면 그래프가 더 얕게 보인다고 적는다', () => {
    const chart = buildEventChart(event({ drawdown: -56.8, dailyKeys: ['sp500'] }), series);
    expect(chart.note).toContain('−56.8%');
  });
});

describe('chartScale', () => {
  const line = (values: (number | null)[]) => ({ key: 'sp500' as const, label: '', values });

  it('눈금 사이는 다섯 칸을 넘지 않는다', () => {
    expect(chartScale([line([15.2, null, 101.7])])).toEqual({ low: 15.2, high: 101.7, ticks: [20, 40, 60, 80, 100] });
  });

  it('금리는 0부터 잰다', () => {
    expect(chartScale([line([3.4, 3.9])], true)).toEqual({ low: 0, high: 3.9, ticks: [0, 1, 2, 3] });
  });
});

describe('spreadLabels', () => {
  it('겹치는 이름표를 아래로 밀고 순서는 지킨다', () => {
    expect(spreadLabels([50, 20, 52], 8)).toEqual([50, 20, 58]);
  });

  it('바닥에 닿으면 위로 끌어올린다', () => {
    expect(spreadLabels([98, 99], 8)).toEqual([92, 100]);
  });
});
