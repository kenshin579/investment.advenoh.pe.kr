# AGENTS.md

AI 코딩 도구(Claude Code, Antigravity, Codex 등)가 이 저장소에서 작업할 때 읽는 규칙이다. `CLAUDE.md`는 이 파일로 가는 심볼릭 링크이니 여기만 고친다. 스킬도 원본은 `.agents/skills`이고 `.claude/skills`가 링크다.

## 프로젝트 개요

Next.js 16 (App Router) 기반의 **완전한 정적 사이트**로 구축된 한국어 투자 인사이트 블로그. 모든 콘텐츠는 빌드 시점에 생성되며, 백엔드 서버 없이 CDN/정적 호스팅으로 배포된다.

## 개발 명령어

### 애플리케이션 실행
```bash
# 개발 서버 (정적 데이터 자동 생성 후 Next.js dev 서버 시작)
npm run dev

# 프로덕션 빌드 (정적 데이터 생성, 사이트 빌드, sitemap/RSS/robots 생성)
npm run build

# 프로덕션 빌드 로컬 미리보기
npm run start
# 참고: 'npx serve out'으로 out/ 디렉토리의 정적 파일을 서빙한다
```

### 코드 품질
```bash
# 타입 검사
npm run check

# 린트
npm run lint

# 글 검사 (화면에 그대로 남는 마크다운 기호, 없는 그림, 큰 숫자, 퀴즈, 투자 역사)
npm run check:content
```

### 성능 테스트
```bash
# Lighthouse CI 성능 테스트 실행
npm run test:performance
```

### Playwright 로컬 테스트
`npm run start` 실행 후 MCP Playwright로 빌드를 검증한다:

**기본 네비게이션 테스트**:
- `http://localhost:3000`으로 이동
- 카테고리 페이지 탐색
- 블로그 글 상세 페이지 확인
- 검색 및 필터 기능 테스트

**시각적 검증**:
- 주요 페이지 스크린샷 캡처
- 반응형 디자인 확인
- 한글 텍스트 렌더링 확인 (UTF-8 인코딩)

**접근성 테스트**:
- 자동 접근성 검사 실행
- 키보드 네비게이션 확인
- ARIA 라벨 및 역할 확인

**Playwright 명령어 예시**:
```typescript
// 홈페이지 이동 및 확인
await mcp_playwright.navigate({ url: 'http://localhost:3000' })
await mcp_playwright.screenshot({ name: 'homepage', fullPage: true })

// 블로그 글 페이지 테스트
await mcp_playwright.click({ selector: 'a[href*="/stock/"]' })
await mcp_playwright.screenshot({ name: 'blog-post' })

// 검색 기능 확인
await mcp_playwright.fill({ selector: 'input[type="search"]', value: '투자' })
```

## 아키텍처 개요

### 정적 사이트 아키텍처

이 애플리케이션은 **Next.js Static Export** (`output: 'export'`)를 사용한다:

- **빌드 시점 데이터 생성** (`scripts/`):
  - `generateStaticData.ts`: 마크다운 파일을 JSON 데이터 파일로 변환
  - `generateSitemap.ts`: sitemap.xml 생성
  - `generateRssFeed.ts`: RSS 피드 생성
  - `generateRobots.ts`: robots.txt 생성

- **Next.js 정적 생성** (`src/app/`):
  - 모든 페이지가 빌드 시점에 HTML로 사전 렌더링
  - 서버 사이드 런타임 불필요
  - Cloudflare Workers 정적 자산으로 배포 (`.github/workflows/deploy.yml`, `wrangler.jsonc`)

- **빌드 출력** (`out/`):
  - 모든 페이지의 정적 HTML 파일
  - `public/data/`의 JSON 데이터 파일
  - 모든 에셋 번들링 및 최적화

이 아키텍처의 장점:
- 서버 비용 제로 (Node.js 서버 불필요)
- CDN을 통한 무한 확장성
- 빠른 로딩 속도 (정적 파일)
- 간단한 배포 프로세스

### 콘텐츠 관리 시스템

블로그 글은 frontmatter가 포함된 **마크다운 기반**이다:
- 위치: `contents/{category}/{slug}/index.md`
- 카테고리: `etc/`, `etf/`, `history/`, `stock/`, `weekly/`
- Frontmatter 필드:
  ```yaml
  title: string
  description: string
  date: YYYY-MM-DD
  update: YYYY-MM-DD (선택)
  category: string
  tags: array
  series: string (선택)
  figure: string (목록에 크게 보이는 숫자. "목록의 큰 숫자" 참고)
  figureNote: string (그 숫자의 설명 한 줄)
  ```

