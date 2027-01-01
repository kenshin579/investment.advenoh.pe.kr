/** 이름표 자리를 시험할 때 쓰는 셈. 화면에서는 쓰지 않는다 */
import { LABEL, LABEL_INSET, type LabelPlace, type LabelSize, type Size } from './timeline-view';

/** 자리에서 이름표가 놓이는 상자(px)를 되돌린다. history-chart.tsx 의 CSS 와 같은 셈이다 */
export function toBox({ left, side, top }: LabelPlace, { width, height }: Size, label: LabelSize = LABEL) {
  const tip = (left / 100) * width;
  const start = { center: tip - label.width / 2, left: tip + LABEL_INSET - label.width, right: tip - LABEL_INSET }[side];
  const x = Math.min(Math.max(start, 0), width - label.width);
  const y = (top / 100) * height;
  return { left: x, right: x + label.width, top: y, bottom: y + label.height };
}

/** 이름표끼리, 이름표와 선이나 남의 세로줄이 겹치거나 그래프를 벗어난 곳을 모두 적는다 */
export function findCollisions(
  points: { x: number; y: number }[],
  places: (LabelPlace | null)[],
  size: Size,
  label: LabelSize = LABEL,
): string[] {
  const dots = points.map(({ x, y }) => ({ x: x * size.width, y: y * size.height }));
  const shown = places.flatMap((place, index) => (place ? [{ index, place, box: toBox(place, size, label) }] : []));
  const problems: string[] = [];

  for (const { index, box } of shown) {
    if (box.top < 0 || box.bottom > size.height) problems.push(`${index}번이 그래프 밖`);
    if (dots.some(({ x, y }) => x >= box.left && x <= box.right && y > box.top && y < box.bottom)) {
      problems.push(`${index}번과 선`);
    }
    for (const other of shown) {
      if (other.index === index) continue;
      const isBeside = box.right <= other.box.left || other.box.right <= box.left;
      const isApart = box.bottom <= other.box.top || other.box.bottom <= box.top;
      if (other.index > index && !isBeside && !isApart) problems.push(`${index}번과 ${other.index}번`);

      const { left, leader } = other.place;
      const x = (left / 100) * size.width;
      const top = (leader.top / 100) * size.height;
      const bottom = top + (leader.height / 100) * size.height;
      if (leader.height > 0 && x > box.left && x < box.right && bottom > box.top && top < box.bottom) {
        problems.push(`${index}번과 ${other.index}번의 세로줄`);
      }
    }
  }
  return problems;
}
