import type { Metadata } from 'next';
import Link from 'next/link';
import { PostArchive } from '@/components/posts/post-archive';
import { getAllBlogPosts } from '@/lib/blog';
import { hasCategory } from '@/lib/post-view';

export const metadata: Metadata = {
  title: '모든 글',
  description: '주식, ETF, 주간 정리와 그 밖의 투자 글을 새 글부터 모았습니다.',
};

export default async function PostsPage() {
  const allPosts = (await getAllBlogPosts()).filter((post) => !post.stub);
  // 투자 역사 글은 날짜가 모두 같아 목록을 덮는다. /timeline/ 이 따로 보여 준다
  const posts = allPosts.filter((post) => !hasCategory(post, 'History'));

  return (
    <PostArchive title="모든 글" posts={posts}>
      . 투자 역사 {allPosts.length - posts.length}편은{' '}
      <Link href="/timeline/" className="py-2.5 text-foreground underline underline-offset-[5px] hover:decoration-2">
        타임라인
      </Link>
      에 따로 모았다.
    </PostArchive>
  );
}
