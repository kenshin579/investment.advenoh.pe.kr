export type SeriesKey =
  | 'sp500'
  | 'nasdaq'
  | 'gold'
  | 'ust10y'
  | 'policyRate'
  | 'cpi'
  | 'kospi';

export type Indicator =
  | { kind: 'change'; value: number }
  | { kind: 'delta'; value: number; unit: '%p' }
  | { kind: 'fixed'; note: string }
  | { kind: 'unavailable'; note: string };

export interface Close {
  /** "2024-07-16" */
  date: string;
  value: number;
}

export interface TimelineEvent {
  slug: string;
  title: string;
  label: string;
  summary: string;
  kind: 'drawdown' | 'moment';
  markerAt: string;
  peak: string;
  trough: string;
  href: string;
  stub: boolean;
  /** S&P 500 이 아직 고점을 되찾지 못해 저점이 바뀔 수 있다 */
  ongoing: boolean;
  drawdown: number | null;
  /** 달 단위 값이 아니라 frontmatter 에 적은 하루 종가로 잰 지표 */
  dailyKeys: SeriesKey[];
  /** 고점과 저점 날의 S&P 500 종가. 하루 종가로 잰 사건에만 있다 */
  closes?: [Close, Close];
  indicators: Record<SeriesKey, Indicator>;
}

export type Point = [string, number];

export interface SeriesData {
  unit: string;
  from?: string;
  values: Point[];
}

export interface TimelineSeriesFile {
  meta: { generatedAt: string; resolution: string; from: string };
  series: Record<SeriesKey, SeriesData>;
}
