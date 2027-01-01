import { describe, expect, it } from 'vitest';
import { groupByMonth, parseWeek } from './weekly';

describe('parseWeek', () => {
  it('폴더 이름에서 연도, 달, 주를 읽는다', () => {
    expect(parseWeek('2025-aug-week2-weekly-stock-summary-sector-and-stock-trends')).toEqual({ year: 2025, month: 8, week: 2 });
    expect(parseWeek('2024-june-week2-korea-us-weekly-leading-sector-summary')).toEqual({ year: 2024, month: 6, week: 2 });
  });

  it('모양이 다르면 null 이다', () => {
    expect(parseWeek('2025-q2-stock-masters-portfolio-changes')).toBeNull();
    expect(parseWeek('2025-foo-week2-summary')).toBeNull();
    expect(parseWeek('isa-basics')).toBeNull();
  });
});

describe('groupByMonth', () => {
  it('달과 주의 순서로 묶고, 주간 정리가 아닌 글은 뺀다', () => {
    const slugs = ['2025-mar-week2-a', 'isa-basics', '2024-june-week2-b', '2025-mar-week1-c'];
    const months = groupByMonth(slugs.map((slug) => ({ slug })));
    expect(months.map(({ year, month, weeks }) => [year, month, weeks.map(({ week }) => week)])).toEqual([
      [2024, 6, [2]],
      [2025, 3, [1, 2]],
    ]);
  });
});
