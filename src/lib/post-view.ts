/**
 * 목록에 글 한 편을 보일 때 쓰는 것들.
 * 서버 컴포넌트와 검색 화면(브라우저)이 함께 쓰므로 fs 를 import 하지 않는다.
 */
import type { BlogPost } from '@/types/blog';

/** 목록 한 줄이 쓰는 값만 추린 글 */
export type ListedPost = Pick<
  BlogPost,
  'slug' | 'title' | 'categories' | 'date' | 'readingTime' | 'quizCount' | 'figure' | 'figureNote'
>;

export function postHref(post: Pick<BlogPost, 'slug' | 'categories'>): string {
  return `/${(post.categories[0] || 'etc').toLowerCase()}/${post.slug}/`;
}

export function hasCategory(post: Pick<BlogPost, 'categories'>, key: string): boolean {
  return post.categories.some((category) => category.toLowerCase() === key.toLowerCase());
}

/** "ISA 계좌, 이것만 알면 된다 — 비과세·손익 통산·분리과세 총정리" 를 줄표 앞뒤로 나눈다 */
export function splitTitle(title: string): { main: string; sub?: string } {
  const [main, ...rest] = title.split(' — ');
  return rest.length > 0 ? { main, sub: rest.join(' — ') } : { main };
}

/** "2026-03-07" → "2026.03.07" */
export function formatDay(date: string): string {
  return date.replaceAll('-', '.');
}

/** "2026-03-07" → "2026년 3월 7일", "2007-10" → "2007년 10월" */
export function formatLongDay(date: string): string {
  const [year, month, day] = date.split('-').map(Number);
  return `${year}년 ${month}월${day ? ` ${day}일` : ''}`;
}

export interface FigurePart {
  kind: 'number' | 'percent' | 'unit';
  text: string;
}

/**
 * 큰 숫자를 숫자와 단위로 나눈다. 단위는 작게 그린다.
 *
 * "1,500만 원" → 1,500 / 만 원
 * "3~5%" → 3~5 / %
 * "8월 2주" → 8 / 월 / 2 / 주
 */
export function splitFigure(figure: string): FigurePart[] {
  const parts = figure.match(/[+−]?\d[\d.,:~]*|%p?|[^\d%+−]+/g) ?? [];
  return parts
    .map((part): FigurePart => {
      if (/\d/.test(part)) return { kind: 'number', text: part };
      if (part.startsWith('%')) return { kind: 'percent', text: part };
      return { kind: 'unit', text: part.trim() };
    })
    .filter((part) => part.text !== '');
}

/** 부호가 붙은 숫자만 오르내림 색을 쓴다 */
export function figureTone(figure: string): 'up' | 'down' | undefined {
  if (figure.startsWith('+')) return 'up';
  if (figure.startsWith('−')) return 'down';
  return undefined;
}

/** 큰 숫자를 그릴 때 숫자 크기를 1로 본 단위의 크기 */
export const FIGURE_SCALE = { number: 1, percent: 0.56, unit: 0.34 };

/**
 * 큰 숫자가 글자 크기의 몇 배쯤 되는 폭을 차지하는가.
 * 자리보다 넓은 숫자를 줄여 그릴 때 쓴다. 글자 폭은 IBM Plex Sans 의 값이고, 사이 여백까지 넉넉히 센다.
 */
export function figureWidth(figure: string): number {
  return splitFigure(figure).reduce((width, { kind, text }) => {
    const letters = [...text].reduce((sum, letter) => {
      if (/[.,:\s]/.test(letter)) return sum + 0.28;
      return sum + (kind === 'number' ? 0.54 : 0.9);
    }, 0);
    return width + letters * FIGURE_SCALE[kind] + 0.1;
  }, 0);
}
