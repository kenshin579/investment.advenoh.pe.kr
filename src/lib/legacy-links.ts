import { findCategory } from './categories';

/**
 * 홈이 목록과 검색을 겸하던 때의 주소가 지금은 어디인지 알려 준다.
 * 검색 결과나 즐겨찾기에 남은 /?category=Stock, /?search=금리 같은 주소로 들어온 사람을 위한 것이다.
 */
export function legacyTarget(query: string): string | null {
  const params = new URLSearchParams(query);
  const words = params.get('search') || params.get('tags');
  if (words) return `/search/?q=${encodeURIComponent(words)}`;
  const category = params.get('category');
  if (category) return findCategory(category)?.href ?? '/posts/';
  return params.has('page') ? '/posts/' : null;
}
