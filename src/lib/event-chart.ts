/**
 * 투자 역사 글의 그래프에 넣을 값을 만든다.
 * 서버 컴포넌트가 빌드할 때 한 번 부르고, 그리는 일은 components/article/event-chart.tsx 가 한다.
 */
import type { SeriesData, SeriesKey, TimelineEvent } from '@/components/timeline/types';
import { formatChange, readableNote, toMonths } from './market-history';
import { formatLongDay } from './post-view';

export interface ChartLine {
  key: SeriesKey;
  label: string;
  /** months 와 같은 순서. 값이 없는 달은 null 이다 */
  values: (number | null)[];
}

export interface EventChartData {
  /** "2007-10" 처럼 적은 달 */
  months: string[];
  /** 사건의 첫 달과 끝 달이 몇 번째인가. 한 시점의 사건이면 둘이 같다 */
  span: [number, number];
  /** 어느 달을 100 으로 보았는지, 값을 어떻게 쟀는지 */
  note: string;
  /** 기준 달을 100 으로 본 값 */
  prices: ChartLine[];
  /** 연 % */
  rates: ChartLine[];
}

const PRICES: { key: SeriesKey; label: string }[] = [
  { key: 'sp500', label: 'S&P 500' },
  { key: 'nasdaq', label: '나스닥' },
  { key: 'kospi', label: '한국 주가' },
  { key: 'gold', label: '금' },
  { key: 'cpi', label: '물가' },
];

const RATES: { key: SeriesKey; label: string }[] = [
  { key: 'ust10y', label: '미 10년물' },
  { key: 'policyRate', label: '정책금리' },
];

/** 정책금리는 이달부터 연방기금금리이고, 그 전은 뉴욕 연은의 재할인율이다 (scripts/fetchTimelineData.ts) */
const FED_FUNDS_FROM = '1954-07';

/** 사건 앞뒤로 보여 주는 달 수. 짧은 사건은 전체가 이만큼은 되게 더 넓힌다 */
const MARGIN = 6;
const MIN_MONTHS = 24;

function toMonthName(count: number): string {
  return `${Math.floor(count / 12)}-${String((count % 12) + 1).padStart(2, '0')}`;
}

function round(value: number, digits: number): number {
  return Number(value.toFixed(digits));
}

export function buildEventChart(event: TimelineEvent, series: Record<SeriesKey, SeriesData>): EventChartData {
  const peak = toMonths(event.peak);
  const trough = toMonths(event.trough);
  const margin = Math.max(MARGIN, Math.ceil((MIN_MONTHS - (trough - peak + 1)) / 2));
  const first = peak - margin;
  const months = Array.from({ length: trough + margin - first + 1 }, (_, index) => toMonthName(first + index));

  const valuesOf = (key: SeriesKey) => {
    const byMonth = new Map(series[key].values);
    return months.map((month) => byMonth.get(month) ?? null);
  };

  const isMoment = event.kind === 'moment';
  const notes = [`${isMoment ? '1년 전인' : '고점인'} ${formatLongDay(event.peak)}을 100으로 본 값이다.`];

  const prices: ChartLine[] = [];
  for (const { key, label } of PRICES) {
    if (event.indicators[key].kind === 'fixed') continue;
    // 한 시점의 사건은 미국 지수가 빠진 사건이 아니다. IMF 외환위기는 한국 주가가 있어야 보인다
    if (key === 'kospi' && !isMoment) continue;
    const values = valuesOf(key);
    const base = values[margin];
    // 기준 달에 값이 없으면 다른 달을 100 으로 삼게 되어 나머지 선과 견줄 수 없다
    if (base === null) continue;
    prices.push({ key, label, values: values.map((value) => (value === null ? null : round((value / base) * 100, 1))) });
  }
  const isDrawn = (key: SeriesKey) => prices.some((line) => line.key === key);

  const rates: ChartLine[] = RATES.map(({ key, label }) => ({
    key,
    label,
    values: valuesOf(key).map((value) => (value === null ? null : round(value, 2))),
  })).filter((line) => line.values.some((value) => value !== null));

  // 그래프에 없는 것과 재는 법이 다른 것은 까닭을 적는다
  const closing = [isDrawn('nasdaq') && '나스닥', isDrawn('gold') && '금'].filter(Boolean).join('과 ');
  if (event.dailyKeys.includes('sp500') && event.drawdown !== null) {
    notes.push(`S&P 500은 그달 평균이라 하루 종가로 잰 낙폭(${formatChange(event.drawdown)})보다 얕게 보인다.`);
  } else {
    notes.push('S&P 500은 그달 평균이다.');
  }
  if (closing) notes.push(`${closing}은 그달 마지막 값이다.`);
  if (!isDrawn('nasdaq')) notes.push('나스닥은 1971년부터 있어 뺐다.');
  if (event.indicators.gold.kind === 'fixed') {
    notes.push(`금값은 ${readableNote(event.indicators.gold.note)}이라 그리지 않았다.`);
  }
  if (rates.length < RATES.length) notes.push('정책금리는 1914년부터 있다.');
  else if (event.trough < FED_FUNDS_FROM) notes.push('정책금리는 뉴욕 연방준비은행의 재할인율이다.');

  const marker = toMonths(event.markerAt) - first;
  return {
    months,
    span: isMoment ? [marker, marker] : [margin, trough - first],
    note: notes.join(' '),
    prices,
    rates,
  };
}

export interface ChartScale {
  low: number;
  high: number;
  ticks: number[];
}

const TICK_STEPS = [0.5, 1, 2, 5, 10, 20, 25, 50, 100, 200, 500];

/** 세로 눈금. 금리처럼 0 부터 봐야 하는 값은 fromZero 를 켠다 */
export function chartScale(lines: ChartLine[], fromZero = false): ChartScale {
  const values = lines.flatMap((line) => line.values).filter((value) => value !== null);
  const low = fromZero ? 0 : Math.min(...values);
  const high = Math.max(...values);
  const step = TICK_STEPS.find((size) => (high - low) / size <= 5) ?? 1000;

  const ticks: number[] = [];
  for (let tick = Math.ceil(low / step) * step; tick <= high; tick += step) ticks.push(tick);
  return { low, high, ticks };
}

/** 이름표가 겹치지 않게 아래로 밀어낸 높이. 값과 간격은 모두 위에서 잰 % 다 */
export function spreadLabels(tops: number[], gap: number): number[] {
  const order = tops.map((_, index) => index).sort((a, b) => tops[a] - tops[b]);
  const placed = [...tops];
  order.forEach((index, rank) => {
    if (rank > 0) placed[index] = Math.max(tops[index], placed[order[rank - 1]] + gap);
  });
  // 맨 아래 이름표가 그래프를 벗어나면 위쪽 이름표까지 차례로 끌어올린다
  let limit = 100;
  for (const index of order.reverse()) {
    placed[index] = Math.min(placed[index], limit);
    limit = placed[index] - gap;
  }
  return placed;
}
