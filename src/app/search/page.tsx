import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PageHead } from '@/components/page-head';
import { SearchResults } from '@/components/search/search-results';
import { getAllBlogPosts } from '@/lib/blog';
import { countTags } from '@/lib/tags';

export const metadata: Metadata = {
  title: '검색',
  description: '제목과 본문, 태그에서 글을 찾습니다.',
  robots: { index: false, follow: true },
};

/** 이보다 적게 쓴 태그는 눌러도 모아 볼 글이 없다 */
const MIN_TAG_COUNT = 3;

export default async function SearchPage() {
  const tags = countTags((await getAllBlogPosts()).filter((post) => !post.stub));

  return (
    <div className="mx-auto w-full max-w-page px-gutter pt-11">
      <PageHead title="검색">제목과 본문, 태그에서 찾는다. 낱말을 여러 개 적으면 모두 들어 있는 글만 보인다.</PageHead>
      {/* 찾는 말은 주소에 있어 정적 HTML 은 알 수 없다 */}
      <Suspense>
        <SearchResults tags={tags.filter(({ count }) => count >= MIN_TAG_COUNT)} />
      </Suspense>
    </div>
  );
}