**빌드 시점 데이터 생성 흐름**:
1. `npm run dev` 또는 `npm run build`가 `scripts/generateStaticData.ts`를 실행
2. 스크립트가 `contents/` 디렉토리의 모든 마크다운 파일을 스캔
3. `gray-matter`로 마크다운 파일 파싱
4. 콘텐츠를 JSON으로 변환하여 `public/data/`에 저장:
   - `posts.json`: 모든 블로그 글의 메타데이터와 콘텐츠
   - `categories.json`: 카테고리 목록과 글 수
   - `series.json`: 시리즈 정보와 관련 글
   - `tags.json`: 태그 클라우드 데이터
5. 페이지에서 JSON 파일을 import하거나 클라이언트 컴포넌트에서 fetch로 접근

### Path Aliases

TypeScript 경로 해석:
- `@/*` → `./src/*`

### 데이터 레이어

**정적 JSON 파일** (데이터베이스 불필요):
- `scripts/generateStaticData.ts`에 의해 빌드 시점에 생성
- `public/data/` 디렉토리에 저장
- 직접 import 또는 클라이언트 컴포넌트에서 fetch()로 접근
- 파일 목록:
  - `posts.json`: 모든 블로그 글 (~103개)
  - `categories.json`: 카테고리 메타데이터
  - `series.json`: 시리즈 정보
  - `tags.json`: 태그 메타데이터

### UI 컴포넌트

**shadcn/ui** 컴포넌트 (`src/components/ui/`):
- Tailwind 스타일이 적용된 Radix UI 프리미티브
- 이 파일들은 수동으로 수정하지 않는다
- 새 컴포넌트 추가 시 `npx shadcn@latest add {component}` 사용

**커스텀 컴포넌트** (`src/components/`):
- `header.tsx` / `nav-links.tsx` / `footer.tsx`: 모든 화면의 머리글과 바닥글. 메뉴는 `src/lib/categories.ts`에서 나온다
- `home/`: 홈 화면. S&P 500 그래프(`market-history.tsx`), 퀴즈 한 문제, 권하는 시리즈(손으로 고른 목록), 주간 정리 단추
- `posts/`: 글 목록 한 줄(`post-row.tsx`)과 목록 화면(`post-archive.tsx`). 홈, `/posts/`, 분류 목록, 검색, 글 끝의 "이어서 읽기"가 함께 쓴다
- `article/`: 글 화면. 머리(`article-lead.tsx`), 차례(`article-toc.tsx`), 본문(`rich-text.tsx`), 투자 역사 그래프(`event-chart.tsx`)
- `timeline/`: 투자 역사 화면. 사건 이름을 모두 적은 S&P 500 그래프(`history-chart.tsx`)와 사건별 지표 표(`event-table.tsx`)
- `mermaid-diagram.tsx` / `quiz/` / `blog-html-embed.tsx`: 본문 안의 다이어그램, 퀴즈, HTML 본문
- `hash-history.tsx`: 화면 안 링크(`<a href="#...">`)를 누른 뒤에도 브라우저의 "뒤로"가 제대로 돌아오게 한다. 모든 화면에 들어 있다
- `search/`: `/search/?q=` 결과
- `blog-post-card.tsx`: 시리즈와 태그 화면의 글 카드
- `series-navigation.tsx`: 시리즈 글 네비게이션

### 데이터 접근 패턴

**API 라우트 없음** - 모든 데이터는 정적:

**정적 파일** (빌드 시점에 생성):
- `/data/posts.json` - 모든 블로그 글과 메타데이터
- `/data/categories.json` - 카테고리 정보
- `/data/series.json` - 시리즈 정보
- `/data/tags.json` - 태그 메타데이터
- `/rss.xml` - RSS 피드 (`scripts/generateRssFeed.ts`로 생성)
- `/sitemap.xml` - 사이트맵 (`scripts/generateSitemap.ts`로 생성)
- `/robots.txt` - robots.txt (`scripts/generateRobots.ts`로 생성)

**데이터 접근 방식**:
- Server Components: `src/lib/blog-server.ts`를 통한 파일 시스템 직접 접근
- Client Components: JSON 파일 fetch 또는 직접 import
- 모든 필터링/검색은 클라이언트 사이드에서 처리

### 주요 라이브러리 (`src/lib/`)

