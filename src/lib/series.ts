/** 시리즈를 묶고 늘어놓는 규칙. 홈과 시리즈 화면, 글 화면이 함께 쓴다 */
import type { BlogPost, Series } from '@/types/blog';

/** 먼저 권하는 시리즈. 홈과 시리즈 화면 위쪽에 이 순서로 나온다. 이름은 글의 series 값과 같아야 한다 */
const PICKS = ['연금저축 절세 전략', 'ETF 투자 기초가이드', '주식 대가들의 포트폴리오', '2024년 투자 연말 총정리'];

/** 한 줄 소개. 적지 않은 시리즈는 이름만 나온다 */
const NOTES: Record<string, string | undefined> = {
  '연금저축 절세 전략': '연금저축 인출 순서, ISA 기본, ISA 만기 자금 옮기기',
  'ETF 투자 기초가이드': '상품명 읽는 법, 고르는 기준, 세금, 상장폐지',
  '주식 대가들의 포트폴리오': '버핏, 드러켄밀러, 애크먼의 보유 종목',
  '2024년 투자 연말 총정리': 'ETF 적립식, 배당금, 토스 소수점 모으기 결과',
  '2025년 주간 주식 정리': '국내와 미국 ETF를 섹터별 수익률로 줄 세운 글',
  '2024년 글로벌 시장 전망 및 주요 일정': '분기마다 챙길 일정과 이벤트',
};

export function seriesHref(name: string): string {
  return `/series/${encodeURIComponent(name)}/`;
}

/** 먼저 쓴 글부터. 같은 날 올린 글은 seriesOrder 를 적은 글이 앞에 온다 */
export function compareInSeries(a: BlogPost, b: BlogPost): number {
  return (
    a.date.localeCompare(b.date) || (a.seriesOrder ?? 99) - (b.seriesOrder ?? 99) || a.slug.localeCompare(b.slug)
  );
}

/** 다 읽는 데 걸리는 시간(분) */
export function readingMinutes(posts: BlogPost[]): number {
  return posts.reduce((sum, { readingTime }) => sum + readingTime, 0);
}

/** 글을 시리즈로 묶는다. 권하는 것과 나머지를 나누고, 나머지는 새 글이 있는 시리즈부터다 */
export function groupSeries(posts: BlogPost[]): { picks: Series[]; rest: Series[] } {
  const all = new Map<string, Series>();
  for (const post of posts.toSorted(compareInSeries)) {
    if (!post.series || post.stub) continue;
    const series = all.get(post.series) ?? { name: post.series, note: NOTES[post.series], posts: [] };
    series.posts.push(post);
    all.set(post.series, series);
  }

  const lastDay = ({ posts: items }: Series) => items[items.length - 1].date;
  return {
    picks: PICKS.flatMap((name) => all.get(name) ?? []),
    rest: [...all.values()]
      .filter(({ name }) => !PICKS.includes(name))
      .sort((a, b) => lastDay(b).localeCompare(lastDay(a))),
  };
}
