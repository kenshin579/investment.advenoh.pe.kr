import Link from 'next/link';
import { ArticleColumns } from '@/components/article/article-columns';

export function ArticleAuthor({ tags }: { tags: string[] }) {
  return (
    <ArticleColumns
      side={<h2 className="text-[21px] font-semibold leading-normal">Frank Oh</h2>}
      className="mt-[52px] border-t"
    >
      <p className="max-w-[720px] leading-[1.7]">
        투자 분석가로서 국내외 주식, ETF, 채권, 펀드에 대한 깊이 있는 분석과 실전 투자 경험을 바탕으로 한 인사이트를
        공유합니다. 데이터 기반의 객관적 분석을 통해 투자자들에게 도움이 되는 정보를 전달하고자 합니다.
      </p>
      {tags.length > 0 && (
        <nav aria-label="이 글의 태그" className="mt-3 flex flex-wrap gap-x-[22px] font-semibold">
          {tags.map((tag) => (
            <Link
              key={tag}
              href={`/search/?q=${encodeURIComponent(tag)}`}
              prefetch={false}
              className="py-[9px] decoration-2 underline-offset-[5px] hover:underline"
            >
              #{tag}
            </Link>
          ))}
        </nav>
      )}
    </ArticleColumns>
  );
}
