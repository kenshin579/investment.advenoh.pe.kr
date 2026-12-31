/**
 * 글 본문에서 화면에 그대로 드러나는 흠을 찾는다. validateContent.ts 가 글마다 부른다.
 *
 * 원문을 정규식으로 훑지 않고 글 화면이 쓰는 파서의 결과를 본다. 별표가 남는 까닭은
 * 강조 뒤의 조사, 짝이 안 맞는 별표, 백틱처럼 여럿이라 원문만 보면 빠뜨리거나 멀쩡한 글을 잡는다.
 */
import type { Root } from 'hast';
import { SKIP, visit } from 'unist-util-visit';
import type { PostDocument } from '../../src/lib/post-document';

export interface ArticleProblem {
  rule: string;
  detail: string;
}

/** 파서가 알아보지 못해 글자로 남은 강조, 취소선, 링크와 그림, 제목, 표 */
const LEFTOVER_MARKDOWN = /\*\*|~~|\[[^\]\n]*\]\(|^\s*(?:#{1,6}\s|\|)/m;

export function checkArticle(
  { intro, sections }: PostDocument,
  hasImage: (src: string) => boolean,
): ArticleProblem[] {
  const problems: ArticleProblem[] = [];
  const root: Root = {
    type: 'root',
    children: [...intro, ...sections.flatMap(({ heading, body }) => [...heading, ...body])],
  };

  visit(root, (node) => {
    if (node.type === 'text') {
      const at = node.value.search(LEFTOVER_MARKDOWN);
      if (at >= 0) {
        const around = node.value.slice(Math.max(0, at - 20), at + 40).trim();
        problems.push({ rule: '마크다운 기호가 화면에 보임', detail: around });
      }
    }
    if (node.type !== 'element') return undefined;
    if (node.tagName === 'code') return SKIP;

    const { src } = node.properties;
    if (node.tagName === 'img' && typeof src === 'string' && src.startsWith('/') && !hasImage(src)) {
      problems.push({ rule: '그림 파일이 없음', detail: src });
    }
    return undefined;
  });
  return problems;
}
