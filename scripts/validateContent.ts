/**
 * 글을 검사한다. 번호가 붙은 규칙은 투자 역사의 사건 글(contents/history/)에만, 나머지는 모든 글에 쓴다.
 *
 *   npm run check:content
 *
 * 이 검사들은 전부 "실제로 겪은 오류"에서 나왔다. 추상적인 린트가 아니다.
 * 각 규칙 위에 어떤 사고를 막는 것인지 적어 뒀다.
 *
 * 판단이 필요한 오류(예: 1차 출처를 봐야 아는 사실 오류)는 여기서 잡을 수 없다.
 * 그건 .claude/skills/history-article 의 절차가 담당한다.
 */
import { existsSync } from 'fs';
import { readdir, readFile } from 'fs/promises';
import { basename, dirname, join } from 'path';
import { extractQuizBlocks } from '../src/lib/quiz';
import { BLOG_HTML_FILE, hasBlogHtmlMarker } from '../src/lib/blog-html';
import { findCategory } from '../src/lib/categories';
import { parsePost } from '../src/lib/post-document';
import { postHref } from '../src/lib/post-view';
import { checkArticle } from './lib/article-checks';
import { checkQuizBlock } from './lib/quiz-checks';
import type { Close } from './lib/timeline/buildEvents';
import { DERIVED_CATEGORIES, checkFigure } from './lib/figures';

const HISTORY_DIR = join('contents', 'history');
const TIMELINE_JSON = join('public', 'data', 'timeline.json');
const SERIES_JSON = join('data', 'timeline', 'series.json');
const POSTS_JSON = join('public', 'data', 'posts.json');
const CONTENTS_DIR = 'contents';

interface Indicator {
  kind: 'change' | 'delta' | 'fixed' | 'unavailable';
  value?: number;
  note?: string;
}

interface TimelineEvent {
  slug: string;
  label: string;
  summary: string;
  kind: 'drawdown' | 'moment';
  markerAt: string;
  peak: string;
  trough: string;
  drawdown: number | null;
  dailyKeys: string[];
  closes?: [Close, Close];
  indicators: Record<string, Indicator>;
}

interface Post {
  slug: string;
  categories: string[];
  content: string;
  figure?: string;
  figureNote?: string;
}

interface Problem {
  slug: string;
  rule: string;
  detail: string;
}

const problems: Problem[] = [];
const add = (slug: string, rule: string, detail: string) => problems.push({ slug, rule, detail });

/** severity 가 warn 인 문제의 키(`slug|rule|detail`). 이것만 있으면 exit code 를 올리지 않는다 */
const warnings = new Set<string>();

/** frontmatter 와 본문을 나눈다 */
function split(raw: string): { front: string; body: string } {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  return m ? { front: m[1], body: m[2] } : { front: '', body: raw };
}

/** "YYYY-MM" 사이 개월 수 */
function monthsBetween(a: string, b: string): number {
  const p = (s: string) => Number(s.slice(0, 4)) * 12 + Number(s.slice(5, 7));
  return p(b) - p(a);
}

// ---------------------------------------------------------------------------
// 규칙 1 — frontmatter 의 summary 에 쓴 퍼센트가 그 사건의 지표와 어긋나면 안 된다
//
// 실제 사고: 닷컴 summary 가 "나스닥 78% 하락" 인데 지표는 -70.9% 였다.
//            IMF summary 는 "한국 60% 가까이" 인데 지표는 -42.1% 였다.
//            summary 는 투자 역사 표와 글 맨 위에서 지표 바로 옆에 나오므로,
//            어긋나면 독자가 같은 화면에서 다른 숫자 두 개를 본다.
//
// 본문 전체를 훑지 않는 이유: 본문은 다른 사건 수치(대공황 -84.8%),
// 다른 출처(다우 -89%), 다른 기간(NBER 18개월)을 정당하게 인용한다.
// 전부 대조하면 오탐만 쏟아진다. summary 는 이 사건만 말하는 자리라 안전하다.
//
// 금리는 움직인 폭(%p)이 아니라 높이로도 말하므로("19%를 넘었다") 구간의 가장 높은 값과 낮은 값도 견준다.
// ---------------------------------------------------------------------------
function checkSummaryAgainstFigures(slug: string, summary: string, event: TimelineEvent, rates: [string, number][][]) {
  const figures = Object.values(event.indicators)
    .filter((i) => typeof i.value === 'number')
    .map((i) => Math.abs(i.value as number));
  if (event.drawdown !== null) figures.push(Math.abs(event.drawdown));
  for (const values of rates) {
    const levels = values.filter(([month]) => month >= event.peak && month <= event.trough).map(([, value]) => value);
    if (levels.length > 0) figures.push(Math.max(...levels), Math.min(...levels));
  }
  if (figures.length === 0) return;

  for (const m of summary.matchAll(/(\d+(?:\.\d+)?)\s*%/g)) {
    const n = Number(m[1]);
    const near = figures.some((b) => Math.abs(b - n) < 1.5);
    if (!near) {
      add(
        slug,
        'summary 숫자가 지표와 불일치',
        `summary 의 "${n}%" 와 가까운 지표가 없다 (지표: ${figures
          .map((b) => b.toFixed(1))
          .join(', ')}) — "${summary.trim()}"`,
      );
    }
  }
}

