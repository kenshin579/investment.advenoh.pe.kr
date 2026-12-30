/**
 * 글 찾기. 서버 없이 브라우저가 posts.json 을 받아 이 함수로 고른다 (src/components/search/).
 */
import type { BlogPost } from '@/types/blog';

type SearchablePost = Pick<
  BlogPost,
  'title' | 'excerpt' | 'content' | 'tags' | 'series' | 'figureNote' | 'blogHtml'
>;

/** 빈칸을 빼고 견주는 가장 짧은 낱말. 두 글자까지 빼면 "금리"가 "지금 리스크"에도 걸린다 */
const MIN_LOOSE_LENGTH = 3;

/** 본문의 링크와 그림 주소. 읽는 사람에게 보이지 않는 글자라 찾지 않는다 */
const LINK_ADDRESS = /https?:\/\/\S+|(?<=\]\()[^)\s]+/g;

function hasAllWords(text: string, words: string[]): boolean {
  const lower = text.toLowerCase();
  const packed = lower.replace(/\s+/g, '');
  return words.every(
    (word) => lower.includes(word) || (word.length >= MIN_LOOSE_LENGTH && packed.includes(word)),
  );
}

/**
 * 띄어 쓴 낱말이 모두 들어 있는 글을 고른다.
 * 제목에 다 들어 있는 글이 먼저 오고, 그 안에서는 받은 순서를 지킨다.
 */
export function searchPosts<T extends SearchablePost>(posts: T[], query: string): T[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];

  const inTitle: T[] = [];
  const inBody: T[] = [];
  for (const post of posts) {
    if (hasAllWords(post.title, words)) {
      inTitle.push(post);
      continue;
    }
    const { title, series, tags, excerpt, figureNote, content, blogHtml } = post;
    const body = [title, series, ...tags, excerpt, figureNote, content, blogHtml?.text]
      .filter(Boolean)
      .join('\n')
      .replace(LINK_ADDRESS, '');
    if (hasAllWords(body, words)) inBody.push(post);
  }
  return [...inTitle, ...inBody];
}
