import { describe, expect, it } from 'vitest';
import type { BlogPost } from '@/types/blog';
import { compareInSeries, groupSeries } from './series';

function post(slug: string, date: string, series?: string, seriesOrder?: number): BlogPost {
  return {
    slug,
    title: slug,
    excerpt: '',
    content: '',
    date,
    formattedDate: '',
    author: '',
    categories: ['Stock'],
    tags: [],
    readingTime: 1,
    series,
    seriesOrder,
  };
}

describe('compareInSeries', () => {
  it('먼저 쓴 글부터 늘어놓고, 같은 날이면 순서를 적은 글이 앞에 온다', () => {
    const posts = [
      post('b', '2025-02-01'),
      post('c', '2025-02-01', undefined, 1),
      post('a', '2025-02-01'),
      post('z', '2025-01-01'),
    ];
    expect(posts.sort(compareInSeries).map(({ slug }) => slug)).toEqual(['z', 'c', 'a', 'b']);
  });
});

describe('groupSeries', () => {
  const names = (list: { name: string }[]) => list.map(({ name }) => name);

  it('권하는 시리즈는 정한 순서로, 나머지는 새 글이 있는 것부터 나온다', () => {
    const { picks, rest } = groupSeries([
      post('1', '2026-01-01', 'ETF 투자 기초가이드'),
      post('2', '2024-01-01', '연금저축 절세 전략'),
      post('3', '2024-01-01', '옛 시리즈'),
      post('4', '2025-01-01', '새 시리즈'),
      post('5', '2023-01-01', '새 시리즈'),
      post('6', '2026-02-01'),
    ]);
    expect(names(picks)).toEqual(['연금저축 절세 전략', 'ETF 투자 기초가이드']);
    expect(names(rest)).toEqual(['새 시리즈', '옛 시리즈']);
    expect(rest[0].posts.map(({ slug }) => slug)).toEqual(['5', '4']);
  });
});
