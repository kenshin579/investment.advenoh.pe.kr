import { describe, expect, it } from 'vitest';
import { figureTone, figureWidth, formatDay, formatLongDay, postHref, splitFigure, splitTitle } from './post-view';

describe('splitFigure', () => {
  const texts = (figure: string) => splitFigure(figure).map((part) => `${part.kind}:${part.text}`);

  it('숫자와 한글 단위를 나눈다', () => {
    expect(texts('1,500만 원')).toEqual(['number:1,500', 'unit:만 원']);
    expect(texts('9조 달러')).toEqual(['number:9', 'unit:조 달러']);
    expect(texts('10:1 분할')).toEqual(['number:10:1', 'unit:분할']);
    expect(texts('23:30 개장')).toEqual(['number:23:30', 'unit:개장']);
  });

  it('퍼센트와 범위, 부호를 숫자 쪽에 바르게 붙인다', () => {
    expect(texts('9.9%')).toEqual(['number:9.9', 'percent:%']);
    expect(texts('8~12%')).toEqual(['number:8~12', 'percent:%']);
    expect(texts('−56.8%')).toEqual(['number:−56.8', 'percent:%']);
  });

  it('숫자가 둘이면 차례대로 나눈다', () => {
    expect(texts('8월 2주')).toEqual(['number:8', 'unit:월', 'number:2', 'unit:주']);
  });
});

describe('figureTone', () => {
  it('부호가 있을 때만 색을 정한다', () => {
    expect(figureTone('+42.5%')).toBe('up');
    expect(figureTone('−56.8%')).toBe('down');
    expect(figureTone('9.9%')).toBeUndefined();
  });
});

describe('splitTitle', () => {
  it('줄표 앞뒤로 나눈다. 빼기표는 나누지 않는다', () => {
    expect(splitTitle('ISA 계좌 — 총정리')).toEqual({ main: 'ISA 계좌', sub: '총정리' });
    expect(splitTitle('25년 8월 2째주 - 섹터')).toEqual({ main: '25년 8월 2째주 - 섹터' });
  });
});

describe('postHref, formatDay, formatLongDay', () => {
  it('분류를 소문자로 바꾸고 끝에 빗금을 붙인다', () => {
    expect(postHref({ slug: 'isa-basics', categories: ['Etc'] })).toBe('/etc/isa-basics/');
    expect(postHref({ slug: 'none', categories: [] })).toBe('/etc/none/');
  });

  it('날짜를 점으로 잇는다', () => {
    expect(formatDay('2026-03-07')).toBe('2026.03.07');
  });

  it('날이 없으면 달까지만 적는다', () => {
    expect(formatLongDay('2026-03-07')).toBe('2026년 3월 7일');
    expect(formatLongDay('2007-10')).toBe('2007년 10월');
  });
});

describe('figureWidth', () => {
  it('숫자가 길거나 단위가 붙을수록 넓다', () => {
    expect(figureWidth('9')).toBeCloseTo(0.64);
    expect(figureWidth('9.9%')).toBeCloseTo(0.54 * 2 + 0.28 + 0.1 + 0.9 * 0.56 + 0.1);
    expect(figureWidth('1,500만 원')).toBeCloseTo(0.54 * 4 + 0.28 + 0.1 + (0.9 * 2 + 0.28) * 0.34 + 0.1);
  });
});
