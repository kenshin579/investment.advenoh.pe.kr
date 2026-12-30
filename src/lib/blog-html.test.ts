import { describe, expect, it } from 'vitest';
import {
  blogHtmlToText,
  buildBlogHtmlPage,
  extractBlogHtmlHeadings,
  hasBlogHtmlMarker,
  splitAtBlogHtmlMarker,
} from './blog-html';

const HTML = `<!DOCTYPE html><html><head><title>t</title><style>h2{color:red}</style></head>
<body class="a">
<h2 id="one">S&amp;P500 <b>읽기</b></h2><p>본문</p><p>둘째</p>
<h3 id="two">작은 제목</h3><h2>id 없는 제목</h2>
<svg><text>그림 글자</text></svg>
<script>const s = '<h2 id="fake">가짜</h2>'</script>
</body></html>`;

describe('마커', () => {
  it('자기 줄에 단독으로 있을 때만 마커로 본다', () => {
    expect(hasBlogHtmlMarker('앞\n\n<!-- blog html -->\n\n뒤')).toBe(true);
    expect(hasBlogHtmlMarker('<!--blog-html-->')).toBe(true);
    expect(hasBlogHtmlMarker('본문에서 `<!-- blog html -->` 를 설명한다')).toBe(false);
  });

  it('마커 앞뒤의 마크다운을 나눈다', () => {
    expect(splitAtBlogHtmlMarker('앞\n\n<!-- blog html -->\n\n뒤')).toEqual(['앞', '뒤']);
    expect(splitAtBlogHtmlMarker('<!-- blog html -->')).toEqual(['', '']);
    expect(splitAtBlogHtmlMarker('마커 없음')).toEqual(['마커 없음', '']);
  });
});

describe('extractBlogHtmlHeadings', () => {
  it('id 가 붙은 h2/h3 만 뽑고 스크립트 안 문자열은 무시한다', () => {
    expect(extractBlogHtmlHeadings(HTML)).toEqual([
      { id: 'one', text: 'S&P500 읽기', level: 2 },
      { id: 'two', text: '작은 제목', level: 3 },
    ]);
  });
});

describe('blogHtmlToText', () => {
  it('보이는 글자만 남기고 블록 사이를 띄운다', () => {
    expect(blogHtmlToText(HTML)).toBe('S&P500 읽기 본문 둘째 작은 제목 id 없는 제목');
  });
});

describe('buildBlogHtmlPage', () => {
  it('원본 내용은 그대로 두고 머리 블록과 글 링크만 넣는다', () => {
    const page = buildBlogHtmlPage(HTML, '/etc/a/', 'https://example.com');
    expect(page).toContain('<link rel="canonical" href="https://example.com/etc/a/">');
    expect(page).toContain('<body class="a">\n<a class="blog-html-back" href="/etc/a/">');
    expect(page).toContain(`const s = '<h2 id="fake">가짜</h2>'`);
  });

  it('head 나 body 가 없으면 조용히 넘어가지 않는다', () => {
    expect(() => buildBlogHtmlPage('<p>조각</p>', '/etc/a/', '')).toThrow();
  });
});