- `blog-server.ts`: 파일 시스템에서 서버 사이드 데이터 페칭
- `categories.ts`: 분류의 이름, 주소, 메뉴 순서
- `post-view.ts`: 목록에 보일 글의 주소, 날짜, 큰 숫자 나누기
- `post-search.ts`: 브라우저에서 도는 글 찾기
- `post-document.ts`: 본문 마크다운을 머리말과 구역으로 나누고 차례를 만든다
- `related-posts.ts`: "이어서 읽기"에 넣을 글 고르기
- `event-chart.ts`: 투자 역사 글의 그래프에 넣을 값
- `market-history.ts`: 홈과 투자 역사의 S&P 500 그래프에 넣을 값. `timeline-view.ts` 는 투자 역사 그래프의 이름표 자리와 표에 넣을 값
- `weekly.ts`: 홈의 주간 정리 단추에 쓰는 계산
- `theme.ts` (`src/hooks/use-theme.ts`와 짝): 밝은 화면과 어두운 화면
- `markdown.ts`: remark/rehype를 사용한 마크다운 처리
- `json-ld-schema.ts`: SEO용 구조화 데이터
- `content-management.ts`: 콘텐츠 유틸리티
- `image-utils.ts`: 이미지 최적화 헬퍼
- `date-utils.ts`: 날짜 포맷팅 유틸리티
- `error-handling.ts` / `error-boundary.tsx`: 에러 관리

### 빌드 스크립트 (`scripts/`)

- `generateStaticData.ts`: 마크다운을 JSON으로 변환하는 메인 스크립트
- `generateSitemap.ts`: SEO용 sitemap.xml 생성
- `generateRssFeed.ts`: RSS 피드 생성
- `generateRobots.ts`: robots.txt 생성

## Git 커밋 규칙

**중요**: 모든 커밋은 `.github/git-commit-instructions.md`의 한국어 커밋 메시지 형식을 따른다:

```
[#이슈번호] <간결한 설명>

* 추가 세부 정보 (선택사항)
* 변경 사항의 동기나 맥락 설명
```

**커밋 타입** (선택):
- `feat`: 새로운 기능 추가
- `fix`: 버그 수정
- `docs`: 문서 수정
- `style`: 코드 포맷팅 (코드 변경 없음)
- `refactor`: 코드 리팩토링
- `test`: 테스트 코드
- `chore`: 빌드/도구 변경, 의존성 관리

**예시**:
```
[#3000] 주식 가격 조회 API 구현

* REST API 엔드포인트 `/api/v1/stocks/{symbol}/price` 추가
* KIS API 연동하여 실시간 주식 가격 데이터 조회 기능 구현
```

```
[#3001] fix: 주식 정보 조회 시 발생하는 NullPointerException 수정
```

## 콘텐츠 작성 규칙

### 다이어그램 형식

**중요**: 블로그 콘텐츠(`contents/` 내 `index.md`)에 다이어그램을 작성할 때 ASCII art를 절대 사용하지 않는다. 항상 Mermaid 코드 블록을 사용한다.

**예시**:
````markdown
```mermaid
graph TD
    A[시작] --> B[처리]
    B --> C[끝]
```
````

**Mermaid 특수 문자 처리**: 노드 라벨(`[]`) 안에 특수 문자가 포함되면 렌더링이 깨진다. 다음 문자가 포함된 라벨은 반드시 쌍따옴표(`"`)로 감싼다:

- `%` — Mermaid 주석 기호(`%%`)로 인식됨
- `~` — 제네릭 구문으로 인식됨. `-` 또는 범위 표현으로 대체
- `/`, `(`, `)` — 노드 형태 구문과 충돌 가능
- `<br/>` — 쌍따옴표 밖에서만 줄바꿈으로 동작. 쌍따옴표 안에서는 리터럴 텍스트로 렌더링되므로, 괄호 표기 등으로 대체

```
# Bad
A[주식 포트폴리오<br/>80~85%]

# Good
A["주식 포트폴리오 (80-85%)"]
```

**넓은 다이어그램**: 본문 폭을 넘으면 글자가 작아지지 않게 간격을 좁히고, 그래도 넘으면 `LR` 과 `TD` 를 바꿔 그린다. 폰에서는 `graph LR` 이 대개 세로가 되므로 본문에서 "오른쪽 상자"처럼 방향으로 가리키지 않는다.

**지원 다이어그램 유형**:
- `graph TD/LR` - 플로우차트
- `sequenceDiagram` - 시퀀스 다이어그램
- `classDiagram` - 클래스 다이어그램
- `stateDiagram-v2` - 상태 다이어그램
- `pie` - 파이 차트
- `gantt` - 간트 차트

### HTML 본문 임베드 (선택)

