import { describe, expect, it } from 'vitest';
import { searchPosts } from './post-search';

function post(title: string, content = '', more: { tags?: string[]; series?: string } = {}) {
  return { title, content, excerpt: '', tags: more.tags ?? [], series: more.series };
}

const titles = (posts: { title: string }[]) => posts.map(({ title }) => title);

describe('searchPosts', () => {
  it('제목에 있는 글을 본문에 있는 글보다 먼저 보여 준다', () => {
    const posts = [post('배당주 고르기', '금리가 오르면'), post('금리와 주가'), post('ETF 세금')];
    expect(titles(searchPosts(posts, '금리'))).toEqual(['금리와 주가', '배당주 고르기']);
  });

  it('낱말을 여러 개 적으면 모두 들어 있는 글만 찾는다', () => {
    const posts = [post('ETF 세금 총정리'), post('ETF 고르는 법'), post('연말정산', '세금을 돌려받는다')];
    expect(titles(searchPosts(posts, 'etf 세금'))).toEqual(['ETF 세금 총정리']);
  });

  it('띄어쓰기가 달라도 찾는다', () => {
    const posts = [post('금리 인하가 온다'), post('연금저축 절세')];
    expect(titles(searchPosts(posts, '금리인하'))).toEqual(['금리 인하가 온다']);
    expect(titles(searchPosts(posts, '연금 저축'))).toEqual(['연금저축 절세']);
  });

  it('두 글자 낱말은 띄어쓰기를 넘어 이어 붙이지 않는다', () => {
    expect(searchPosts([post('리밸런싱', '지금 리스크를 줄인다')], '금리')).toEqual([]);
  });

  it('태그와 시리즈 이름, 끼워 넣은 HTML 본문에서도 찾는다', () => {
    const posts = [
      post('첫 글', '', { tags: ['워렌버핏'] }),
      post('둘째 글', '', { series: '주식 대가들의 포트폴리오' }),
      { ...post('셋째 글'), blogHtml: { src: '', headings: [], text: '환율 표' } },
    ];
    expect(titles(searchPosts(posts, '워렌버핏'))).toEqual(['첫 글']);
    expect(titles(searchPosts(posts, '대가들'))).toEqual(['둘째 글']);
    expect(titles(searchPosts(posts, '환율'))).toEqual(['셋째 글']);
  });

  it('링크와 그림 주소에서는 찾지 않는다', () => {
    const posts = [post('첫 글', '[공시](https://dart.fss.or.kr/zzzz) 와 ![표](./zzzz.png) 를 본다')];
    expect(searchPosts(posts, 'zzzz')).toEqual([]);
    expect(titles(searchPosts(posts, '공시'))).toEqual(['첫 글']);
  });

  it('찾는 말이 비어 있으면 아무것도 돌려주지 않는다', () => {
    expect(searchPosts([post('글')], '  ')).toEqual([]);
  });
});
