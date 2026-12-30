import type { Metadata } from 'next';
import { Suspense } from 'react';
import { SearchResults } from '@/components/search/search-results';

export const metadata: Metadata = {
  title: '검색',
  description: '제목과 본문, 태그에서 글을 찾습니다.',
  robots: { index: false, follow: true },
};

export default function SearchPage() {
  return (
    <div className="mx-auto w-full max-w-page px-gutter pt-11">
      <h1 className="text-[clamp(40px,6.2vw,72px)] font-bold leading-[1.12] tracking-[-0.04em]">검색</h1>
      {/* 찾는 말은 주소에 있어 정적 HTML 은 알 수 없다 */}
      <Suspense>
        <SearchResults />
      </Suspense>
    </div>
  );
}
