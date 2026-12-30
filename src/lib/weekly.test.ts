import { describe, expect, it } from 'vitest';
import { parseWeek } from './weekly';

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
