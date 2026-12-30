import type { Metadata } from 'next';
import { PostArchive } from '@/components/posts/post-archive';
import { getAllBlogPosts } from '@/lib/blog';
import { CATEGORIES, findCategory } from '@/lib/categories';
import { hasCategory } from '@/lib/post-view';

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export const dynamicParams = false;

/** 자기 목록이 있는 분류만 만든다. 투자 역사는 /timeline/ 이 목록이다 */
export function generateStaticParams() {
  return CATEGORIES.map(({ key, href }) => ({ category: key.toLowerCase(), href }))
    .filter(({ category, href }) => href === `/${category}/`)
    .map(({ category }) => ({ category }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const label = findCategory((await params).category)?.label;
  return { title: `${label} 글`, description: `투자 인사이트의 ${label} 글을 새 글부터 모았습니다.` };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const posts = (await getAllBlogPosts()).filter((post) => !post.stub && hasCategory(post, category));
  return <PostArchive title={findCategory(category)?.label ?? category} posts={posts} />;
}
