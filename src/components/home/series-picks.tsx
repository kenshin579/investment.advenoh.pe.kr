import Link from 'next/link';
import { SectionHead } from '@/components/section-head';

/** 홈에 권하는 시리즈. 손으로 고른다 */
const PICKS = [
  { name: '연금저축 절세 전략', note: '연금저축 인출 순서, ISA 기본' },
  { name: 'ETF 투자 기초가이드', note: '상품명 읽는 법, 고르는 기준, 세금, 상장폐지' },
  { name: '주식 대가들의 포트폴리오', note: '버핏, 드러켄밀러, 애크먼의 보유 종목' },
  { name: '2024년 투자 연말 총정리', note: 'ETF 적립식, 배당금, 토스 소수점 모으기 결과' },
];

export function SeriesPicks({ counts }: { counts: Map<string, number> }) {
  return (
    <section className="min-w-0 flex-[1_1_460px]">
      <SectionHead title="이어서 읽기" more={{ href: '/series/', label: '시리즈 모두 보기' }} />
      {PICKS.filter(({ name }) => counts.has(name)).map(({ name, note }) => (
        <Link
          key={name}
          href={`/series/${encodeURIComponent(name)}/`}
          prefetch={false}
          className="group flex items-center justify-between gap-5 border-b py-[15px]"
        >
          <span>
            <span className="block text-[19px] font-semibold leading-[1.4] decoration-2 underline-offset-[5px] group-hover:underline">
              {name}
            </span>
            <span className="block text-[15px] text-muted-foreground">{note}</span>
          </span>
          <span className="shrink-0 font-semibold">{counts.get(name)}편</span>
        </Link>
      ))}
    </section>
  );
}
