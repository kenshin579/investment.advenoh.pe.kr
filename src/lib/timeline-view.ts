/**
 * 투자 역사 화면에서 그래프의 이름표 자리와 표에 넣을 값을 만든다. 그리는 일은 components/timeline/ 이 한다.
 */
import type { Indicator, SeriesData, SeriesKey, TimelineEvent } from '@/components/timeline/types';
import { eventPeriod, FIGURES, toFigure, type EventFigure } from './market-history';

export interface Size {
  width: number;
  height: number;
}

/** 이름표 하나의 크기(px)와, 그래프 선이나 다른 이름표에서 떼어 놓는 거리(px) */
export interface LabelSize extends Size {
  gap: number;
}

/** 가장 긴 이름과 숫자가 들어가는 크기 */
export const LABEL: LabelSize = { width: 94, height: 43, gap: 8 };

/** 좁은 화면에서 쓰는 작은 이름표 */
export const COMPACT_LABEL: LabelSize = { width: 82, height: 34, gap: 5 };

/** 이름표를 옆으로 뺐을 때 이름표의 끝에서 세로줄까지의 거리(px) */
export const LABEL_INSET = 2;

/** 이름표와 남의 세로줄 사이의 거리(px) */
const LINE_GAP = 2;

/** 점 바로 위나 아래에 놓은 이름표는 이보다 멀 때만 세로줄로 잇는다(px) */
const LEADER_FROM = 18;

/** 피할 수 있으면 피하는 자리에 더하는 거리(px). 이름표는 가리키는 점까지의 거리가 가장 짧은 자리로 간다 */
const PENALTY = { aside: 12, moved: 26, coversGrid: 60, blocksNext: 200, noRoom: 2000 };

/** 좁은 화면에서 이름표가 점에서 이보다 멀면(px) 어느 점인지 알아보기 어려워 뺀다 */
const FARTHEST_WHEN_CROWDED = 150;

/** 가로 눈금선의 숫자가 차지하는 크기(px). 선 바로 위에 있다 */
const GRID_TEXT = { width: 36, height: 16 };

