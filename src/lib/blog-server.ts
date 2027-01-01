// Server-only blog utilities - now reading from static JSON
import fs from 'fs'
import path from 'path'

import { BlogPost } from '@/types/blog';

// Read posts from generated JSON file
export async function getAllBlogPostsServer(): Promise<BlogPost[]> {
  const postsPath = path.join(process.cwd(), 'public/data/posts.json')
  const postsData = fs.readFileSync(postsPath, 'utf-8')
  const posts: BlogPost[] = JSON.parse(postsData)

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

// Server-only function for getting categories
export async function getAllCategoriesServer(): Promise<Array<{ category: string; count: number }>> {
  const categoriesPath = path.join(process.cwd(), 'public/data/categories.json')
  const categoriesData = fs.readFileSync(categoriesPath, 'utf-8')
  const categories: Array<{ category: string; count: number }> = JSON.parse(categoriesData)

  return categories
}

// Server-only function for getting single post
export async function getBlogPostBySlugServer(slug: string): Promise<BlogPost | null> {
  const posts = await getAllBlogPostsServer()
  return posts.find(post => post.slug === slug) || null
}