누르는 도구나 그래프가 많은 글은 본문을 HTML 로 쓰고 블로그 화면 안에 끼워 넣을 수 있다. blog-v2 의 같은 기능을 옮겨 온 것이라 쓰는 법이 같다.

1. 글 폴더에 `blog.html` 을 둔다. CSS·JS 를 안에 넣은 온전한 HTML 문서여야 한다
2. `index.md` 에는 frontmatter 를 그대로 쓰고, 본문 원하는 자리에 `<!-- blog html -->` 를 **자기 줄에 단독으로** 넣는다. 앞뒤에 일반 마크다운을 함께 써도 된다. 본문이 마커뿐이면 `description` 이 목록과 RSS 의 요약이 된다
3. 빌드하면 `{글주소}/blog/` 로 배포되고 마커 자리에 iframe 으로 들어간다. 높이·테마·글꼴·목차·링크는 `src/components/blog-html-embed.tsx` 가 맞춘다

`blog.html` 작성 규칙:
- 제목·날짜·태그와 차례는 블로그가 보여주므로 넣지 않는다
- `id` 가 붙은 `h2`/`h3` 가 블로그 목차에 오른다
- 글꼴은 `var(--font-sans, 대체글꼴)` 로 받는다. 외부 글꼴을 부르지 않는다
- 테마는 `<html data-theme="light|dark">` 로 넘어온다. 두 값에 `color-scheme` 을 함께 정하고, `html[data-framed]` 일 때는 배경을 비운다
- 블로그 안에 끼워졌을 때(`html[data-framed]`)는 블로그의 색을 쓴다. `--blog-background`, `--blog-foreground`, `--blog-muted`, `--blog-muted-foreground`, `--blog-border`, `--blog-up`, `--blog-down` 으로 넘어오고, 테마가 바뀌면 함께 바뀐다. 단독으로 열면 이 변수가 없으므로 자기 색도 정해 둔다
- `html`/`body` 에 `height:100%` 나 `vh` 를 쓰지 않는다. 높이 자동 맞춤이 `<html>` 의 높이를 읽는다
- 표본: `contents/etc/stock-interest-rate-exchange-rate-reading-guide/`

파일과 마커의 짝은 `npm run check:content` 가 검사한다. `next dev` 는 `{글주소}/blog/` 를 서빙하지 않으므로 화면은 `npm run build && npm run start` 로 확인한다.

### 목록의 큰 숫자 (figure)

홈과 글 목록은 제목 앞에 그 글을 대표하는 숫자를 크게 놓는다. 새 글에는 frontmatter 에 두 줄을 적는다.

```yaml
figure: "9.9%"
figureNote: "비과세 한도를 넘긴 순이익에 붙는 세율. 일반 계좌는 15.4%다."
```

- **본문에 있는 숫자만 쓴다.** 제목이 던진 질문에 답하는 숫자를 고른다
- `figure` 는 숫자와 단위 하나로 적는다. 숫자는 7글자, 단위는 5글자까지다. 큰 수는 만·억·조로 줄인다. 예: `1,500만 원`, `3~5%`
- 오르내린 값에는 부호를 붙인다. `+` 는 빨강, `−`(하이픈이 아닌 빼기표 U+2212)는 파랑으로 나온다
- `figureNote` 는 60글자까지, 제목을 되풀이하지 않고 그 숫자가 무엇인지 쓴다
- `weekly/` 와 `history/` 글에는 적지 않는다. 주간 정리는 폴더 이름(`2025-aug-week2-...`)에서, 투자 역사는 사건 동안의 S&P 500 에서 저절로 만든다

모양은 `npm run check:content` 가 검사한다. 빠뜨리면 경고가 나오고, 목록에는 숫자 대신 분류 이름이 보인다.

### 본문의 모양

- 가장 위 제목(`#` 또는 `##`)마다 구역이 되고, 구역이 셋 이상이면 차례가 나온다. 첫 구역 제목보다 앞에 쓴 글이 머리말이다
- 글의 결론 한 줄은 머리말에 `> **결론**` 처럼 통째로 굵게 쓴 인용문으로 적는다. 크게 보인다
- `**1.75%**까지` 처럼 강조가 문장부호로 끝나고 조사가 바로 붙으면 별표가 화면에 그대로 보인다. 조사까지 강조한다: `**1.75%까지**`

별표처럼 화면에 남은 기호와 폴더에 없는 그림은 `npm run check:content` 가 모든 글에서 찾는다.

### 마지막 섹션 제목

