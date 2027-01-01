/**
 * 투자 역사 화면의 그래프에서 보이는 기간(view)을 정하고, 그 기간에 맞춰 선과 눈금과 이름표의 자리를 잡는다.
 * 그래프에 넣을 값은 빌드할 때 buildTimelineChart 가 만들고, 나머지는 확대할 때마다 브라우저에서 부른다.
 */
import type { Point, TimelineEvent } from '@/components/timeline/types';
import { buildMarketHistory, toMonths, type EventFigure } from './market-history';
import { COMPACT_LABEL, LABEL, placeLabels, type LabelPlace, type Size } from './timeline-view';

export interface ChartEvent {
  slug: string;
  label: string;
  /** S&P 500 이 움직인 폭 */
  move: EventFigure;
  /** 잰 기간의 첫 점과 끝 점이 몇 번째 점인가 */
  from: number;
  to: number;
}

export interface TimelineChart {
  /** 첫 달을 toMonths 로 센 수 */
  start: number;
  /** 달마다 하나인 S&P 500 값. 그달 평균이고, 사건의 고점과 저점이 든 달만 그날의 종가다 */
  values: number[];
  /** 달의 한가운데가 아니라 정해진 날에 찍는 점. [몇 번째 점, 가로 자리] */
  dated: [number, number][];
  last: { month: string; value: string };
  events: ChartEvent[];
}

/** 점의 가로 자리(첫 달의 한가운데에서 몇 달 떨어졌나)와 로그를 씌운 값 */
export interface Line {
  at: number[];
  logs: number[];
}

/** 보이는 기간. 첫 달의 한가운데에서 몇 달 떨어졌나로 적는다 */
export interface View {
  from: number;
  to: number;
}

/** 자리를 0~1 로 바꾸는 눈금. 세로는 위가 0 이다 */
export interface Scale {
  x: (at: number) => number;
  y: (log: number) => number;
  low: number;
  high: number;
}

/** 가장 가까이 볼 때의 달 수. 값이 한 달에 하나라 더 좁히면 꺾은선만 커진다 */
export const MIN_MONTHS = 36;

/** 이보다 좁은 그래프(px)에는 작은 이름표를 쓴다 */
const COMPACT_BELOW = 700;
/** 이보다 좁은 그래프(px)에는 이름을 다 적을 자리가 없다. 크게 움직인 사건부터 놓고 자리가 없는 이름은 뺀다 */
const CROWDED_BELOW = 900;

/** 확대했을 때 선 위와 아래에 이름표가 들어갈 자리(px) */
const ROOM = { top: 66, bottom: 58 };
const COMPACT_ROOM = { top: 52, bottom: 46 };

/** 그래프 전체를 볼 때의 눈금. 선의 왼쪽은 비어 있어 가로줄을 중간부터 긋는다 */
const FULL_GRID = [
  { value: 100, left: 0.38 },
  { value: 1000, left: 0.6 },
];
const FULL_YEAR_STEP = 20;

const clamp = (value: number, low: number, high: number) => Math.min(Math.max(value, low), high);

export function buildTimelineChart(series: Point[], events: TimelineEvent[]): TimelineChart {
  const { last, events: spans } = buildMarketHistory(series, events);
  const start = toMonths(series[0][0]);
  const values = series.map(([, value]) => value);
  const dated: TimelineChart['dated'] = [];

  /** 그날이 든 달의 평균을 그날의 종가로 바꾸고, 몇 번째 점인지 돌려준다 */
  const pin = ({ date, value }: { date: string; value: number }) => {
    const [year, month, day] = date.split('-').map(Number);
    const index = toMonths(date) - start;
    const days = new Date(Date.UTC(year, month, 0)).getUTCDate();
    values[index] = value;
    dated.push([index, Math.round((index - 0.5 + (day - 0.5) / days) * 100) / 100]);
    return index;
  };

  const chartEvents = events.map(({ slug, label, closes }, i) => {
    const { from, to, figures } = spans[i];
    const [peak, trough] = closes ?? [];
    return { slug, label, move: figures[0], from: peak ? pin(peak) : from, to: trough ? pin(trough) : to };
  });

  // 저점이 자료의 마지막 달이면 그 뒤에 오른 값이 사라진다. 그달 평균을 달의 끝에 하나 더 찍는다
  const end = series.length - 1;
  if (dated.some(([index]) => index === end)) {
    values.push(series[end][1]);
    dated.push([end + 1, end + 0.5]);
  }
  return { start, values, dated, last, events: chartEvents };
}

