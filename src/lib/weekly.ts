export interface WeekLabel {
  year: number;
  month: number;
  week: number;
}

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

/**
 * 주간 정리 글의 폴더 이름에서 어느 주인지 읽는다.
 * 올린 날짜로는 알 수 없다. 4월 1주 글이 3월 31일에 올라오기도 한다.
 *
 * "2025-aug-week2-weekly-stock-summary-…" → 2025년 8월 2주
 */
export function parseWeek(slug: string): WeekLabel | null {
  const match = slug.match(/^(\d{4})-([a-z]{3})[a-z]*-week(\d)(?:-|$)/);
  if (!match) return null;
  const month = MONTHS.indexOf(match[2]) + 1;
  if (month === 0) return null;
  return { year: Number(match[1]), month, week: Number(match[3]) };
}