블로그 글의 마지막 본문 섹션(참고 자료 직전)은 "정리"가 아닌 **"마무리"**로 작성한다.

### 이모지 사용 금지

**중요**: 블로그 콘텐츠(`contents/`, `docs/`)에 이모지(😰, 😊, 🎉, ✅ 등)를 사용하지 않는다. AI가 생성한 느낌을 주어 신뢰도가 떨어지므로, 텍스트만으로 표현한다.

- Mermaid 다이어그램 노드 라벨에 이모지 금지
- 테이블 셀에 이모지 금지
- 본문 텍스트에 이모지 금지

### 퀴즈 (선택)

글에 인터랙티브 퀴즈를 넣으려면 본문에 ` ```quiz ` 코드펜스를 열고 YAML 로 문항을 적는다. 빌드 시점에 파싱되어 퀴즈 UI 로 렌더되며, 보기를 고르면 즉시 판정·해설이 나오고 세트 단위로 점수가 집계된다.

퀴즈가 있는 글은 `/quiz` 목록 페이지에 자동으로 뜬다. 별도 등록이 필요 없다. 홈에는 퀴즈가 있는 가장 새 글의 첫 `ox` 문항이 나온다.

표본: `contents/etc/year-end-tax-settlement-preparation-guide/index.md` 의 10장.

**유형은 4가지:**

| 유형 | 필수 필드 | 비고 |
|------|----------|------|
| `mcq` | `q`, `choices`, `answer`, `explain` | `answer` 는 0부터 세는 정답 인덱스 |
| `ox` | `q`, `answer`, `explain` | `answer` 는 `true`/`false` |
| `case` | `q`, `given`, `choices`, `answer`, `explain` | `given` 은 조건 문자열 배열. 조건 박스로 렌더 |
| `blank` | `q`, `answer`, `explain` | 빈칸은 `___`(밑줄 3개). `answer` 는 허용 답 배열 |

```quiz
- type: case
  q: "이 직장인의 카드 공제 대상 금액은?"
  given:
    - "총급여: 6,000만 원"
    - "신용카드 사용액: 1,800만 원"
  choices: ["300만 원", "450만 원", "1,500만 원", "1,800만 원"]
  answer: 0
  explain: "최저사용금액은 총급여의 25%인 1,500만 원이다. 초과분 300만 원만 공제 대상이다. (4.1절)"
