/**
 * 글 폴더의 blog.html 을 본문에 끼워 넣는 기능의 공용 규칙. blog-v2 의 같은 기능을 옮겨 왔다.
 *
 * index.md 본문에 `<!-- blog html -->` 마커를 자기 줄에 단독으로 두면, 그 자리에 blog.html 이
 * iframe 으로 들어간다. 높이·테마·목차·링크는 src/components/blog-html-embed.tsx 가 맞춘다.
 *
 * 빌드 스크립트(tsx 단독 프로세스)도 이 파일을 쓴다. Node 전용 모듈을 넣지 않는다.
 */

export const BLOG_HTML_FILE = 'blog.html';

const BLOG_HTML_MARKER_RE = /^[ \t]*<!--\s*blog[\s_-]?html\s*-->[ \t]*$/m;

export interface BlogHtmlHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export function hasBlogHtmlMarker(markdown: string): boolean {
  return BLOG_HTML_MARKER_RE.test(markdown);
}

/** 마커 앞뒤의 마크다운. 마커가 없으면 전부 앞쪽이다. 마커는 첫 번째 것만 쓴다 */
export function splitAtBlogHtmlMarker(markdown: string): [before: string, after: string] {
  const match = BLOG_HTML_MARKER_RE.exec(markdown);
  if (!match) return [markdown, ''];
  return [
    markdown.slice(0, match.index).trim(),
    markdown.slice(match.index + match[0].length).trim(),
  ];
}

function decodeEntities(text: string): string {
  return text
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)))
    .replace(/&amp;/g, '&');
}

/** 스크립트·스타일·그림·주석을 뺀 body 마크업 */
function visibleMarkup(html: string): string {
  const body = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
  return (body ? body[1] : html)
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<svg[\s\S]*?<\/svg>/gi, '');
}

/** id 가 붙은 h2/h3 를 목차 항목으로 뽑는다. id 없는 제목은 목차에 오르지 않는다 */
export function extractBlogHtmlHeadings(html: string): BlogHtmlHeading[] {
  const headings: BlogHtmlHeading[] = [];
  for (const [, level, attrs, inner] of visibleMarkup(html).matchAll(
    /<h([23])\b([^>]*)>([\s\S]*?)<\/h\1>/gi,
  )) {
    const id = attrs.match(/\bid\s*=\s*["']([^"']+)["']/)?.[1];
    const text = decodeEntities(inner.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
    if (id && text) headings.push({ id, text, level: level === '2' ? 2 : 3 });
  }
  return headings;
}

/** 검색·읽기 시간 계산용 평문. 스크립트가 그리는 내용은 들어가지 않는다 */
export function blogHtmlToText(html: string): string {
  return decodeEntities(
    visibleMarkup(html)
      .replace(/<(br|\/(p|div|li|h[1-6]|tr|td|th|dt|dd|section|summary))\b[^>]*>/gi, ' ')
      .replace(/<[^>]+>/g, ''),
  )
    .replace(/\s+/g, ' ')
    .trim();
}

/** 끼워 넣은 blog.html 에 넘기는 블로그의 색 (src/app/globals.css). 안에서는 --blog-up 처럼 부른다 */
const SHARED_COLORS = ['background', 'foreground', 'muted', 'muted-foreground', 'border', 'up', 'down'];

/**
 * 배포할 blog.html 사본을 만든다. 원본은 건드리지 않는다.
 *
 * - 첫 페인트 전에 <html data-theme> 를 블로그 설정에 맞춘다 (theme-provider 와 같이 기본은 light)
 * - iframe 안이면 <html data-framed> 를 달고 바깥 화면의 색을 받는다. 테마가 바뀌면 다시 받는다
 * - 단독으로 열었을 때만 보이는 "글 보기" 링크와, 검색 엔진이 글 주소를 원본으로 보게 하는 canonical 을 넣는다
 */
export function buildBlogHtmlPage(html: string, articlePath: string, siteUrl: string): string {
  const head = `<!-- 아래 블록은 빌드가 넣는다. 원본 blog.html 에는 없다. -->
<link rel="canonical" href="${siteUrl}${articlePath}">
<script>
(function () {
  var root = document.documentElement;
  function apply() {
    var theme = null;
    try { theme = localStorage.getItem("theme"); } catch (e) {}
    root.setAttribute("data-theme", theme === "dark" ? "dark" : "light");
  }
  apply();
  window.addEventListener("storage", function (e) { if (e.key === "theme") apply(); });
  if (window.self === window.top) return;
  root.setAttribute("data-framed", "");
  var outer = window.parent.document.documentElement;
  function paint() {
    var colors = window.parent.getComputedStyle(outer);
    ${JSON.stringify(SHARED_COLORS)}.forEach(function (name) {
      root.style.setProperty("--blog-" + name, colors.getPropertyValue("--" + name));
    });
  }
  paint();
  new MutationObserver(paint).observe(outer, { attributeFilter: ["class"] });
})();
</script>
<style>
.blog-html-back{display:inline-block;margin:16px;font:14px/1.4 system-ui,sans-serif;color:inherit}
[data-framed] .blog-html-back{display:none}
</style>
`;
  const backLink = `\n<a class="blog-html-back" href="${articlePath}">← 글 보기</a>`;

  if (!/<\/head>/i.test(html) || !/<body[^>]*>/i.test(html)) {
    throw new Error(`${BLOG_HTML_FILE} 에 </head> 나 <body> 가 없다`);
  }
  return html
    .replace(/<\/head>/i, () => `${head}</head>`)
    .replace(/<body[^>]*>/i, (body) => `${body}${backLink}`);
}
