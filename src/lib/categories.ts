export interface CategoryInfo {
  /** frontmatter 의 category 값 */
  key: string;
  label: string;
  /** 이 분류의 글을 모아 보는 곳. 투자 역사는 타임라인이 목록을 대신한다 */
  href: string;
}

/** 머리글 메뉴에 나오는 순서 */
export const CATEGORIES: CategoryInfo[] = [
  { key: 'Stock', label: '주식', href: '/stock/' },
  { key: 'ETF', label: 'ETF', href: '/etf/' },
  { key: 'Weekly', label: '주간 정리', href: '/weekly/' },
  { key: 'Etc', label: '기타', href: '/etc/' },
  { key: 'History', label: '투자 역사', href: '/timeline/' },
];

/** 대소문자를 가리지 않는다. 글 주소는 소문자이고 frontmatter 는 대문자로 시작한다 */
export function findCategory(key: string | undefined): CategoryInfo | undefined {
  return CATEGORIES.find((category) => category.key.toLowerCase() === key?.toLowerCase());
}
