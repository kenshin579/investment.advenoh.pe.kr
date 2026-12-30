import { describe, expect, it } from 'vitest';
import type { BlogPost } from '@/types/blog';
import { ordinalPost, relatedPosts, seriesPosts } from './related-posts';

function post(slug: string, overrides: Partial<BlogPost> = {}): BlogPost {
  return {
    slug,
    title: slug,
    excerpt: '',
    content: '',
    date: '2025-01-01',
    formattedDate: '',
    author: '',
    categories: ['Stock'],
    tags: [],
    readingTime: 1,
    ...overrides,
  };
}

const slugs = (items: { post: BlogPost }[]) => items.map((item) => item.post.slug);

describe('ordinalPost', () => {
  it('열째까지는 우리말로, 그 뒤는 숫자로 적는다', () => {
    expect([0, 1, 9, 10].map(ordinalPost)).toEqual(['첫 글', '둘째 글', '열째 글', '11번째 글']);
  });
});

describe('seriesPosts', () => {
  it('먼저 나온 것부터 늘어놓고, 혼자인 시리즈는 비운다', () => {
    const a = post('a', { series: '가', date: '2025-03-01' });
    const b = post('b', { series: '가', date: '2025-01-01' });
    const alone = post('c', { series: '나' });
    expect(seriesPosts(a, [a, b, alone]).map((item) => item.slug)).toEqual(['b', 'a']);
    expect(seriesPosts(alone, [a, b, alone])).toEqual([]);
  });
});

describe('relatedPosts', () => {
  const series = [1, 2, 3, 4].map((day) => post(`s${day}`, { series: '가', date: `2025-01-0${day}` }));

  it('시리즈의 다음 글과 앞 글이 먼저 온다', () => {
    const related = relatedPosts(series[1], [...series, post('new', { date: '2026-01-01' })]);
    expect(related.slice(0, 2)).toEqual([
      { post: series[2], relation: '같은 시리즈의 셋째 글' },
      { post: series[0], relation: '같은 시리즈의 첫 글' },
    ]);
    expect(related).toHaveLength(3);
  });

  it('투자 역사는 사건이 난 순서로 앞뒤를 잡는다', () => {
    const events = ['1987-b', '1929-a', '2008-c'].map((slug) => post(slug, { categories: ['History'] }));
    expect(relatedPosts(events[0], events).map(({ post: { slug }, relation }) => [slug, relation])).toEqual([
      ['2008-c', '다음 사건'],
      ['1929-a', '앞 사건'],
    ]);
  });

  it('나머지는 겹치는 태그가 많은 글, 비슷하면 새 글로 채운다', () => {
    const now = post('now', { tags: ['ETF', '환율'] });
    const posts = [
      now,
      post('old', { date: '2020-01-01' }),
      post('new', { date: '2024-01-01' }),
      post('tagged', { tags: ['환율'], date: '2019-01-01' }),
      post('other', { categories: ['Etc'] }),
      post('hidden', { tags: ['ETF', '환율'], stub: true }),
    ];
    expect(slugs(relatedPosts(now, posts))).toEqual(['tagged', 'new', 'old']);
  });
});
