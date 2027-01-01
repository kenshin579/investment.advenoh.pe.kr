import type { Metadata } from 'next';
import { PageHead } from '@/components/page-head';
import { SectionHead } from '@/components/section-head';
import { SeriesRow } from '@/components/series/series-row';
import { getAllBlogPosts } from '@/lib/blog';
import { groupSeries } from '@/lib/series';

export const metadata: Metadata = {
  title: '시리즈',
  description: 'ETF 기초, 연금저축 절세, 주식 대가들의 포트폴리오처럼 이어서 읽는 투자 글을 묶었습니다.',
};

export default async function SeriesListPage() {
  const { picks, rest } = groupSeries(await getAllBlogPosts());
  const all = [...picks, ...rest];
  const sections = [
    { title: '이어서 읽기', series: picks },
    { title: '그 밖의 시리즈', series: rest },
  ];

  return (
    <div className="mx-auto w-full max-w-page px-gutter pt-11">
      <PageHead title="시리즈">
        글 {all.reduce((sum, { posts }) => sum + posts.length, 0)}편을 {all.length}묶음으로 이어 읽는다. 숫자를 누르면
        그 글로 간다.
      </PageHead>
      {sections.map(
        ({ title, series }) =>
          series.length > 0 && (
            <section key={title} className="pt-14">
              <SectionHead title={title} />
              {series.map((item) => (
                <SeriesRow key={item.name} series={item} />
              ))}
            </section>
          ),
      )}
    </div>
  );
}
