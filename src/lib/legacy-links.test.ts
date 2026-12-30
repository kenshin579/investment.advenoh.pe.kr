import { describe, expect, it } from 'vitest';
import { legacyTarget } from './legacy-links';

describe('legacyTarget', () => {
  it('분류 주소를 새 목록으로 보낸다', () => {
    expect(legacyTarget('?category=Stock')).toBe('/stock/');
    expect(legacyTarget('?category=etf')).toBe('/etf/');
    expect(legacyTarget('?category=History')).toBe('/timeline/');
    expect(legacyTarget('?category=Bonds')).toBe('/posts/');
  });

  it('검색과 태그 주소를 검색 화면으로 보낸다', () => {
    expect(legacyTarget('?search=%EA%B8%88%EB%A6%AC')).toBe('/search/?q=%EA%B8%88%EB%A6%AC');
    expect(legacyTarget('?category=Stock&search=a%26b')).toBe('/search/?q=a%26b');
    expect(legacyTarget('?tags=ETF')).toBe('/search/?q=ETF');
  });

  it('더 보기로 넘긴 주소는 모든 글로 보낸다', () => {
    expect(legacyTarget('?page=3')).toBe('/posts/');
  });

  it('예전 주소가 아니면 그대로 둔다', () => {
    expect(legacyTarget('')).toBeNull();
    expect(legacyTarget('?utm_source=naver')).toBeNull();
    expect(legacyTarget('?search=')).toBeNull();
  });
});
