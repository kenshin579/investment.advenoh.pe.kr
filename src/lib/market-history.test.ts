import { describe, expect, it } from 'vitest';
import type { Point, TimelineEvent } from '@/components/timeline/types';
import { buildMarketHistory, CHART_HEIGHT, clearHeight, formatChange, linePath } from './market-history';

/** 1990-01 부터 12개월. 10 에서 1000 까지 갔다가 100 으로 내려온다 */
const series: Point[] = [10, 20, 50, 100, 200, 500, 1000, 800, 600, 400, 200, 100].map((value, i) => [
  `1990-${String(i + 1).padStart(2, '0')}`,
  value,
]);

const event = {
  slug: '1990-shock',
  title: '1990 쇼크 - 부제',
  label: '1990 쇼크',
  summary: '한 줄 요약.',
  kind: 'drawdown',
  markerAt: '1990-07',
  peak: '1990-07',
  trough: '1990-12',
  href: '/history/1990-shock',
  stub: false,
  ongoing: false,
  drawdown: -90,
  dailyKeys: [],
  indicators: {
    sp500: { kind: 'change', value: -90 },
    nasdaq: { kind: 'unavailable', note: '1971년 이후' },
    gold: { kind: 'fixed', note: '고정 $20.67/oz' },
    ust10y: { kind: 'delta', value: -1.067, unit: '%p' },
    policyRate: { kind: 'delta', value: 0.5, unit: '%p' },
    cpi: { kind: 'change', value: 1 },
    kospi: { kind: 'change', value: 0.01 },
  },
} satisfies TimelineEvent;

describe('formatChange', () => {
  it('오른 값과 내린 값에 부호를 붙인다', () => {
    expect(formatChange(42.45)).toBe('+42.5%');
    expect(formatChange(-56.8)).toBe('−56.8%');
    expect(formatChange(-1.067, '%p')).toBe('−1.07%p');
  });

  it('반올림해서 0 이면 부호를 붙이지 않는다', () => {
    expect(formatChange(0)).toBe('0.0%');
    expect(formatChange(-0.04)).toBe('0.0%');
  });
});

describe('buildMarketHistory', () => {
  const history = buildMarketHistory(series, [event]);

  it('가장 높은 값은 0, 가장 낮은 값은 CHART_HEIGHT 에 놓고 로그로 나눈다', () => {
    expect(history.ys[6]).toBe(0);
    expect(history.ys[0]).toBe(CHART_HEIGHT);
    // 100 은 10 과 1000 의 한가운데다
    expect(history.ys[3]).toBe(CHART_HEIGHT / 2);
    expect(history.grid).toEqual([
      { label: '100', bottom: 50 },
      { label: '1,000', bottom: 100 },
    ]);
  });

  it('첫 달과 마지막 달을 적는다', () => {
    expect(history.first).toEqual({ month: '1990년 1월', value: '10.0' });
    expect(history.last).toEqual({ month: '1990년 12월', value: '100' });
  });

  it('하락한 사건은 고점부터 저점까지를 구간으로 하고 저점을 가리킨다', () => {
    expect(history.events[0]).toMatchObject({
      name: '쇼크',
      year: '1990',
      period: '1990.07 – 1990.12',
      href: '/history/1990-shock/',
      from: 6,
      to: 11,
      mark: 11,
    });
  });

  it('아직 끝나지 않은 사건은 기간 옆에 밝힌다', () => {
    const [ongoing] = buildMarketHistory(series, [{ ...event, ongoing: true }]).events;
    expect(ongoing.period).toBe('1990.07 – 1990.12, 진행 중');
  });

  it('한 시점의 사건은 앞뒤 1년의 한가운데를 가리키고, 자료 밖의 달은 끝에 맞춘다', () => {
    const [moment] = buildMarketHistory(series, [
      { ...event, kind: 'moment', markerAt: '1990-06', peak: '1989-06', trough: '1991-06' },
    ]).events;
    expect(moment).toMatchObject({ period: '1990.06 앞뒤 1년', from: 0, to: 11, mark: 6 });
  });

  it('지표를 읽을 말로 바꾼다', () => {
    expect(history.events[0].figures).toEqual([
      { label: 'S&P 500', text: '−90.0%', tone: 'down' },
      { label: '나스닥', text: '1971년부터 집계', tone: 'note' },
      { label: '금', text: '온스당 $20.67 고정', tone: 'note' },
      { label: '미 10년물 금리', text: '−1.07%p', tone: 'down' },
      { label: '기준금리', text: '+0.50%p', tone: 'up' },
      { label: '한국 증시', text: '0.0%', tone: 'flat' },
    ]);
  });

  it('연도 눈금은 20년마다 찍는다', () => {
    const long: Point[] = Array.from({ length: 25 * 12 }, (_, i) => [
      `${1970 + Math.floor(i / 12)}-${String((i % 12) + 1).padStart(2, '0')}`,
      i + 1,
    ]);
    expect(buildMarketHistory(long, []).years).toEqual([{ label: '1980', left: 40.13 }]);
  });
});

describe('linePath', () => {
  it('첫 점은 절대 좌표, 나머지는 한 달씩 옆으로 간 차이로 적는다', () => {
    expect(linePath([100, 90, 95], 0, 2)).toBe('M0 100l1 -10l1 5');
    expect(linePath([100, 90, 95], 1, 2)).toBe('M1 90l1 5');
  });
});

describe('clearHeight', () => {
  // 0 이 가장 높은 값이다. 가운데가 우뚝 솟은 선
  const ys = [CHART_HEIGHT, 1500, 0, 1500, CHART_HEIGHT];

  it('이름표 폭 안에서 가장 높은 곳에 맞춘다', () => {
    expect(clearHeight(ys, 0.5, 0.1)).toBe(100);
    expect(clearHeight(ys, 0.25, 0.01)).toBe(100);
    expect(clearHeight(ys, 0.2, 0.05)).toBe(25);
  });

  it('그래프 밖은 보지 않는다', () => {
    expect(clearHeight(ys, 0, 0.2)).toBe(25);
    expect(clearHeight(ys, 1, 0.2)).toBe(25);
  });
});