// ---------------------------------------------------------------------------
// 규칙 2 — 링크 URL 에 괄호가 있으면 링크가 잘린다
//
// 실제 사고: 위키백과의 `Irrational_Exuberance_(book)` 이 `(book)` 에서 끊겼다.
// ---------------------------------------------------------------------------
function checkParenInLinkUrl(slug: string, body: string) {
  for (const m of body.matchAll(/\]\(([^)\s]*\([^)]*\)[^)\s]*)\)/g)) {
    add(slug, 'URL 안의 괄호로 링크가 잘림', `${m[1]} — %28 %29 로 인코딩할 것`);
  }
}

// ---------------------------------------------------------------------------
// 규칙 3 — 참고 자료 항목에 링크가 있어야 한다
//
// 실제 사고: 책 세 권이 제목만 적혀 있어 독자가 찾아갈 수가 없었다.
// ---------------------------------------------------------------------------
function checkReferenceLinks(slug: string, body: string) {
  const sec = body.split(/^#+\s*\d*\.?\s*참고\s*자료\s*$/m)[1];
  if (sec === undefined) {
    add(slug, '참고 자료 섹션 없음', '본문이 있는 글에는 출처를 남길 것');
    return;
  }
  for (const line of sec.split('\n')) {
    if (!line.trim().startsWith('- ')) continue;
    if (!/\]\(https?:\/\//.test(line)) {
      add(slug, '참고 자료에 링크 없음', line.trim().slice(0, 70));
    }
  }
}

// ---------------------------------------------------------------------------
// 규칙 4 — 사건 구간 길이를 눈으로 대조할 수 있게 출력한다
//
// 실제 사고: 대공황 글이 "34개월" 이라고 했는데 1929-09 ~ 1932-06 은 33개월이다.
//
// 자동 판정하지 않는 이유: 본문은 다른 기간도 정당하게 말한다.
// 닷컴 글의 "2001년 침체는 8개월", 금융위기 글의 "1973년 침체 16개월" 이 그렇다.
// 전부 사건 구간과 대조하면 오탐이 된다.
// 그래서 실제 개월 수를 옆에 찍어 주고 판단은 사람이 한다.
// ---------------------------------------------------------------------------
function reportPeriod(slug: string, body: string, event: TimelineEvent): string {
  // moment 는 peak/trough 가 at 전후 12개월로 넓혀진 창이다. peak 를 "기준 시점" 으로
  // 찍으면 1년 어긋난 날짜를 보여주게 되므로 markerAt 을 쓴다.
  if (event.kind !== 'drawdown') {
    return `${slug}  ${event.markerAt} 기준, 창 ${event.peak}~${event.trough}`;
  }
  const actual = monthsBetween(event.peak, event.trough);
  const mentioned = [...body.matchAll(/(\d+)\s*개월/g)].map((m) => Number(m[1]));
  const uniq = [...new Set(mentioned)];
  return (
    `${slug}  구간 ${event.peak}~${event.trough} = ${actual}개월` +
    (uniq.length ? `  |  본문이 말하는 개월: ${uniq.join(', ')}` : '')
  );
}

// ---------------------------------------------------------------------------
// 규칙 5 — 저장소 콘텐츠 규칙 (CLAUDE.md)
// ---------------------------------------------------------------------------
function checkRepoRules(slug: string, body: string) {
  if (/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(body)) {
    add(slug, '이모지 사용', 'AI가 쓴 느낌을 주므로 쓰지 않는다');
  }
  if (/^#+\s*\d*\.?\s*정리\s*$/m.test(body)) {
    add(slug, '마지막 섹션 제목', '"정리" 가 아니라 "마무리" 를 쓴다');
  }
  // ASCII 다이어그램 금지 — 박스 그리기 문자가 코드블록에 있으면 의심한다
  for (const m of body.matchAll(/```(?!mermaid)[\s\S]*?```/g)) {
    if (/[┌└├─│+|]{3,}/.test(m[0])) {
      add(slug, 'ASCII 다이어그램', 'Mermaid 코드블록을 쓴다');
    }
  }
}

/** 하루 종가로 잰 사건은 그 두 날짜의 종가를 적는다. 없으면 그래프의 선이 이름표의 숫자보다 얕게 내려간다 */
function checkCloses(slug: string, event: TimelineEvent) {
  if (!event.dailyKeys.includes('sp500') || event.drawdown === null) return;
  if (!event.closes) {
    add(slug, 'headlineDrawdown 을 잰 종가가 없음', 'peakClose 와 troughClose 를 적을 것');
    return;
  }
  const [peak, trough] = event.closes;
  const moved = (trough.value / peak.value - 1) * 100;
  if (Math.abs(moved - event.drawdown) > 0.06) {
    add(slug, 'headlineDrawdown 이 종가와 다름', `${peak.date} ${peak.value} → ${trough.date} ${trough.value} 은 ${moved.toFixed(1)}%`);
  }
}

/**
 * contents/ 전체의 quiz 블록을 검사한다.
 * history 검사와 달리 카테고리를 가리지 않는다 — 퀴즈는 어느 글에나 들어갈 수 있다.
 */
async function checkAllQuizzes(): Promise<void> {
  const categories = (await readdir(CONTENTS_DIR, { withFileTypes: true }))
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

  let blockCount = 0;
  let articleCount = 0;

  for (const category of categories) {
    const dir = join(CONTENTS_DIR, category);
    const folders = (await readdir(dir, { withFileTypes: true }))
      .filter((d) => d.isDirectory())
      .map((d) => d.name)
      .sort();

    for (const folder of folders) {
      let raw: string;
      try {
        raw = await readFile(join(dir, folder, 'index.md'), 'utf-8');
      } catch {
        continue; // index.md 가 없는 폴더는 건너뛴다
      }

      const blocks = extractQuizBlocks(raw);
      if (blocks.length === 0) continue;

      articleCount += 1;
      blocks.forEach((block, i) => {
        blockCount += 1;
        const label = blocks.length > 1 ? `${folder} (${i + 1}번째 블록)` : folder;
        for (const problem of checkQuizBlock(block)) {
          add(label, problem.rule, problem.detail);
          if (problem.severity === 'warn') warnings.add(`${label}|${problem.rule}|${problem.detail}`);
        }
      });
    }
  }

  console.log(`퀴즈 검사: 글 ${articleCount}편, 블록 ${blockCount}개\n`);
}

// ---------------------------------------------------------------------------
// 규칙 — blog.html 파일과 본문의 <!-- blog html --> 마커는 짝이 맞아야 한다
//
// 마커만 있으면 빌드가 그 글을 통째로 빠뜨리고, 파일만 있으면 화면에 나오지 않는다.
// 둘 다 빌드는 성공하므로 여기서 잡는다.
// ---------------------------------------------------------------------------
async function checkBlogHtmlPairs(): Promise<void> {
  const files = await readdir(CONTENTS_DIR, { recursive: true });
  const withHtml = new Set(
    files.filter((f) => basename(f) === BLOG_HTML_FILE).map((f) => dirname(f)),
  );

  for (const file of files.filter((f) => basename(f) === 'index.md')) {
    const folder = dirname(file);
    const hasMarker = hasBlogHtmlMarker(await readFile(join(CONTENTS_DIR, file), 'utf-8'));
    if (hasMarker && !withHtml.has(folder)) {
      add(folder, 'blog.html 이 없음', '본문에 <!-- blog html --> 마커가 있는데 파일이 없다');
    }
    if (!hasMarker && withHtml.has(folder)) {
      add(folder, 'blog html 마커가 없음', 'blog.html 이 있는데 본문에 <!-- blog html --> 가 자기 줄에 없다');
    }
  }
}

// ---------------------------------------------------------------------------
// 규칙 — 본문이 화면에 제대로 그려져야 한다
//
// 실제 사고: `**1.75%**까지` 가 화면에 별표째로 나왔다. `**1954년 9월**이` 처럼 한글로 끝나면
//            정상이라 눈치채기 어렵다. 폴더에 없는 그림을 부르는 글도 있었다.
// ---------------------------------------------------------------------------
function checkArticles(posts: Post[]): void {
  const hasImage = (src: string) => existsSync(join('public', decodeURIComponent(src)));

  for (const post of posts) {
    for (const problem of checkArticle(parsePost(post.content, `/contents${postHref(post)}`), hasImage)) {
      add(post.slug, problem.rule, problem.detail);
    }
  }
}

// ---------------------------------------------------------------------------
// 규칙 — 목록에 필요한 값이 글마다 있어야 한다
//
// 분류가 src/lib/categories.ts 에 없으면 그 글은 머리글 메뉴와 분류 목록 어디에도 나오지 않는다.
// 큰 숫자(figure)는 빠져도 화면이 깨지지 않으므로 경고만 한다.
//
// frontmatter 를 다시 읽지 않고 빌드가 만든 posts.json 을 본다. 화면이 쓰는 값이 이것이다.
// ---------------------------------------------------------------------------
function checkListing(posts: Post[]): void {
  for (const post of posts) {
    const category = post.categories[0];
    if (!findCategory(category)) {
      add(post.slug, '모르는 분류', `"${category}" 를 src/lib/categories.ts 에 더할 것`);
    }
    if (DERIVED_CATEGORIES.includes(category.toLowerCase())) continue;
    for (const problem of checkFigure(post.figure, post.figureNote)) {
      add(post.slug, problem.rule, problem.detail);
      if (problem.severity === 'warn') warnings.add(`${post.slug}|${problem.rule}|${problem.detail}`);
    }
  }
}

async function main(): Promise<void> {
  let events: TimelineEvent[] = [];
  try {
    events = JSON.parse(await readFile(TIMELINE_JSON, 'utf-8')).events;
  } catch {
    console.error(`${TIMELINE_JSON} 이 없다. 먼저 npx tsx scripts/generateStaticData.ts 를 실행할 것.`);
    process.exit(1);
  }
  const byslug = new Map(events.map((e) => [e.slug, e]));
  const { series } = JSON.parse(await readFile(SERIES_JSON, 'utf-8'));
  const rates = [series.ust10y.values, series.policyRate.values];

  const slugs = (await readdir(HISTORY_DIR, { withFileTypes: true }))
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

  const periods: string[] = [];
  let checked = 0;
  for (const slug of slugs) {
    const raw = await readFile(join(HISTORY_DIR, slug, 'index.md'), 'utf-8');
    const { front, body } = split(raw);
    const event = byslug.get(slug);

    if (!event) {
      add(slug, 'timeline.json 에 사건이 없음', 'frontmatter 의 event 블록을 확인할 것');
      continue;
    }

    // 본문 없는 스텁은 마크다운·참고 자료 검사를 건너뛴다
    const isStub = /^stub:\s*true\s*$/m.test(front);
    if (isStub) {
      if (body.trim().length > 0) {
        add(slug, 'stub 인데 본문이 있음', 'stub: false 로 바꾸거나 본문을 비울 것');
      }
      continue;
    }

    checked += 1;
    const summary = (front.match(/^\s*summary:\s*(.+)$/m) || [, ''])[1];
    checkSummaryAgainstFigures(slug, summary, event, rates);
    checkCloses(slug, event);
    checkParenInLinkUrl(slug, body);
    checkReferenceLinks(slug, body);
    checkRepoRules(slug, body);
    periods.push(reportPeriod(slug, body, event));
  }

  await checkAllQuizzes();
  await checkBlogHtmlPairs();

  const posts: Post[] = JSON.parse(await readFile(POSTS_JSON, 'utf-8'));
  checkArticles(posts);
  checkListing(posts);

  console.log(`검사: 사건 ${slugs.length}개 중 본문 있는 글 ${checked}개\n`);
  console.log('구간 길이 — 본문 서술과 눈으로 대조할 것:');
  for (const line of periods) console.log(`  ${line}`);
  console.log('');

  if (problems.length === 0) {
    console.log('문제 없음');
    return;
  }

  const isWarning = (p: Problem) => warnings.has(`${p.slug}|${p.rule}|${p.detail}`);
  const errors = problems.filter((p) => !isWarning(p));

  console.error(`\n문제 ${problems.length}건 (실패 ${errors.length}, 경고 ${problems.length - errors.length}):\n`);
  let last = '';
  for (const p of problems) {
    if (p.slug !== last) {
      console.error(`  ${p.slug}`);
      last = p.slug;
    }
    console.error(`    ${isWarning(p) ? '경고' : '실패'} [${p.rule}] ${p.detail}`);
  }
  console.error('\n이 검사로 잡히지 않는 사실 오류가 있다. 1차 출처 확인은 여전히 사람 몫이다.');
  console.error('퀴즈의 blank 정답 노출 검사는 문자열 일치만 본다. 의미로 답이 드러나는 경우는 눈으로 확인할 것.');

  if (errors.length > 0) process.exitCode = 1;
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
