import Link from 'next/link';
import { SectionHead } from '@/components/section-head';
import { seriesHref } from '@/lib/series';
import type { Series } from '@/types/blog';

/** 홈에 권하는 시리즈 */
export function SeriesPicks({ series }: { series: Series[] }) {
  return (
    <section className="min-w-0 flex-[1_1_460px]">
      <SectionHead title="이어서 읽기" more={{ href: '/series/', label: '시리즈 모두 보기' }} />
      {series.map(({ name, note, posts }) => (
        <Link
          key={name}
          href={seriesHref(name)}
          prefetch={false}
          className="group flex items-center justify-between gap-5 border-b py-[15px]"
        >
          <span>
            <span className="block text-[19px] font-semibold leading-[1.4] decoration-2 underline-offset-[5px] group-hover:underline">
              {name}
            </span>
            <span className="block text-[15px] text-muted-foreground">{note}</span>
          </span>
          <span className="shrink-0 font-semibold">{posts.length}편</span>
        </Link>
      ))}
    </section>
  );
}
