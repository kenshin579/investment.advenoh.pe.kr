/**
 * 글 중간의 광고 자리를 정한다. 빌드할 때 서버 컴포넌트가 부른다.
 * 브라우저가 받는 코드는 ads.ts 만 부른다. 여기까지 부르면 마크다운 파서가 함께 내려간다.
 */
import type { Element, Nodes, RootContent } from 'hast';
import { MIDDLE } from './ads';
import { BLOG_HTML_TAG, textOf, type PostDocument } from './post-document';

/** 광고가 들어갈 자리에 두는 요소 이름. 그리는 쪽이 광고 칸으로 바꾼다 */
export const AD_TAG = 'ad-slot';

function isHeading(node: Nodes): boolean {
  return node.type === 'element' && /^h[1-6]$/.test(node.tagName);
}

/** 읽는 글의 길이. 퀴즈와 다이어그램의 원문은 읽는 글이 아니다 */
function lengthOf(node: Nodes): number {
  if (node.type === 'element' && node.tagName === 'pre') {
    const [code] = node.children;
    const className = code?.type === 'element' ? code.properties.className : undefined;
    if (Array.isArray(className) && className.some((name) => name === 'language-quiz' || name === 'language-mermaid')) return 0;
  }
  return textOf(node).trim().length;
}

const adNode = (): Element => ({ type: 'element', tagName: AD_TAG, properties: {}, children: [] });

/**
 * 글 길이의 절반에 가장 가까운 제목 바로 앞에 광고 자리를 하나 넣는다.
 * 중간에 제목이 없는 짧은 글은 글이 끝난 자리에 넣는다. 링크만 모은 마지막 구역("참고")은 글로 치지 않는다.
 *
 * blog.html 을 끼운 글은 그 안의 길이를 여기서 알 수 없어 그대로 돌려준다. 자리는 BlogHtmlEmbed 가 정한다.
 */
export function withMiddleAd(document: PostDocument): PostDocument {
  const { intro, sections } = document;
  const hasEmbed = [intro, ...sections.map(({ body }) => body)].some((body) =>
    body.some((node) => node.type === 'element' && node.tagName === BLOG_HTML_TAG),
  );
  if (hasEmbed) return document;

  // 글 조각마다 [어느 묶음의 몇 번째 앞인가, 거기까지의 길이]를 센다. 묶음 0 은 머리말, n 은 n 번째 구역이다
  const bodies: RootContent[][] = [intro, ...sections.map(({ body }) => body)];
  const spots: { body: number; index: number; at: number }[] = [];
  let length = 0;
  let end = { body: 0, index: intro.length };
  bodies.forEach((body, number) => {
    const section = sections[number - 1];
    if (section?.linksOnly) return;
    if (section) {
      // 구역 제목 앞 = 앞 구역 본문의 끝
      spots.push({ ...end, at: length });
      length += section.title.length;
    }
    body.forEach((node, index) => {
      // 제목 바로 밑의 작은 제목은 쉬는 자리가 아니다. 앞 제목이 그 자리를 대신한다
      if (isHeading(node) && index > 0 && !isHeading(body[index - 1])) spots.push({ body: number, index, at: length });
      length += lengthOf(node);
    });
    end = { body: number, index: body.length };
  });

  const middle = spots
    .filter(({ index, at }) => index > 0 && at >= length * MIDDLE.from && at <= length * MIDDLE.to)
    .sort((a, b) => Math.abs(a.at - length / 2) - Math.abs(b.at - length / 2))[0];
  const spot = middle ?? end;

  const insert = (body: RootContent[], number: number) =>
    number === spot.body ? [...body.slice(0, spot.index), adNode(), ...body.slice(spot.index)] : body;
  return {
    intro: insert(intro, 0),
    sections: sections.map((section, number) => ({ ...section, body: insert(section.body, number + 1) })),
  };
}
