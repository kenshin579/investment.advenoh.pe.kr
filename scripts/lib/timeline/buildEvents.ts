import { changePct, deltaPP, valueAt } from './returns';
import type { Indicator, SeriesFile, SeriesKey, YearMonth } from './types';

type EventCommon = {
  label: string;
  summary: string;
  /**
   * 통상 인용되는 낙폭(일간 종가 고점→저점 기준). 생략하면 월간 데이터에서 계산한 값을 쓴다.
   *
   * Shiller S&P 500 은 월중 평균이고 구간도 월 단위라, 자동 계산값이 세상이 아는 숫자와
   * 벌어진다 (코로나: 자동 -19.07% vs 통상 -34%).
   */
  headlineDrawdown?: number;
  /**
   * headlineDrawdown 을 잰 두 날짜와 그날의 종가. "2024-07-16 5667.20" 처럼 적는다.
   * 투자 역사 그래프의 선은 달 평균이라 낙폭이 얕게 보인다. 사건의 양 끝만 이 값으로 그린다.
   */
  peakClose?: string;
  troughClose?: string;
  /**
   * headlineDrawdown 을 잰 두 날짜에 나스닥과 코스피의 종가가 움직인 폭. 생략하면 월간 데이터로 계산한다.
   *
   * 하루 종가로 잰 S&P 500 옆에 달 단위 값을 두면 견줄 수 없다 (코로나: 나스닥 월말 -10.1% vs 종가 -30.1%).
   */
  nasdaqDaily?: number;
  kospiDaily?: number;
  /** S&P 500 이 아직 고점을 되찾지 못했다. 저점이 바뀔 수 있어 기간 옆에 밝힌다 */
  ongoing?: boolean;
};

export interface Close {
  /** "2024-07-16" */
  date: string;
  value: number;
}

export type EventFrontMatter =
  | ({ kind: 'drawdown'; peak: YearMonth; trough: YearMonth } & EventCommon)
  | ({ kind: 'moment'; at: YearMonth } & EventCommon);

export interface TimelineEvent {
  slug: string;
  title: string;
  label: string;
  summary: string;
  kind: 'drawdown' | 'moment';
  /** 마커가 찍히는 월 */
  markerAt: YearMonth;
  /** 지표 계산 구간의 시작 */
  peak: YearMonth;
  /** 지표 계산 구간의 끝 */
  trough: YearMonth;
  href: string;
  stub: boolean;
  ongoing: boolean;
  drawdown: number | null;
  /** 월간 데이터가 아니라 frontmatter 에 적은 하루 종가로 잰 지표 */
  dailyKeys: SeriesKey[];
  /** 고점과 저점 날의 S&P 500 종가. 하루 종가로 잰 사건에만 있다 */
  closes?: [Close, Close];
  indicators: Record<SeriesKey, Indicator>;
}

/** "1971-08" 에서 12개월 이동 */
function shiftMonths(ym: YearMonth, months: number): YearMonth {
  const year = Number(ym.slice(0, 4));
  const month = Number(ym.slice(5, 7));
  const index = year * 12 + (month - 1) + months;
  const y = Math.floor(index / 12);
  const m = (index % 12) + 1;
  return `${y}-${String(m).padStart(2, '0')}`;
}

/** 구간의 끝 달 값이 아직 나오지 않은 지표에 적는 말 */
const NOT_YET = '아직 없음';

/** 퍼센트포인트로 표현해야 하는 계열 */
const RATE_KEYS: SeriesKey[] = ['ust10y', 'policyRate'];

/** 사건 구간이 고정가 구간 안에 들어가는지 보고, 그렇다면 안내 문구를 만든다 */
function fixedNote(file: SeriesFile, key: SeriesKey, from: YearMonth): string | null {
  const segments = file.series[key].segments;
  if (!segments) return null;

  for (const segment of segments) {
    const covers = segment.to === null || from <= segment.to;
    if (!covers) continue;
    if (segment.kind === 'fixed' && segment.value !== undefined) {
      return `고정 $${segment.value}/oz`;
    }
    return null;
  }
  return null;
}

