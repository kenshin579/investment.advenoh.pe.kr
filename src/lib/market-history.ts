/**
 * 홈과 투자 역사 화면의 S&P 500 그래프에 넣을 값을 만든다.
 * 서버 컴포넌트가 빌드할 때 부르고, 그리는 일은 components/home/market-history.tsx 와
 * components/timeline/history-chart.tsx 가 한다.
 */
import type { Indicator, Point, SeriesKey, TimelineEvent } from '@/components/timeline/types';

/** 그래프 세로 눈금 수. 정수로 반올림해도 선이 계단져 보이지 않을 만큼 잘게 나눈다 */
export const CHART_HEIGHT = 2000;

export interface EventFigure {
  label: string;
  text: string;
  /** 숫자가 아니라 "1971년부터 집계" 같은 설명이면 note */
  tone: 'up' | 'down' | 'flat' | 'note';
}

export interface HistoryEvent {
  slug: string;
  name: string;
  year: string;
  period: string;
  summary: string;
  href: string;
  /** 구간의 첫 달과 끝 달이 몇 번째 점인가 */
  from: number;
  to: number;
  /** 이름표가 가리키는 점 */
  mark: number;
  /** S&P 500 이 먼저 온다 */
  figures: EventFigure[];
}

export interface MarketHistory {
  /** 달마다 위에서 잰 높이. 0 이 가장 높은 값이고 로그 눈금이다 */
  ys: number[];
  /** 가로 눈금선. 아래에서 잰 높이(%) */
  grid: { label: string; bottom: number }[];
  /** 가로축의 연도. 왼쪽에서 잰 거리(%) */
  years: { label: string; left: number }[];
  first: { month: string; value: string };
  last: { month: string; value: string };
  events: HistoryEvent[];
}

/** 사건마다 보여 주는 지표와 순서 */
export const FIGURES: { key: SeriesKey; label: string }[] = [
  { key: 'sp500', label: 'S&P 500' },
  { key: 'nasdaq', label: '나스닥' },
  { key: 'gold', label: '금' },
  { key: 'ust10y', label: '미 10년물 금리' },
  { key: 'policyRate', label: '기준금리' },
  { key: 'kospi', label: '한국 증시' },
];

const GRID_VALUES = [100, 1000];
const YEAR_STEP = 20;

/** "2007-10" 을 달 수로 센다. 두 달 사이가 몇 달인지 뺄셈으로 구할 때 쓴다 */
export function toMonths(ym: string): number {
  return Number(ym.slice(0, 4)) * 12 + Number(ym.slice(5, 7)) - 1;
}

/** 오른 값은 +, 내린 값은 −(빼기 기호)를 붙인다. 금리 차이만 소수 둘째 자리까지 적는다 */
export function formatChange(value: number, unit: '%' | '%p' = '%'): string {
  const digits = Math.abs(value).toFixed(unit === '%p' ? 2 : 1);
  if (Number(digits) === 0) return `${digits}${unit}`;
  return `${value > 0 ? '+' : '−'}${digits}${unit}`;
}

/** "고정 $35/oz" → "온스당 $35 고정", "1971년 이후" → "1971년부터 집계" */
export function readableNote(note: string): string {
  return note
    .replace(/^고정 (\$[\d.,]+)\/oz$/, '온스당 $1 고정')
    .replace(/^(\d{4}년) 이후$/, '$1부터 집계');
}

/** 사건을 잰 기간. "1929.09 – 1932.06", "1971.08 앞뒤 1년", 끝나지 않았으면 "2026.10 – 2026.12, 진행 중" */
export function eventPeriod(event: TimelineEvent): string {
  const dot = (ym: string) => ym.replace('-', '.');
  return event.kind === 'drawdown'
    ? `${dot(event.peak)} – ${dot(event.trough)}${event.ongoing ? ', 진행 중' : ''}`
    : `${dot(event.markerAt)} 앞뒤 1년`;
}