export function toLine({ values, dated }: Pick<TimelineChart, 'values' | 'dated'>): Line {
  const at = values.map((_, index) => index);
  for (const [index, place] of dated) at[index] = place;
  return { at, logs: values.map(Math.log) };
}

export function fullView({ at }: Line): View {
  return { from: 0, to: at[at.length - 1] };
}

/** 길이와 자리를 그래프 안으로 맞춘다 */
export function fitView({ from, to }: View, full: View): View {
  const length = clamp(to - from, MIN_MONTHS, full.to);
  const left = clamp(from, 0, full.to - length);
  return { from: left, to: left + length };
}

/** center 를 그 자리에 둔 채 보이는 길이를 factor 배로 바꾼다 */
export function zoomView(view: View, factor: number, center: number, full: View): View {
  const length = view.to - view.from;
  const next = clamp(length * factor, MIN_MONTHS, full.to);
  const from = center - ((center - view.from) / length) * next;
  return fitView({ from, to: from + next }, full);
}

export function isFullView(view: View, full: View): boolean {
  return view.to - view.from >= full.to - 0.01;
}

/** at 에서의 값. 두 점 사이면 이은 선 위의 값이다 */
function logAt({ at, logs }: Line, place: number): number {
  const next = at.findIndex((value) => value >= place);
  if (next <= 0) return logs[next === 0 ? 0 : logs.length - 1];
  const share = (place - at[next - 1]) / (at[next] - at[next - 1]);
  return logs[next - 1] + (logs[next] - logs[next - 1]) * share;
}

/** from 부터 to 까지의 선. 두 끝이 점 사이에 있으면 거기서 자른다 */
export function sliceLine(line: Line, { from, to }: View): [number, number][] {
  const points: [number, number][] = [];
  line.at.forEach((at, index) => {
    if (at > from && at < to) points.push([at, line.logs[index]]);
  });
  return [[from, logAt(line, from)], ...points, [to, logAt(line, to)]];
}

/** 보이는 기간의 가장 낮은 값과 높은 값에 맞춘 눈금. 확대하면 위아래에 이름표 자리를 남긴다 */
export function buildScale(line: Line, view: View, { width, height }: Size): Scale {
  const logs = sliceLine(line, view).map(([, log]) => log);
  const low = Math.min(...logs);
  const high = Math.max(...logs);
  const full = fullView(line);
  const length = view.to - view.from;
  // 전체를 볼 때는 선의 위아래가 비어 있어 자리를 남기지 않는다. 확대하는 동안 서서히 벌어진다
  const zoomed = isFullView(view, full) ? 0 : clamp((1 - length / full.to) * 5, 0, 1);
  const room = width < COMPACT_BELOW ? COMPACT_ROOM : ROOM;
  const top = (zoomed * room.top) / height;
  const inner = 1 - top - (zoomed * room.bottom) / height;
  return {
    x: (at) => (at - view.from) / length,
    y: (log) => top + ((high - log) / (high - low)) * inner,
    low,
    high,
  };
}

const NICE_STEPS = [0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000];