interface Box {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

export interface LabelPlace {
  /** 이름표가 가리키는 점의 가로 자리(%) */
  left: number;
  /** 점에서 보아 이름표를 가운데 맞추는지, 왼쪽이나 오른쪽으로 빼는지 */
  side: 'center' | 'left' | 'right';
  /** 점의 위에 있는가 */
  isAbove: boolean;
  /** 이름표의 위쪽 끝. 그래프 위에서 잰 % */
  top: number;
  /** 이름표와 점을 잇는 세로줄. 위쪽 끝과 길이(%). 없어도 어느 점인지 보이면 길이가 0 이다 */
  leader: { top: number; height: number };
}

const SIDES: LabelPlace['side'][] = ['center', 'left', 'right'];

function overlaps(a: Box, b: Box, labelGap: number): boolean {
  // 세로줄은 폭이 없어 이름표에 바짝 붙어도 어느 것인지 보인다
  const gap = a.left === a.right || b.left === b.right ? LINE_GAP : labelGap;
  return (
    a.left < b.right + gap &&
    b.left < a.right + gap &&
    a.top < b.bottom + labelGap &&
    b.top < a.bottom + labelGap
  );
}

/** 가로 자리 순서로 놓인 점에서 x 이상인 첫 점 */
function firstFrom(points: { x: number }[], x: number): number {
  let low = 0;
  let high = points.length;
  while (low < high) {
    const middle = (low + high) >> 1;
    if (points[middle].x < x) low = middle + 1;
    else high = middle;
  }
  return low;
}

export interface LabelSpan {
  /** 구간의 첫 점과 끝 점이 몇 번째인가 */
  from: number;
  to: number;
  /** 자리가 모자랄 때 큰 것부터 놓는다 */
  weight?: number;
  /** 바로 앞 화면에서의 자리. 되도록 같은 쪽에 둔다 */
  previous?: LabelPlace | null;
}

interface PlaceOptions {
  label?: LabelSize;
  /** 이름을 다 적을 자리가 없는 좁은 화면인가 */
  crowded?: boolean;
  /** 되도록 덮지 않을 눈금 숫자의 자리(0~1) */
  avoid?: { left: number; top: number }[];
}

/**
 * 그래프 선과 다른 이름표를 가리지 않는 자리를 찾는다. 놓을 자리가 없으면 null 이다.
 * 앞선 사건부터 구간의 가장 높은 점 위와 가장 낮은 점 아래를 견주어 점에 가까운 쪽에 놓는다.
 *
 * points 는 그래프의 왼쪽 위를 0, 오른쪽 아래를 1 로 본 점의 자리다. 보이는 기간 밖의 점은 0~1 을 벗어난다.
 * 그래프가 width 보다 넓어지면 이름표 사이가 벌어지기만 한다.
 */
export function placeLabels(
  points: { x: number; y: number }[],
  spans: LabelSpan[],
  { width, height }: Size,
  { label: size = LABEL, crowded = false, avoid = [] }: PlaceOptions = {},
): (LabelPlace | null)[] {
  const dots = points.map(({ x, y }) => ({ x: x * width, y: y * height }));
  const gridTexts = avoid.map(({ left, top }) => ({
    left: left * width,
    right: left * width + GRID_TEXT.width,
    top: top * height - GRID_TEXT.height,
    bottom: top * height,
  }));
  const taken: Box[] = [];

  /** 구간의 가장 높은 점이나 가장 낮은 점 */
  const tipOf = ({ from, to }: LabelSpan, isAbove: boolean) =>
    dots.slice(from, to + 1).reduce((tip, dot) => ((isAbove ? dot.y < tip.y : dot.y > tip.y) ? dot : tip));

  const order = spans.map((_, index) => index);
  if (crowded) order.sort((a, b) => (spans[b].weight ?? 0) - (spans[a].weight ?? 0));
  const places: (LabelPlace | null)[] = spans.map(() => null);

  order.forEach((index, turn) => {
    const span = spans[index];
    const later = order.slice(turn + 1).map((next) => spans[next]);

    const options = [true, false].flatMap((isAbove) => {
      const away = isAbove ? -1 : 1;
      const tip = tipOf(span, isAbove);

      return SIDES.map((side) => {
        const start = { center: tip.x - size.width / 2, left: tip.x + LABEL_INSET - size.width, right: tip.x - LABEL_INSET }[side];
        const left = Math.min(Math.max(start, 0), width - size.width);
        const right = left + size.width;

        // near 는 점을 마주 보는 이름표의 끝이다
        const boxesAt = (near: number) => ({
          label: { left, right, top: isAbove ? near - size.height : near, bottom: isAbove ? near : near + size.height },
          leader: { left: tip.x, right: tip.x, top: Math.min(near, tip.y), bottom: Math.max(near, tip.y) },
        });
        const isInside = (near: number) => {
          const { label } = boxesAt(near);
          return label.top >= 0 && label.bottom <= height - size.gap;
        };
        const isTaken = (near: number) => {
          const { label, leader } = boxesAt(near);
          return taken.some((box) => overlaps(box, label, size.gap) || overlaps(box, leader, size.gap));
        };

        // 이름표 폭 안에서 선이 가장 튀어나온 곳부터 시작해 겹치는 것이 없을 때까지 멀어진다
        const under = dots.slice(Math.max(firstFrom(dots, left) - 1, 0), firstFrom(dots, right) + 1).map(({ y }) => y);
        const edge = isAbove ? Math.min(...under) : Math.max(...under);
        const nearest = edge + away * size.gap;
        let near = nearest;
        while (isInside(near) && isTaken(near)) near += away;
        const hasRoom = isInside(near);

        const boxes = boxesAt(hasRoom ? near : nearest);
        const distance = boxes.leader.bottom - boxes.leader.top;
        // 뒤에 오는 사건의 점 바로 위나 아래를 막으면 그 사건의 이름표가 갈 곳이 없다
        const blocksNext = !crowded && later.some((next) => tipOf(next, isAbove).x < right + LINE_GAP);
        const hasMoved = span.previous && (span.previous.side !== side || span.previous.isAbove !== isAbove);
        const coversGrid = gridTexts.some((box) => overlaps(box, boxes.label, 0));
        const cost =
          distance +
          (side === 'center' ? 0 : PENALTY.aside) +
          (hasMoved ? PENALTY.moved : 0) +
          (coversGrid ? PENALTY.coversGrid : 0) +
          (blocksNext ? PENALTY.blocksNext : 0) +
          (hasRoom ? 0 : PENALTY.noRoom);
        return { ...boxes, side, isAbove, tip, distance, hasRoom, cost };
      });
    });

    const best = options.reduce((found, option) => (option.cost < found.cost ? option : found));
    const { label, leader, side, isAbove, tip, distance } = best;
    if (!best.hasRoom || (crowded && distance > FARTHEST_WHEN_CROWDED)) return;
    taken.push(label, leader);
    // 옆으로 뺀 이름표는 가까워도 옆 사건의 이름으로 읽힐 수 있다
    const hasLeader = side !== 'center' || distance >= LEADER_FROM;

    const percent = (value: number, whole: number) => Math.round((value / whole) * 10000) / 100;
    places[index] = {
      left: percent(tip.x, width),
      side,
      isAbove,
      top: percent(label.top, height),
      leader: { top: percent(leader.top, height), height: hasLeader ? percent(distance, height) : 0 },
    };
  });
  return places;
}

export interface TableColumn {
  key: SeriesKey;
  label: string;
  /** 자료가 언제부터 있는지 */
  note?: string;
}

export interface TableCell extends EventFigure {
  /** 막대 길이(%). 같은 눈금을 쓰는 지표에서 가장 크게 움직인 값이 100 이다 */
  bar: number;
}

export interface TableRow {
  slug: string;
  name: string;
  period: string;
  summary: string;
  href: string;
  cells: TableCell[];
}

function columnNote(key: SeriesKey, { from }: SeriesData): string | undefined {
  if (key === 'gold') return '1968년 전은 고정가';
  return from && `${from.slice(0, 4)}년부터`;
}

/** 언제부터 있는 자료인지는 열 이름에 있으므로 칸에는 짧게 적는다 */
function shortNote(indicator: Indicator): string | undefined {
  if (indicator.kind === 'unavailable') return /^\d{4}년 이후$/.test(indicator.note) ? '집계 전' : indicator.note;
  if (indicator.kind === 'fixed') return indicator.note.replace(/^고정 (\$[\d.,]+)\/oz$/, '$1 고정');
}

/** 사건을 줄, 지표를 열로 한 표. 막대는 %로 잰 지표끼리, %p로 잰 금리끼리 눈금이 같다 */
export function buildEventTable(
  events: TimelineEvent[],
  series: Record<SeriesKey, SeriesData>,
): { columns: TableColumn[]; rows: TableRow[] } {
  const largest = { change: 0, delta: 0 };
  for (const { indicators } of events) {
    for (const { key } of FIGURES) {
      const indicator = indicators[key];
      if (indicator.kind === 'change' || indicator.kind === 'delta') {
        largest[indicator.kind] = Math.max(largest[indicator.kind], Math.abs(indicator.value));
      }
    }
  }

  return {
    columns: FIGURES.map(({ key, label }) => ({ key, label, note: columnNote(key, series[key]) })),
    rows: events.map((event) => ({
      slug: event.slug,
      name: event.label,
      period: eventPeriod(event),
      summary: event.summary,
      href: `${event.href}/`,
      cells: FIGURES.map(({ key, label }) => {
        const indicator = event.indicators[key];
        const figure = toFigure(label, indicator);
        if (indicator.kind === 'change' || indicator.kind === 'delta') {
          const bar = Math.round((Math.abs(indicator.value) / largest[indicator.kind]) * 1000) / 10;
          return { ...figure, bar };
        }
        return { ...figure, text: shortNote(indicator) ?? figure.text, bar: 0 };
      }),
    })),
  };
}
