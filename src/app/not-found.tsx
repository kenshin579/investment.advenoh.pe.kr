import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHead } from '@/components/page-head';
import { SearchForm } from '@/components/search/search-form';

export const metadata: Metadata = {
  title: '없는 주소',
  description: '요청하신 페이지를 찾을 수 없습니다.',
};

const LINK = '-my-2.5 inline-block py-2.5 font-semibold underline underline-offset-[5px] hover:decoration-2';

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-page px-gutter pt-11">
      <PageHead title="없는 주소다">주소가 바뀌었거나 글이 지워졌다. 찾던 글은 제목이나 본문의 낱말로 찾을 수 있다.</PageHead>
      <SearchForm />
      <p className="mt-8 flex gap-x-6">
        <Link href="/" className={LINK}>
          홈으로
        </Link>
        <Link href="/posts/" className={LINK}>
          모든 글 보기
        </Link>
      </p>
    </div>
  );
}
