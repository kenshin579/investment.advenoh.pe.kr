import { describe, expect, it } from 'vitest';
import type { Element, RootContent } from 'hast';
import { AD_TAG, withMiddleAd } from './ad-position';
import { parsePost, type PostDocument } from './post-document';

const parse = (markdown: string) => withMiddleAd(parsePost(markdown, '/contents/stock/a/'));
const tags = (nodes: RootContent[]) => nodes.map((node) => (node as Element).tagName ?? node.type);
/** 구역마다의 태그. 첫 줄은 머리말 */
const shape = ({ intro, sections }: PostDocument) => [intro, ...sections.map(({ body }) => body)].map(tags);
const text = (length: number) => '가'.repeat(length);

describe('글 중간의 광고 자리', () => {
  it('길이의 절반에 가장 가까운 구역 제목 앞에 둔다', () => {
    const document = parse(`# 하나\n\n${text(100)}\n\n# 둘\n\n${text(100)}\n\n# 셋\n\n${text(100)}\n\n# 넷\n\n${text(100)}`);
    expect(shape(document)).toEqual([[], ['p'], ['p', AD_TAG], ['p'], ['p']]);
  });

  it('구역 안의 작은 제목이 더 가까우면 그 앞에 둔다', () => {
    const document = parse(`# 하나\n\n${text(50)}\n\n# 둘\n\n${text(100)}\n\n## 2.1\n\n${text(100)}\n\n# 셋\n\n${text(50)}`);
    expect(shape(document)[2]).toEqual(['p', AD_TAG, 'h3', 'p']);
  });

  it('구역 제목 바로 밑의 작은 제목 앞에는 두지 않는다', () => {
    const document = parse(`# 하나\n\n${text(100)}\n\n# 아주 긴 둘째 제목\n\n## 2.1\n\n${text(100)}`);
    expect(shape(document)).toEqual([[], ['p', AD_TAG], ['h3', 'p']]);
  });

  it('제목이 없는 글은 글이 끝난 자리에 둔다', () => {
    expect(shape(parse(`${text(100)}\n\n${text(100)}`))).toEqual([['p', 'p', AD_TAG]]);
  });

  it('중간에 제목이 없으면 글이 끝난 자리에 두되, 링크만 모은 참고보다는 앞이다', () => {
    const document = parse(`${text(10)}\n\n# 하나\n\n${text(300)}\n\n# 참고\n\n- [가](https://a.b)`);
    expect(shape(document)).toEqual([['p'], ['p', AD_TAG], ['ul']]);
  });

  it('퀴즈 원문은 길이로 치지 않는다', () => {
    const document = parse(
      `# 하나\n\n${text(100)}\n\n# 둘\n\n${text(100)}\n\n# 퀴즈\n\n\`\`\`quiz\n${text(900)}\n\`\`\``,
    );
    expect(shape(document)).toEqual([[], ['p', AD_TAG], ['p'], ['pre']]);
  });

  it('blog.html 을 끼운 글은 건드리지 않는다', () => {
    const document = parse(`${text(100)}\n\n<!-- blog html -->\n\n# 참고\n\n${text(100)}`);
    expect(shape(document).flat()).not.toContain(AD_TAG);
  });
});