function niceValues(low: number, high: number): number[] {
  if (high / low > 4) {
    return [1, 10, 100, 1000, 10000].flatMap((ten) => [ten, ten * 2, ten * 5]).filter((value) => value >= low && value <= high);
  }
  const step = NICE_STEPS.find((size) => (high - low) / size <= 6) ?? 5000;
  const values: number[] = [];
  for (let value = Math.ceil(low / step) * step; value <= high; value += step) values.push(value);
  return values;
}

/** 가로 눈금선. 자리는 0~1 이다 */
export function gridLines({ low, high, y }: Scale, isFull: boolean): { label: string; left: number; top: number }[] {
  const lines = isFull ? FULL_GRID : niceValues(Math.exp(low), Math.exp(high)).map((value) => ({ value, left: 0 }));
  return lines.map(({ value, left }) => ({ label: value.toLocaleString('en-US'), left, top: y(Math.log(value)) }));
}

/** 가로축의 연도. 자리는 0~1 이다. width 는 그래프의 폭(px) */
export function yearTicks(start: number, view: View, isFull: boolean, width: number): { label: string; left: number }[] {
  const length = view.to - view.from;
  const gap = Math.max(50, width / 12);
  const step = isFull ? FULL_YEAR_STEP : ([1, 2, 5, 10, 20].find((years) => ((years * 12) / length) * width >= gap) ?? 50);
  const ticks: { label: string; left: number }[] = [];
  for (let year = Math.ceil((start + view.from) / 12 / step) * step; year * 12 - start <= view.to; year += step) {
    ticks.push({ label: String(year), left: (year * 12 - start - view.from) / length });
  }
  return ticks;
}

/** at 이 든 달. "2024년 7월" */
export function monthName(start: number, at: number): string {
  // 달의 한가운데가 정수라 그달은 앞뒤로 반 달씩이다. 마지막 달의 끝은 그달로 친다
  const month = start + Math.ceil(at - 0.5);
  return `${Math.floor(month / 12)}년 ${(month % 12) + 1}월`;
}

/** 사건에서 지금 보이는 부분. 하나도 보이지 않으면 null */
export function visibleSpan({ at }: Line, { from, to }: ChartEvent, view: View): View | null {
  const span = { from: Math.max(at[from], view.from), to: Math.min(at[to], view.to) };
  return span.from < span.to ? span : null;
}

export function isCompact(width: number): boolean {
  return width < COMPACT_BELOW;
}

/**
 * 사건마다 이름표 자리를 잡는다. 절반 넘게 가려졌거나 놓을 자리가 없는 사건은 null 이다.
 * previous 는 바로 앞 화면의 자리다. 확대하는 동안 이름표가 이쪽저쪽으로 뛰지 않게 되도록 같은 쪽에 둔다.
 */
export function placeEvents(
  line: Line,
  events: ChartEvent[],
  view: View,
  size: Size,
  previous?: (LabelPlace | null)[],
): (LabelPlace | null)[] {
  const scale = buildScale(line, view, size);
  const points = line.at.map((at, index) => ({ x: scale.x(at), y: scale.y(line.logs[index]) }));
  const isFull = isFullView(view, fullView(line));
  const compact = isCompact(size.width);

  const shown = events.flatMap((event, index) => {
    const span = visibleSpan(line, event, view);
    if (!span || span.to - span.from < (line.at[event.to] - line.at[event.from]) / 2) return [];
    let { from, to } = event;
    while (from < to && line.at[from] < view.from) from++;
    while (to > from && line.at[to] > view.to) to--;
    return [{ index, from, to, weight: Math.abs(Number.parseFloat(event.move.text.replace('−', '-'))), previous: isFull ? null : previous?.[index] }];
  });

  const places = placeLabels(points, shown, size, {
    label: compact ? COMPACT_LABEL : LABEL,
    crowded: size.width < CROWDED_BELOW,
    avoid: isFull && !compact ? [] : gridLines(scale, isFull),
  });
  const result: (LabelPlace | null)[] = events.map(() => null);
  shown.forEach(({ index }, i) => (result[index] = places[i]));
  return result;
}