export function toFigure(label: string, indicator: Indicator): EventFigure {
  if (indicator.kind === 'fixed' || indicator.kind === 'unavailable') {
    return { label, text: readableNote(indicator.note), tone: 'note' };
  }
  const text = formatChange(indicator.value, indicator.kind === 'delta' ? '%p' : '%');
  const tone = text.startsWith('+') ? 'up' : text.startsWith('−') ? 'down' : 'flat';
  return { label, text, tone };
}

export function buildMarketHistory(series: Point[], events: TimelineEvent[]): MarketHistory {
  const start = toMonths(series[0][0]);
  const lastIndex = series.length - 1;
  // 계열은 달마다 하나씩이라 몇 달째인지가 곧 몇 번째 점이다
  const indexOf = (ym: string) => Math.min(Math.max(toMonths(ym) - start, 0), lastIndex);

  const values = series.map(([, value]) => value);
  const low = Math.log(Math.min(...values));
  const high = Math.log(Math.max(...values));
  const ratio = (value: number) => (Math.log(value) - low) / (high - low);
  const percent = (value: number) => Math.round(value * 10000) / 100;

  const month = (ym: string) => `${Number(ym.slice(0, 4))}년 ${Number(ym.slice(5, 7))}월`;
  const price = (value: number) =>
    value < 100 ? value.toFixed(1) : Math.round(value).toLocaleString('en-US');

  const years: MarketHistory['years'] = [];
  for (let year = Math.ceil(start / 12 / YEAR_STEP) * YEAR_STEP; year * 12 - start <= lastIndex; year += YEAR_STEP) {
    years.push({ label: String(year), left: percent((year * 12 - start) / lastIndex) });
  }

  return {
    ys: values.map((value) => Math.round((1 - ratio(value)) * CHART_HEIGHT)),
    grid: GRID_VALUES.map((value) => ({ label: value.toLocaleString('en-US'), bottom: percent(ratio(value)) })),
    years,
    first: { month: month(series[0][0]), value: price(values[0]) },
    last: { month: month(series[lastIndex][0]), value: price(values[lastIndex]) },
    events: events.map((event) => {
      const from = indexOf(event.peak);
      const to = indexOf(event.trough);
      const isDrawdown = event.kind === 'drawdown';
      return {
        slug: event.slug,
        // 연도는 따로 보이므로 "1937 불황" 에서 앞의 연도를 뗀다
        name: event.label.replace(/^\d{4}년?\s+/, ''),
        year: (isDrawdown ? event.peak : event.markerAt).slice(0, 4),
        period: eventPeriod(event),
        summary: event.summary,
        href: `${event.href}/`,
        from,
        to,
        mark: isDrawdown ? to : Math.round((from + to) / 2),
        figures: FIGURES.map(({ key, label }) => toFigure(label, event.indicators[key])),
      };
    }),
  };
}

/** 점 a 부터 b 까지 잇는 SVG 경로. x 는 몇 번째 달인지, y 는 ys 의 값이다 */
export function linePath(ys: number[], from: number, to: number): string {
  let path = `M${from} ${ys[from]}`;
  for (let i = from + 1; i <= to; i++) path += `l1 ${ys[i] - ys[i - 1]}`;
  return path;
}

/**
 * 이름표를 놓을 높이(아래에서 잰 %). 이름표 폭 안에서 선이 가장 높이 올라간 곳을 찾는다.
 * center 와 half 는 그래프 폭을 1로 본 이름표의 가운데와 절반 폭이다.
 */
export function clearHeight(ys: number[], center: number, half: number): number {
  const last = ys.length - 1;
  const from = Math.max(Math.floor((center - half) * last), 0);
  const to = Math.min(Math.ceil((center + half) * last), last);
  const top = Math.min(...ys.slice(from, to + 1));
  return ((CHART_HEIGHT - top) / CHART_HEIGHT) * 100;
}