```

**`answer` 는 0부터지만 화면에는 1부터 번호가 붙는다.** `mcq`·`case` 의 보기는 `1.` ~ `4.` 로 렌더되므로 `answer: 0` 이 화면의 `1.` 이다. `explain` 에서 보기를 가리킬 때는 화면 번호(1부터)를 쓴다. `ox` 는 O/X 라 번호가 붙지 않는다.

**형식 규칙:**
- `explain` 은 전 유형 필수다. 근거 절 안내("(4.1절)")를 포함한다
- 문자열은 큰따옴표를 쓴다
- 세트당 10문항 권장, 4유형을 섞는다
- 퀴즈 섹션은 `참고` 섹션 바로 앞에 둔다. 뒤로 밀리는 헤딩이 하나뿐이라 정리가 쉽다
- 섹션 번호를 밀었다면 본문이 그 번호를 가리키는 곳이 없는지 확인한다
- **이모지를 쓰지 않는다.** 본문과 같은 규칙이다

**품질 규칙:**
- **정답 위치를 고르게 분산한다.** 한 인덱스에 쏠리면 같은 버튼만 눌러 만점이 나온다
- **같은 문항의 보기 길이를 비슷하게 맞춘다.** 정답만 설명형으로 길면 길이만으로 답이 티 난다
- `mcq`·`case` 는 4지선다로 통일하고, 오답은 본문을 대충 읽으면 고를 만한 혼동으로 만든다
- **본문에 근거가 있는 것만 묻는다.** 일반적으로 맞는 사실이어도 그 글에 없으면 쓰지 않는다
- 유형 순서를 기계적으로 반복하지 않는다
- `ox` 를 여러 개 쓸 때는 참/거짓이 한쪽으로 몰리지 않게 한다 (검증기가 잡지 않는다)

**정답 노출 (가장 자주 나오는 결함):**

퀴즈 UI 는 한 세트의 **전 문항을 한 화면에 동시에** 렌더한다. 작성자는 문항을 하나씩 쓰기 때문에 이 결함은 눈으로 잘 안 잡힌다.

- **`blank` 정답이 다른 문항의 `q`·`choices`·`given` 에 등장하면 안 된다.** `explain` 은 그 문항을 푼 뒤에만 보이므로 대상이 아니다
- 글 전체에 흔하게 나오는 용어는 `blank` 정답으로 부적합하다. 국소적으로만 등장하는 용어를 고른다
- 영문 약어는 특히 조심한다. 비교가 대소문자·공백 무시라 지문의 `qe` 가 허용 답 `QE` 와 매칭된다

**검증:**

```bash
npm run check:content
```

- **실패(exit 1)**: YAML 파손, 형식 오류로 조용히 빠지는 문항, `blank` 정답 노출
- **경고(exit 0)**: 정답 인덱스 쏠림, 정답 보기만 유독 긴 경우

**경고는 exit code 를 올리지 않으므로 출력을 직접 읽어야 한다.**

**검증기의 한계**: `blank` 정답 노출은 **문자열 일치만** 본다. 정답이 "체크카드"인데 다른 보기에 "직불카드"가 있는 식으로 의미로 답이 드러나는 경우는 잡지 못한다. 작성 후 세트 전체를 읽으며 눈으로 확인하는 절차가 여전히 필요하다.

## 화면 디자인

이름은 "시세표"다. 홈, 글 목록, 글 화면, 투자 역사까지 바꿨다. 시리즈, 퀴즈 목록, 태그 화면은 아직 예전 배치에 새 색과 글꼴만 입은 상태다.

- 색은 `src/app/globals.css` 의 변수로만 정한다. `text-gray-500` 같은 Tailwind 기본색을 쓰면 어두운 화면에서 어긋난다
- 색이 `var()` 라 `bg-primary/90` 같은 투명도 표기는 듣지 않는다
- 오른 값은 `up`(빨강), 내린 값은 `down`(파랑)이다. 두 색은 오르내림에만 쓴다
- 글꼴은 IBM Plex Sans KR 의 400·600·700 세 굵기다. 큰 숫자만 `font-number`(IBM Plex Sans Condensed)를 쓴다
- 본문 폭과 좌우 여백은 `mx-auto w-full max-w-page px-gutter` 로 맞춘다
- 마크다운 본문의 모양은 `src/app/globals.css` 의 `.article-text` 에 있다. 글줄은 720px, 표와 그림은 934px 까지 쓴다. `.article-text` 규칙은 Tailwind 클래스보다 우선하므로 본문 안에 넣는 컴포넌트와 겹치지 않는지 본다
- 그래프의 선은 `--chart-1`~`--chart-4` 를 쓴다. 넷을 함께 써도 색각 이상에서 구별되는지 검사한 값이라 하나만 바꾸지 않는다
- 목록처럼 링크가 많은 곳은 `prefetch={false}` 를 준다. 켜 두면 화면에 보이는 글마다 데이터와 스크립트를 미리 받는다

## 주요 참고사항

### TypeScript 설정
- 프로덕션 빌드에서 빌드 에러와 TypeScript 에러는 **무시**된다 (`ignoreBuildErrors: true`)
- 개발 중에는 `npm run check`를 실행하여 문제를 조기에 발견한다

### 콘텐츠 업데이트
- 마크다운 파일은 **빌드 시점에만** JSON으로 변환된다
- 콘텐츠 변경 사항을 확인하려면:
  - **개발 환경**: `npm run dev`를 재시작하여 JSON 파일 재생성
  - **프로덕션**: `npm run build`를 실행하여 전체 사이트 재빌드
- 콘텐츠 업데이트는 전체 재빌드와 재배포가 필요하다

### 이미지 최적화
- `public/contents/`의 이미지는 1년 캐시 헤더로 제공된다
- Next.js Image 컴포넌트는 `unoptimized: true` 설정
- WebP/AVIF 형식 권장

### 환경 변수
선택적 변수 (필요 시 `.env.local` 생성):
```bash
SITE_URL=https://investment.advenoh.pe.kr # SEO/사이트맵 생성에 사용 (기본값: localhost)
```

**참고**: 데이터베이스나 백엔드 설정 불필요 - 완전한 정적 사이트이다.

### SEO 및 애널리틱스
- 구조화 데이터: `src/lib/json-ld-schema.ts`의 JSON-LD 스키마
- Google Analytics: 태그 ID `G-9LNH27K1YS`
- 페이지별 Open Graph 태그 설정
- 블로그 글 기반 사이트맵 자동 생성

### 성능 최적화
- Radix UI 및 아이콘 라이브러리의 패키지 import 최적화
- 정적 에셋 캐싱 (`/contents` 및 `/_next/static`에 1년)
- `next.config.ts`에 보안 헤더 설정
- 압축 활성화

### 텍스트 인코딩 (한글 콘텐츠)

**인코딩 표준**: 모든 파일은 반드시 UTF-8로 인코딩되어야 한다

**Claude Code로 한글/이모지 콘텐츠 생성 시**:

1. **파일 생성 후 인코딩 확인**:
   ```bash
   file -I path/to/file.md
   # 정상: text/plain; charset=utf-8
   # 문제: application/octet-stream; charset=binary
   ```

2. **인코딩이 깨진 경우 (charset=binary)**:
   ```bash
   # 방법 1: Bash heredoc 사용 (가장 안정적)
   cat > file.md << 'EOF'
   한글 내용...
   EOF

   # 방법 2: Write tool로 재생성
   # (대부분 정상 작동하지만, file -I로 확인 필요)
   ```

3. **예방 팁**:
   - Write tool은 일반적으로 UTF-8을 정상 처리한다
   - 매우 큰 파일(>5000줄)은 인코딩을 확인한다
   - Cursor/VSCode 사용 시 기본 인코딩은 UTF-8이어야 한다
   - 시스템 로케일(`.zshrc` 설정)은 Claude Code 도구에 영향을 주지 않는다

4. **빠른 인코딩 확인**:
   ```bash
   # 인코딩 확인
   file -I docs/**/*.md

   # 한글 콘텐츠 확인
   cat file.md | head -20
   ```

**참고**: 이 프로젝트의 한글 콘텐츠 위치:
- 문서 (`docs/`)
- 마크다운 블로그 글 (`contents/`)
- 코드 주석 및 커밋 메시지

## 파일 구조

```
/
├── src/                   # Next.js 소스
│   ├── app/              # App Router 페이지
│   │   ├── [category]/  # 분류 목록과 글 (/stock/, /stock/{slug}/)
│   │   ├── posts/       # 모든 글
│   │   ├── search/      # 검색 (/search/?q=)
│   │   ├── series/      # 시리즈 페이지
│   │   ├── timeline/    # 투자 역사
│   │   ├── quiz/        # 퀴즈가 있는 글
│   │   └── tags/        # 태그
│   ├── components/       # React 컴포넌트
│   │   └── ui/          # shadcn/ui 컴포넌트 (수동 수정 금지)
│   ├── lib/             # 유틸리티 및 헬퍼
│   └── middleware.ts    # Next.js 미들웨어
├── scripts/              # 빌드 시점 스크립트
│   ├── generateStaticData.ts  # 마크다운 → JSON 변환
│   ├── generateSitemap.ts     # 사이트맵 생성
│   ├── generateRssFeed.ts     # RSS 피드 생성
│   └── generateRobots.ts      # robots.txt 생성
├── contents/             # 마크다운 블로그 글
│   ├── etc/
│   ├── etf/
│   ├── history/
│   ├── stock/
│   └── weekly/
├── docs/                 # 기획 및 작업 문서
│   ├── start/           # 작업 중인 PRD/초안 (draft)
│   ├── merge_ready/     # 리뷰 완료, contents 이동 대기
│   └── done/            # 완료된 문서
├── public/               # 정적 에셋
│   ├── contents/        # 블로그 글 이미지
│   └── data/            # 생성된 JSON 파일 (gitignored)
│       ├── posts.json
│       ├── categories.json
│       ├── series.json
│       └── tags.json
└── out/                  # 빌드 출력 (gitignored)
    └── (정적 HTML 파일)
