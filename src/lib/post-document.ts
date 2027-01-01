/**
 * 글 본문(마크다운)을 글 화면이 그리는 모양으로 나눈다. 빌드할 때 서버 컴포넌트가 부른다.
 *
 * 글마다 구역 제목을 # 으로 쓰기도 하고 ## 로 쓰기도 한다. 가장 위의 제목을 구역 제목(h2)으로 보고
 * 그 아래 제목도 같은 만큼 옮긴다. h1 은 글 제목 하나뿐이다.
 */
import type { Element, ElementContent, Nodes, Root, RootContent } from 'hast';
import rehypeRaw from 'rehype-raw';
import { remark } from 'remark';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import { SKIP, visit } from 'unist-util-visit';
import { hasBlogHtmlMarker, type BlogHtmlHeading } from './blog-html';

/** blog.html 이 들어갈 자리에 두는 요소 이름. 그리는 쪽이 iframe 으로 바꾼다 */
export const BLOG_HTML_TAG = 'blog-html';

/** 글의 첫 퀴즈에 다는 id. 글 머리의 "퀴즈 10문항" 이 이 자리로 링크한다 */
export const QUIZ_ID = 'quiz';

export interface PostSection {
  id: string;
  /** 차례에 쓰는 제목 글자 */
  title: string;
  /** 제목 안의 링크나 코드까지 그릴 때 */
  heading: ElementContent[];
  body: RootContent[];
  /** 링크만 늘어놓은 구역. "참고" 가 대개 그렇다 */
  linksOnly: boolean;
}

export interface PostDocument {
  /** 첫 구역 제목보다 앞에 있는 글 */
  intro: RootContent[];
  sections: PostSection[];
}

export interface TocItem {
  id: string;
  title: string;
}

const processor = remark()
  // 물결표 하나는 "3~5%" 처럼 범위를 적을 때 쓴다. 취소선은 두 개(~~)만 본다
  .use(remarkGfm, { singleTilde: false })
  .use(remarkRehype, { allowDangerousHtml: true })
  .use(rehypeRaw);

function isElement(node: Nodes | undefined, ...names: string[]): node is Element {
  return node?.type === 'element' && names.includes(node.tagName);
}

function isBlank(node: Nodes): boolean {
  return node.type === 'text' && node.value.trim() === '';
}

function headingLevel(node: Nodes): number | undefined {
  const match = node.type === 'element' ? node.tagName.match(/^h([1-6])$/) : null;
  return match ? Number(match[1]) : undefined;
}

export function textOf(node: Nodes): string {
  if (node.type === 'text') return node.value;
  return 'children' in node ? node.children.map(textOf).join('') : '';
}

/**
 * 줄 하나를 차지한 <br> 을 빈 줄로 바꾼다. 문단 사이를 띄우려고 넣은 것인데,
 * 그대로 두면 마크다운이 바로 아랫줄까지 HTML 로 보아 문단이 되지 못한다. 코드 블록은 건드리지 않는다.
 */
