// Re-export types and functions from appropriate modules
export type { BlogPost } from '@/types/blog'

// For server components, import from blog-server
export {
  getAllBlogPostsServer as getAllBlogPosts,
  getAllCategoriesServer as getAllCategories,
  getBlogPostBySlugServer as getBlogPostBySlug,
  getPostsInSeriesServer as getPostsInSeries
} from './blog-server'

// Simple wrapper for getBlogPostBySlug
export async function getBlogPost(slug: string): Promise<import('@/types/blog').BlogPost | null> {
  const { getBlogPostBySlugServer } = await import('./blog-server')
  return getBlogPostBySlugServer(slug)
}