```

**참고**: `server/`, `shared/`, `src/app/api/` 디렉토리는 정적 사이트 전환 시 제거되었다.

## 개발 워크플로우

1. **블로그 글 추가** (4단계 프로세스):
   - **Step 1: PRD 작성** — `docs/start/`에 PRD(기획 문서)를 작성하여 목차, 논의사항 등을 정리
   - **Step 2: 초안 작성** — PRD 기반으로 `docs/start/{slug}/index.md` 형태로 블로그 초안을 작성. 이 단계에서는 `contents/`에 직접 넣지 않는다
   - **Step 3: 리뷰 완료** — 사용자가 리뷰 완료 후 `docs/merge_ready/{slug}/index.md`로 이동. `docs/start/`에는 아직 작업 중인 초안만 남긴다
   - **Step 4: 최종 반영** — `docs/merge_ready/`에서 `contents/{category}/{slug}/index.md`로 이동. 완료된 PRD는 지운다
   - `npm run dev` 재시작 또는 빌드를 실행하여 JSON 데이터 재생성

2. **컴포넌트 추가**:
   - `src/components/`에 생성하거나 CLI로 shadcn 컴포넌트 추가

3. **빌드 스크립트 수정**:
   - `scripts/` 디렉토리의 파일 수정
   - `npm run build`로 출력 확인

4. **타입 검사**:
   - 커밋 전 `npm run check` 실행

5. **테스트**:
   - `npm run build`로 정적 사이트 생성
   - `npm run start`로 로컬 미리보기 (http://localhost:3000에서 서빙)
   - **Playwright로 검증**: MCP Playwright를 사용하여 로컬 빌드 테스트
     - 페이지 이동 및 렌더링 확인
     - 인터랙티브 기능 테스트 (검색, 필터, 네비게이션)
     - 스크린샷 캡처를 통한 시각적 검증
     - 접근성 및 성능 확인

6. **배포**:
   - main 브랜치에 push
   - GitHub Actions(`.github/workflows/deploy.yml`)가 자동으로 빌드 후 Cloudflare Workers에 배포 (`wrangler deploy`, secret `CLOUDFLARE_API_TOKEN`·`CLOUDFLARE_ACCOUNT_ID`)

## 공통 작업

### 새 블로그 카테고리 추가
1. 디렉토리 생성: `contents/{new-category}/`
2. 적절한 frontmatter가 포함된 마크다운 파일 추가
3. `src/lib/categories.ts`에 이름과 주소를 추가. 빠뜨리면 머리글 메뉴와 분류 목록에 나오지 않고, `npm run check:content`가 실패한다
4. `npm run dev` 또는 `npm run build`를 실행하여 데이터 재생성

### 빌드 스크립트 수정
1. `scripts/` 디렉토리의 파일 수정
2. 주로 수정하는 스크립트:
   - `generateStaticData.ts`: 데이터 생성 로직
   - `generateSitemap.ts`: 사이트맵 생성 규칙
   - `generateRssFeed.ts`: RSS 피드 커스터마이징
3. `npm run build`로 테스트

### 시리즈 작업
1. 글의 frontmatter에 `series: "series-name"` 추가
2. 같은 시리즈 이름을 가진 모든 글이 자동으로 그룹핑된다
3. 시리즈 데이터는 `public/data/series.json`에 생성
4. `src/lib/blog-server.ts`를 통해 접근
5. 홈의 "이어서 읽기"는 `src/components/home/series-picks.tsx`에서 손으로 고른다. 시리즈 이름을 바꾸면 여기도 고친다

### 투자 역사 수치 새로 받기
1. 그래프와 지표의 값은 커밋된 `data/timeline/series.json` 이고 빌드해도 바뀌지 않는다. `npm run timeline:fetch` 로 새로 받는다
2. 받지 못한 계열은 옛 값을 그대로 두고 경고를 낸다. 2027-01-01 에는 금(LBMA)이 403 으로 막혀 2026년 7월 값에 머물러 있다
3. `npm test` 로 그래프의 이름표가 겹치지 않는지 보고 `series.json` 과 `sources.json` 을 커밋한다

### 정적 데이터 구조 업데이트
1. `scripts/generateStaticData.ts` 수정
2. 필요 시 TypeScript 타입 업데이트
3. 데이터를 사용하는 컴포넌트 업데이트
4. 전체 재빌드로 테스트: `npm run build`

### Playwright 로컬 테스트 워크플로우
1. **빌드 및 서빙**:
   ```bash
   npm run build
   npm run start  # http://localhost:3000에서 서빙
   ```

2. **Playwright 자동 테스트**:
   - 주요 페이지 이동 및 콘텐츠 렌더링 확인
   - 인터랙티브 기능 테스트 (검색, 필터, 카테고리 네비게이션)
   - 스크린샷 캡처를 통한 시각적 회귀 테스트
   - 한글 텍스트 인코딩(UTF-8) 확인
   - 접근성 준수 확인

3. **공통 테스트 시나리오**:
   ```typescript
   // 홈페이지 확인
   navigate → screenshot → 한글 텍스트 확인

   // 블로그 글 페이지
   navigate → 글 링크 클릭 → 콘텐츠 확인 → screenshot

   // 카테고리 필터링
   navigate → 카테고리 선택 → 필터링 결과 확인

   // 검색 기능
   navigate → 검색 입력 → 결과 확인

   // 시리즈 네비게이션
   시리즈 글로 이동 → 이전/다음 링크 확인
   ```

4. **성능 검증**:
   - Playwright를 사용하여 페이지 로드 시간 측정
   - 콘솔 에러 또는 경고 확인
   - 모든 이미지 정상 로드 확인
