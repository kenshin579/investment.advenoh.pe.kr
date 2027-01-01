/** 태그 세기와 견주기. 빌드할 때 검색 화면의 태그 표를 만들고, 브라우저에서 그 태그가 붙은 글을 고른다 */
import type { BlogPost } from '@/types/blog';

type Tagged = Pick<BlogPost, 'tags'>;

export interface TagCount {
  tag: string;
  /** 이 태그가 붙은 글 수 */
  count: number;
}

/** 띄어쓰기와 대소문자만 다른 태그는 같은 것이다. "배당 ETF" 와 "배당ETF" */
const keyOf = (tag: string) => tag.replace(/\s+/g, '').toLowerCase();

export function hasTag(post: Tagged, tag: string): boolean {
  return post.tags.some((item) => keyOf(item) === keyOf(tag));
}

/** 많이 쓴 태그부터, 같으면 가나다순. 표기가 여럿이면 가장 많이 쓴 것으로 적는다 */
export function countTags(posts: Tagged[]): TagCount[] {
  const spellings = new Map<string, Map<string, number>>();
  for (const { tags } of posts) {
    for (const [key, [tag]] of Map.groupBy(tags, keyOf)) {
      const counts = spellings.get(key) ?? new Map<string, number>();
      spellings.set(key, counts.set(tag, (counts.get(tag) ?? 0) + 1));
    }
  }
  return [...spellings.values()]
    .map((counts) => ({
      tag: [...counts].reduce((best, item) => (item[1] > best[1] ? item : best))[0],
      count: [...counts.values()].reduce((sum, count) => sum + count, 0),
    }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag, 'ko'));
}