function indicatorFor(
  file: SeriesFile,
  key: SeriesKey,
  from: YearMonth,
  to: YearMonth,
): Indicator {
  const series = file.series[key];
  const note = fixedNote(file, key, from);
  if (note) return { kind: 'fixed', note };

  if (valueAt(series.values, from) === null || valueAt(series.values, to) === null) {
    // 끝 달이 자료의 마지막 달보다 뒤면, 예전이라 없는 것이 아니라 아직 나오지 않은 것이다
    const last = series.values.at(-1);
    if (last && to > last[0]) return { kind: 'unavailable', note: NOT_YET };
    const startsAt = series.from ?? file.meta.from;
    return { kind: 'unavailable', note: `${startsAt.slice(0, 4)}년 이후` };
  }

  if (RATE_KEYS.includes(key)) {
    const value = deltaPP(series.values, from, to);
    return value === null
      ? { kind: 'unavailable', note: '데이터 없음' }
      : { kind: 'delta', value, unit: '%p' };
  }

  const value = changePct(series.values, from, to);
  return value === null
    ? { kind: 'unavailable', note: '데이터 없음' }
    : { kind: 'change', value };
}

const ALL_KEYS: SeriesKey[] = [
  'sp500',
  'nasdaq',
  'gold',
  'ust10y',
  'policyRate',
  'cpi',
  'kospi',
];

function parseClose(slug: string, text: string): Close {
  const [, date, value] = /^(\d{4}-\d{2}-\d{2}) (\d+(?:\.\d+)?)$/.exec(text) ?? [];
  if (!date) throw new Error(`${slug}: 종가는 "2024-07-16 5667.20" 처럼 적는다: ${text}`);
  return { date, value: Number(value) };
}

/**
 * frontmatter의 event 블록과 시계열을 결합해 타임라인 사건 하나를 만든다.
 *
 * drawdown 사건은 peak~trough 구간으로,
 * moment 사건은 at 기준 전후 12개월 구간으로 지표를 계산한다.
 */
export function buildEvent(
  slug: string,
  title: string,
  fm: EventFrontMatter,
  stub: boolean,
  file: SeriesFile,
): TimelineEvent {
  const markerAt = fm.kind === 'drawdown' ? fm.peak : fm.at;
  const from = fm.kind === 'drawdown' ? fm.peak : shiftMonths(fm.at, -12);
  const to = fm.kind === 'drawdown' ? fm.trough : shiftMonths(fm.at, 12);

  const indicators = {} as Record<SeriesKey, Indicator>;
  for (const key of ALL_KEYS) {
    indicators[key] = indicatorFor(file, key, from, to);
  }

  const computed = indicators.sp500.kind === 'change' ? indicators.sp500.value : null;

  // 손으로 넣은 값이 있으면 화면에 보이는 지표도 그 값으로 맞춘다.
  // 그러지 않으면 지표(-19%)와 drawdown 필드(-34%)가 서로 다른 숫자를 말하게 된다.
  const daily: [SeriesKey, number | undefined][] = [
    ['sp500', fm.headlineDrawdown],
    ['nasdaq', fm.nasdaqDaily],
    ['kospi', fm.kospiDaily],
  ];
  const dailyKeys: SeriesKey[] = [];
  for (const [key, value] of daily) {
    if (value === undefined) continue;
    indicators[key] = { kind: 'change', value };
    dailyKeys.push(key);
  }

  return {
    slug,
    title,
    label: fm.label,
    summary: fm.summary,
    kind: fm.kind,
    markerAt,
    peak: from,
    trough: to,
    href: `/history/${slug}`,
    stub,
    ongoing: fm.ongoing === true,
    // 손으로 넣은 값이 있으면 그것이 이긴다. 금과 금리, 물가는 언제나 자동 계산이다.
    drawdown: fm.headlineDrawdown ?? computed,
    dailyKeys,
    ...(fm.peakClose && fm.troughClose && { closes: [parseClose(slug, fm.peakClose), parseClose(slug, fm.troughClose)] }),
    indicators,
  };
}
