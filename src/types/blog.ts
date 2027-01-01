import type { BlogHtmlHeading } from '@/lib/blog-html';

// Blog post interface
export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  /** 고친 날. 올린 날과 같으면 필드 자체를 생략한다 */
  updated?: string;
  formattedDate: string;
  author: string;
  categories: string[];
  tags: string[];
  /** 목록에서 글 앞에 크게 보이는 숫자. "9.9%", "1,500만 원" */
  figure?: string;
  /** 그 숫자가 무엇인지 말하는 한 줄 */
  figureNote?: string;
  featuredImage?: string;
  readingTime: number;
  series?: string;
  /** 같은 날 올린 시리즈 글 가운데 몇째인가. 적지 않은 글은 뒤에 온다 */
  seriesOrder?: number;
  /** 본문의 모든 quiz 블록을 합친 유효 문항 수. 0 이면 필드 자체를 생략한다 */
  quizCount?: number;
  /**
   * 본문 없이 frontmatter 만 채운 타임라인 사건 글.
   * 홈 목록·RSS·사이트맵에서 제외하고 /timeline 에서만 노출한다.
   */
  stub?: boolean;
  /** 본문에 끼워 넣는 blog.html. 마커와 파일이 다 있을 때만 생긴다 */
  blogHtml?: {
    /** 배포 주소 */
    src: string;
    headings: BlogHtmlHeading[];
    /** 검색·글자 수 계산용 평문 */
    text: string;
  };
}

// Category interface
export interface Category {
  category: string;
  count: number;
}

/** 이어서 읽는 글 묶음 (src/lib/series.ts) */
export interface Series {
  name: string;
  /** 한 줄 소개 */
  note?: string;
  /** 먼저 쓴 글부터 */
  posts: BlogPost[];
}

// Search and filter interfaces
export interface BlogFilters {
  category?: string;
  search?: string;
  tags?: string[];
  series?: string;
}

export interface BlogSearchParams {
  category?: string;
  search?: string;
  page?: number;
  limit?: number;
}

// Blog post metadata for SEO
export interface BlogPostMeta {
  title: string;
  description: string;
  keywords: string[];
  ogImage?: string;
  twitterImage?: string;
  publishedTime: string;
  modifiedTime?: string;
  author: string;
  category: string;
}

// Blog post statistics
export interface BlogPostStats {
  views: number;
  likes: number;
  shares: number;
  readingTime: number;
  wordCount: number;
}

// Blog post content structure
export interface BlogPostContent {
  frontmatter: {
    title: string;
    date: string;
    author: string;
    categories: string[];
    tags: string[];
    featuredImage?: string;
    series?: string;
    seriesOrder?: number;
    excerpt?: string;
  };
  content: string;
  slug: string;
} 