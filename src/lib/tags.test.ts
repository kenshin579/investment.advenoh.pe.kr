import { describe, expect, it } from 'vitest';
import { countTags, hasTag } from './tags';

const posts = (...lists: string[][]) => lists.map((tags) => ({ tags }));

describe('countTags', () => {
  it('많이 쓴 태그부터, 같으면 가나다순으로 센다', () => {
    expect(countTags(posts(['환율', 'ETF'], ['ETF', '금리'], ['ETF', '환율'], ['금리']))).toEqual([
      { tag: 'ETF', count: 3 },
      { tag: '금리', count: 2 },
      { tag: '환율', count: 2 },
    ]);
  });

  it('띄어쓰기와 대소문자만 다르면 하나로 세고, 많이 쓴 표기로 적는다', () => {
    expect(countTags(posts(['배당ETF', 'qe'], ['배당 ETF', 'QE'], ['배당 ETF', 'QE']))).toEqual([
      { tag: '배당 ETF', count: 3 },
      { tag: 'QE', count: 3 },
    ]);
  });

  it('한 글에 표기만 다른 태그가 둘 있어도 한 편으로 센다', () => {
    expect(countTags(posts(['워렌버핏', '워렌 버핏']))).toEqual([{ tag: '워렌버핏', count: 1 }]);
  });
});

describe('hasTag', () => {
  it('태그가 통째로 같아야 한다. 띄어쓰기와 대소문자는 보지 않는다', () => {
    expect(hasTag({ tags: ['워렌 버핏'] }, '워렌버핏')).toBe(true);
    expect(hasTag({ tags: ['ETF 세금'] }, 'etf')).toBe(false);
  });
});
