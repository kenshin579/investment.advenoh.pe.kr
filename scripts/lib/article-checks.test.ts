import { describe, expect, it } from 'vitest';
import { parsePost } from '../../src/lib/post-document';
import { checkArticle } from './article-checks';

const check = (markdown: string, images: string[] = []) =>
  checkArticle(parsePost(markdown, '/contents/etc/post/'), (src) => images.includes(src));

describe('checkArticle', () => {
  it.each([
    ['강조가 문장부호로 끝나고 조사가 붙음', '금리를 **1.75%**까지 내렸다'],
    ['짝이 안 맞는 별표', '**매수 시점'],
    ['제목 안', '## **5%**로 내린 뒤'],
    ['구분 줄이 없는 표', '| 가 | 나 |\n| 다 | 라 |'],
    ['이스케이프한 링크', '\\[원문\\](https://example.com)'],
  ])('화면에 남는 기호를 잡는다: %s', (_, markdown) => {
    expect(check(markdown).map(({ rule }) => rule)).toEqual(['마크다운 기호가 화면에 보임']);
  });

  it.each([
    ['조사까지 강조', '금리를 **1.75%까지** 내렸다'],
    ['물결표로 적은 범위 둘', '1~3월, 그리고 9~12월'],
    ['코드 안의 기호', '`**굵게**`\n\n```\n# 주석\n| 표 |\n```'],
    ['글 속의 우물 정자와 세로줄', '순위 #1 과 A | B'],
  ])('멀쩡한 글은 지나간다: %s', (_, markdown) => {
    expect(check(markdown)).toEqual([]);
  });

  it('없는 그림만 잡는다. 바깥 주소는 보지 않는다', () => {
    const markdown = '![](a.png)\n\n![](b.png)\n\n![](https://example.com/c.png)';
    expect(check(markdown, ['/contents/etc/post/a.png'])).toEqual([
      { rule: '그림 파일이 없음', detail: '/contents/etc/post/b.png' },
    ]);
  });
});
