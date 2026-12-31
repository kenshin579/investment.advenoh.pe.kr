import type { ComponentProps, ReactNode } from 'react';
import { Fragment, jsx, jsxs } from 'react/jsx-runtime';
import type { Element, ElementContent, RootContent } from 'hast';
import { toJsxRuntime } from 'hast-util-to-jsx-runtime';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { ArticleImage } from '@/components/article/article-image';
import { ArticleLink } from '@/components/article/article-link';
import { MermaidDiagram } from '@/components/mermaid-diagram';
import { Quiz } from '@/components/quiz/quiz';
import { textOf } from '@/lib/post-document';
import { parseQuiz } from '@/lib/quiz-parse';

type TagProps<Tag extends 'pre' | 'table'> = ComponentProps<Tag> & { node: Element };

function elementsOf(nodes: ElementContent[]): Element[] {
  return nodes.filter((node) => node.type === 'element');
}

/** 좁은 화면에서 칸마다 한두 글자씩 꺾이지 않게 두는 최소 폭. 넘치는 만큼 옆으로 민다 */
function tableMinWidth(table: Element): number | undefined {
  const rows = elementsOf(table.children).flatMap((part) => elementsOf(part.children));
  const columns = elementsOf(rows[0]?.children ?? []).length;
  // 본문 폭(934px)보다 넓히면 넓은 화면에서도 밀어야 한다
  if (columns >= 4) return Math.min(Math.max(columns * 130, 680), 934);
  if (columns < 3) return undefined;
  const isLong = rows.some((row) => elementsOf(row.children).some((cell) => textOf(cell).length > 14));
  return isLong ? 560 : undefined;
}

function Table({ node, children }: TagProps<'table'>) {
  return (
    <div className="article-table">
      <table style={{ minWidth: tableMinWidth(node) }}>{children}</table>
    </div>
  );
}

function CodeBlock({ node }: TagProps<'pre'>) {
  const [code] = elementsOf(node.children);
  const source = textOf(code).replace(/\n$/, '');
  const { id, className } = code.properties;
  const language = Array.isArray(className)
    ? className.map(String).find((name) => name.startsWith('language-'))?.slice('language-'.length)
    : undefined;

  if (language === 'mermaid') return <MermaidDiagram chart={source} />;
  if (language === 'quiz') {
    // 빌드할 때 읽는다. yaml 파서는 브라우저로 내려가지 않는다
    const questions = parseQuiz(source);
    if (questions.length > 0) return <Quiz questions={questions} id={id ? String(id) : undefined} />;
    // 읽지 못하면 원문이 코드 블록으로 보인다
  }
  return (
    <SyntaxHighlighter
      style={tomorrow}
      language={language ?? 'text'}
      customStyle={{ margin: undefined, padding: undefined, background: undefined }}
    >
      {source}
    </SyntaxHighlighter>
  );
}

const COMPONENTS = {
  a: ArticleLink,
  img: ArticleImage,
  pre: CodeBlock,
  table: Table,
};

interface RichTextProps {
  nodes: RootContent[];
  /** 마크다운에 없는 요소를 그릴 때. blog.html 자리가 그렇다 */
  components?: Record<string, () => ReactNode>;
}

/** 본문 조각을 그린다. 글자와 표의 모양은 globals.css 의 .article-text 에 있다 */
export function RichText({ nodes, components }: RichTextProps) {
  return toJsxRuntime(
    { type: 'root', children: nodes },
    { Fragment, jsx, jsxs, passNode: true, components: { ...COMPONENTS, ...components } },
  );
}
