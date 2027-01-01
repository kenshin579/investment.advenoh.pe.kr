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

export interface WeeklyMonth<T> {
  year: number;
  month: number;
  weeks: { week: number; post: T }[];
}

/** 주간 정리를 달마다 묶는다. 달도 주도 앞선 것부터다 */
export function groupByMonth<T extends { slug: string }>(posts: T[]): WeeklyMonth<T>[] {
  const weeks = posts
    .flatMap((post) => {
      const label = parseWeek(post.slug);
      return label ? [{ ...label, post }] : [];
    })
    .sort((a, b) => a.year - b.year || a.month - b.month || a.week - b.week);
  return [...Map.groupBy(weeks, ({ year, month }) => `${year}-${month}`).values()].map((items) => ({
    year: items[0].year,
    month: items[0].month,
    weeks: items.map(({ week, post }) => ({ week, post })),
  }));
}