function dropSpacerBreaks(markdown: string): string {
  return markdown.replace(
    /^(```|~~~)[\s\S]*?^\1|^[ \t]*(?:<br\s*\/?>[ \t]*)+$/gm,
    (match, fence) => (fence ? match : ''),
  );
}

/** 그림이거나 링크를 건 그림인가 */
function isPicture(node: Nodes): boolean {
  if (node.type !== 'element') return false;
  return node.tagName === 'img' || (node.tagName === 'a' && node.children.every((child) => isElement(child, 'img')));
}

/** 한 줄을 통째로 굵게 쓴 인용문인가 */
function isBoldQuote(node: Nodes): node is Element {
  if (!isElement(node, 'blockquote')) return false;
  const [paragraph, ...others] = node.children.filter((child) => !isBlank(child));
  if (others.length > 0 || !isElement(paragraph, 'p')) return false;
  const parts = paragraph.children.filter((child) => !isBlank(child));
  return parts.length === 1 && isElement(parts[0], 'strong');
}

/** 항목마다 링크 하나뿐인 목록인가 */
function isLinkList(node: RootContent): boolean {
  if (!isElement(node, 'ul', 'ol')) return false;
  return node.children
    .filter((child) => isElement(child, 'li'))
    .every((item) => {
      const links: Element[] = [];
      visit(item, 'element', (child) => {
        if (child.tagName === 'a') links.push(child);
      });
      return links.length === 1 && textOf(links[0]).trim() === textOf(item).trim();
    });
}

export function parsePost(markdown: string, imageBase: string): PostDocument {
  const tree = processor.runSync(processor.parse(dropSpacerBreaks(markdown))) as Root;

  const levels = tree.children.map(headingLevel).filter((level) => level !== undefined);
  const shift = 2 - Math.min(...levels);

  const ids = new Set<string>();
  const uniqueId = (text: string) => {
    const base =
      text
        .toLowerCase()
        .replace(/[^\w\s가-힣ㄱ-ㅎ]/g, '')
        .replace(/\s+/g, '-') || 'section';
    let id = base;
    for (let count = 2; ids.has(id); count++) id = `${base}-${count}`;
    ids.add(id);
    return id;
  };
  let hasQuiz = false;

  visit(tree, 'element', (node, index, parent) => {
    // 그림만 든 문단은 껍데기를 벗긴다. 글줄의 폭과 여백은 그림에 맞지 않는다
    if (parent && index !== undefined && node.tagName === 'p') {
      const pictures = node.children.filter((child) => !isBlank(child));
      if (pictures.length > 0 && pictures.every(isPicture)) {
        parent.children.splice(index, 1, ...pictures);
        return [SKIP, index];
      }
    }

    const level = headingLevel(node);
    if (level !== undefined) {
      // 인용문이나 목록 안의 제목은 구역 제목이 될 수 없다
      node.tagName = `h${Math.min(Math.max(level + shift, parent === tree ? 2 : 3), 6)}`;
      node.properties.id = uniqueId(textOf(node).trim());
    }

    const { src, className } = node.properties;
    if (node.tagName === 'img' && typeof src === 'string' && !/^(\/|https?:)/.test(src)) {
      node.properties.src = `${imageBase}${src}`;
    }
    if (!hasQuiz && Array.isArray(className) && className.includes('language-quiz')) {
      node.properties.id = QUIZ_ID;
      hasQuiz = true;
    }
    return undefined;
  });

  const intro: RootContent[] = [];
  const sections: PostSection[] = [];
  for (const node of tree.children) {
    const body = sections.at(-1)?.body ?? intro;
    if (isElement(node, 'h2')) {
      const { id } = node.properties;
      sections.push({ id: String(id), title: textOf(node).trim(), heading: node.children, body: [], linksOnly: false });
    } else if (node.type === 'comment') {
      if (hasBlogHtmlMarker(`<!--${node.value}-->`)) {
        body.push({ type: 'element', tagName: BLOG_HTML_TAG, properties: {}, children: [] });
      }
    } else if (!isBlank(node)) {
      body.push(node);
    }
  }

  for (const body of [intro, ...sections.map((section) => section.body)]) {
    // 구역마다 줄이 있으므로 구역 끝의 가로줄은 겹친다
    while (isElement(body.at(-1), 'hr')) body.pop();
  }
  // 머리말에 두면 글의 결론이라 크게 보인다. 구역 안의 것은 작은 제목이나 공식이다
  for (const node of intro.filter(isBoldQuote)) node.properties.className = ['article-statement'];
  for (const section of sections) {
    section.linksOnly = section.body.length > 0 && section.body.every(isLinkList);
  }
  return { intro, sections };
}

/** 본문 폭에 한 줄로 들어가는 문단 하나뿐인가 */
export function isOneLine(nodes: RootContent[]): boolean {
  return nodes.length === 1 && isElement(nodes[0], 'p') && textOf(nodes[0]).length <= 55;
}

/** 차례. blog.html 을 끼운 자리에는 그 안의 큰 제목을 넣는다 */
export function tocOf({ intro, sections }: PostDocument, embedded: BlogHtmlHeading[] = []): TocItem[] {
  const inside = (body: RootContent[]) =>
    body.some((node) => isElement(node, BLOG_HTML_TAG))
      ? embedded.filter(({ level }) => level === 2).map(({ id, text }) => ({ id, title: text }))
      : [];
  return [...inside(intro), ...sections.flatMap(({ id, title, body }) => [{ id, title }, ...inside(body)])];
}
