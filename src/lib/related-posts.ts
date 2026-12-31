/** 글 화면에서 시리즈의 몇째 글인지 적고, 끝의 "이어서 읽기" 에 넣을 글을 고른다 */
import type { BlogPost } from '@/types/blog';
import { hasCategory } from './post-view';

export interface RelatedPost {
  post: BlogPost;
  /** 지금 글과의 사이. "같은 시리즈의 셋째 글", "다음 사건" */
  relation?: string;
}

const COUNT = 3;

const ORDINALS = ['첫', '둘째', '셋째', '넷째', '다섯째', '여섯째', '일곱째', '여덟째', '아홉째', '열째'];

/** 0 부터 센 순서를 "첫 글", "11번째 글" 로 적는다 */
export function ordinalPost(index: number): string {
  return `${ORDINALS[index] ?? `${index + 1}번째`} 글`;
}

/** 같은 시리즈의 글을 먼저 나온 것부터. 혼자인 시리즈는 이어 읽을 것이 없으므로 빈 배열이다 */
export function seriesPosts(post: BlogPost, posts: BlogPost[]): BlogPost[] {
  if (!post.series) return [];
  const same = posts
    .filter((item) => item.series === post.series)
    .sort((a, b) => a.date.localeCompare(b.date) || a.slug.localeCompare(b.slug));
  return same.length > 1 ? same : [];
}

/** 다음 글, 앞 글 순서로 */
function neighbors(post: BlogPost, ordered: BlogPost[], relationOf: (index: number, isNext: boolean) => string): RelatedPost[] {
  const at = ordered.findIndex((item) => item.slug === post.slug);
  if (at === -1) return [];
  return [at + 1, at - 1]
    .filter((index) => index in ordered)
    .map((index) => ({ post: ordered[index], relation: relationOf(index, index > at) }));
}

/**
 * 시리즈의 앞뒤 글이 먼저 오고, 투자 역사는 앞뒤 사건이 먼저 온다.
 * 남는 자리는 분류와 태그가 많이 겹치는 글로, 비슷하면 새 글로 채운다.
 */
export function relatedPosts(post: BlogPost, posts: BlogPost[]): RelatedPost[] {
  const readable = posts.filter((item) => !item.stub);
  const picked = neighbors(
    post,
    seriesPosts(post, readable),
    (index) => `같은 시리즈의 ${ordinalPost(index)}`,
  );

  if (hasCategory(post, 'history')) {
    // 폴더 이름이 사건이 난 해로 시작한다
    const events = readable.filter((item) => hasCategory(item, 'history')).sort((a, b) => a.slug.localeCompare(b.slug));
    picked.push(...neighbors(post, events, (_, isNext) => (isNext ? '다음 사건' : '앞 사건')));
  }

  const taken = new Set([post.slug, ...picked.map((item) => item.post.slug)]);
  const score = (item: BlogPost) =>
    item.categories.filter((category) => hasCategory(post, category)).length * 20 +
    item.tags.filter((tag) => post.tags.includes(tag)).length * 10;
  const rest = readable
    .filter((item) => !taken.has(item.slug) && score(item) > 0)
    .sort((a, b) => score(b) - score(a) || b.date.localeCompare(a.date))
    .map((item) => ({ post: item }));

  return [...picked, ...rest].slice(0, COUNT);
}
