import { describe, expect, it } from 'vitest';
import type { Element } from 'hast';
import { BLOG_HTML_TAG, isOneLine, parsePost, textOf, tocOf } from './post-document';

const parse = (markdown: string) => parsePost(markdown, '/contents/stock/a/');
const tags = (nodes: { type: string }[]) => nodes.map((node) => (node as Element).tagName ?? node.type);

describe('구역 나누기', () => {
  it('가장 위의 제목을 구역 제목으로 보고 아래 제목도 같은 만큼 옮긴다', () => {
    const document = parse('머리글\n\n# 1. 하나\n\n## 1.1 작은 제목\n\n글\n\n# 2. 둘\n\n글');
    expect(tags(document.intro)).toEqual(['p']);
    expect(document.sections.map((section) => section.title)).toEqual(['1. 하나', '2. 둘']);
    expect(tags(document.sections[0].body)).toEqual(['h3', 'p']);
  });

  it('## 로 시작하는 글도 같은 모양이 된다', () => {
    const document = parse('## 1. 하나\n\n### 1.1 작은 제목\n\n## 2. 둘');
    expect(document.sections).toHaveLength(2);
    expect(tags(document.sections[0].body)).toEqual(['h3']);
  });

  it('인용문 안의 제목은 구역을 나누지 않는다', () => {
    const document = parse('## 하나\n\n> # 인용\n\n글');
    expect(document.sections).toHaveLength(1);
    expect(tags((document.sections[0].body[0] as Element).children.filter((node) => node.type === 'element'))).toEqual(['h3']);
  });

  it('구역 끝의 가로줄은 버린다', () => {
    expect(tags(parse('# 하나\n\n글\n\n---\n\n# 둘').sections[0].body)).toEqual(['p']);
  });
});

describe('제목의 id', () => {
  it('링크와 코드는 글자만 쓰고, 같은 제목에는 번호를 붙인다', () => {
    const document = parse('# 1. `PER` 과 [PBR](https://a.b)\n\n# 참고\n\n# 참고\n\n# ㄱ');
    expect(document.sections.map((section) => section.id)).toEqual(['1-per-과-pbr', '참고', '참고-2', 'ㄱ']);
  });
});

describe('본문 다듬기', () => {
  it('줄 하나를 차지한 <br> 은 버리고 아랫줄을 문단으로 만든다', () => {
    const document = parse('# 하나\n<br>\n굵은 **글자**\n\n<br><br>\n\n- 가');
    const [paragraph, list] = document.sections[0].body as Element[];
    expect([paragraph.tagName, list.tagName]).toEqual(['p', 'ul']);
    expect(tags(paragraph.children)).toEqual(['text', 'strong']);
  });

  it('코드 블록과 표 안의 <br> 은 그대로 둔다', () => {
    const document = parse('```html\n<br>\n```\n\n| 가 |\n| --- |\n| 나<br>다 |');
    expect(textOf(document.intro[0])).toBe('<br>\n');
    expect(JSON.stringify(document.intro[1])).toContain('"tagName":"br"');
  });

  it('그림만 든 문단은 껍데기를 벗기고 주소를 채운다', () => {
    const document = parse('![가](a.png)\n\n[![나](https://a.b/c.png)](https://a.b)\n\n- ![다](/d.png)');
    expect(tags(document.intro)).toEqual(['img', 'a', 'ul']);
    expect((document.intro[0] as Element).properties.src).toBe('/contents/stock/a/a.png');
    expect(JSON.stringify(document.intro)).toContain('"src":"https://a.b/c.png"');
    expect(JSON.stringify(document.intro)).toContain('"src":"/d.png"');
  });

  it('범위를 적은 물결표는 취소선이 되지 않는다', () => {
    expect(tags((parse('3~5% 에서 6~7%').intro[0] as Element).children)).toEqual(['text']);
  });

  it('통째로 굵게 쓴 한 줄 인용문은 머리말에 있을 때만 크게 보인다', () => {
    const classesOf = (nodes: unknown[]) => (nodes as Element[]).map((node) => node.properties.className);
    const { intro, sections } = parse('> **세금 9.9%**\n\n> **세금** 9.9%\n\n# 제목\n\n> **세금 9.9%**');
    expect(classesOf(intro)).toEqual([['article-statement'], undefined]);
    expect(classesOf(sections[0].body)).toEqual([undefined]);
  });

  it('첫 퀴즈에만 id 를 단다', () => {
    const document = parse('```quiz\n- q: 1\n```\n\n```quiz\n- q: 2\n```');
    const ids = document.intro.map((node) => ((node as Element).children[0] as Element).properties.id);
    expect(ids).toEqual(['quiz', undefined]);
  });
});

describe('링크만 있는 구역', () => {
  it('항목마다 링크 하나뿐이면 링크 목록으로 본다', () => {
    const document = parse('# 참고\n\n- [가](https://a.b)\n- https://c.d\n- **[다](https://e.f)**');
    expect(document.sections[0].linksOnly).toBe(true);
  });

  it('설명이 붙어 있으면 아니다', () => {
    expect(parse('# 참고\n\n- [가](https://a.b) — 설명').sections[0].linksOnly).toBe(false);
    expect(parse('# 참고').sections[0].linksOnly).toBe(false);
  });
});

describe('한 줄짜리 머리말', () => {
  it('짧은 문단 하나만 한 줄로 본다', () => {
    expect(isOneLine(parse('용어를 정리해 둔다.').intro)).toBe(true);
    expect(isOneLine(parse('글\n\n글').intro)).toBe(false);
    expect(isOneLine(parse('가'.repeat(60)).intro)).toBe(false);
  });

  it('그림이나 blog.html 은 글자가 없어도 한 줄이 아니다', () => {
    expect(isOneLine(parse('![](a.png)').intro)).toBe(false);
    expect(isOneLine(parse('<!-- blog html -->').intro)).toBe(false);
  });
});

describe('차례', () => {
  it('blog.html 을 끼운 자리에 그 안의 큰 제목을 넣는다', () => {
    const document = parse('<!-- blog html -->\n\n# 참고\n\n글');
    expect(tags(document.intro)).toEqual([BLOG_HTML_TAG]);
    expect(
      tocOf(document, [
        { id: 'one', text: '하나', level: 2 },
        { id: 'small', text: '작은 제목', level: 3 },
      ]),
    ).toEqual([
      { id: 'one', title: '하나' },
      { id: '참고', title: '참고' },
    ]);
  });
});
