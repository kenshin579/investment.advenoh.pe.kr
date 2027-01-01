# AGENTS.md

AI 코딩 도구(Claude Code, Antigravity, Codex 등)가 이 저장소에서 작업할 때 읽는 규칙이다. `CLAUDE.md`는 이 파일로 가는 심볼릭 링크이니 여기만 고친다. 스킬도 원본은 `.agents/skills`이고 `.claude/skills`가 링크다.

> **이 파일에는 명령, 규칙, 어디를 볼지만 적는다.** 컴포넌트·라이브러리 목록이나 동작 설명, 바뀐 이력은 적지 않는다. 코드가 원본이다.

## 프로젝트 개요

한국어 투자 인사이트 블로그. Next.js 16 App Router 의 정적 내보내기(`output: 'export'`)라 서버도 API 라우트도 없다. 글은 `contents/` 의 마크다운이고 빌드할 때 `public/data/*.json` 으로 뽑는다.

## 어디에 무엇이 있나

| 찾는 것 | 위치 |
|---|---|
| 글 원본 | `contents/{category}/{slug}/index.md` (`etc`, `etf`, `history`, `stock`, `weekly`) |
| 초안 | `docs/start/` |
| 화면 | `src/app/`, `src/components/` (`ui/` 는 shadcn/ui) |
| 글 읽기, 목록·그래프 계산 | `src/lib/` |
| 분류의 이름·주소·메뉴 순서 | `src/lib/categories.ts` |
| 글 → JSON, 사이트맵, RSS, robots 생성 | `scripts/generate*.ts` |
| 글 검사 규칙 | `scripts/validateContent.ts` |
| 투자 역사 그래프의 값 | `data/timeline/series.json` (커밋한 파일. 빌드해도 바뀌지 않는다) |
| 광고가 나오는 자리 | `src/lib/ads.ts` (애드센스의 자동 광고 설정은 다른 사이트와 함께 쓰므로 여기서 정한다) |
| 응답 머리글, 옛 주소를 새 주소로 넘기기 | `cloudflare/_headers`, `cloudflare/_redirects` (`next.config.ts` 의 headers·redirects 는 정적 내보내기에 듣지 않는다) |
| 투자 역사 글을 쓰는 절차 | `.claude/skills/history-article/SKILL.md` |
| 투자 역사 글의 문장마다의 근거 | `docs/history-sources/{slug}.md` (사이트에는 나오지 않는다) |

## 개발 명령어

```bash
npm run dev              # 데이터를 만들고 개발 서버를 띄운다. 글을 고치면 다시 실행해야 반영된다
npm run build            # 데이터·사이트맵·RSS·robots 생성 → out/
npm run start            # out/ 미리보기 (포트 3000)
npm run check            # 타입 검사
npm run lint
npm test                 # vitest
npm run check:content    # 글 검사 (남은 마크다운 기호, 없는 그림, 큰 숫자, 퀴즈, 투자 역사)
npm run timeline:fetch   # 투자 역사 그래프의 값 새로 받기. series.json 과 sources.json 을 함께 커밋한다
                         # 받은 뒤 npm test 로 그래프의 사건 이름이 겹치지 않는지 본다
```

- **빌드는 타입 오류를 무시한다**(`ignoreBuildErrors`). 커밋하기 전에 `npm run check` 를 돌린다.
- **`check:content` 의 경고는 exit code 를 올리지 않는다.** 출력을 직접 읽는다.
- `main` 에 머지하면 `.github/workflows/deploy.yml` 이 Cloudflare Workers 에 배포한다.

## 규칙

- shadcn/ui 파일(`src/components/ui/`)은 손으로 고치지 않는다. `npx shadcn@latest add {component}` 로 더한다.
- 분류를 더하면 `src/lib/categories.ts` 에도 더한다. 빠뜨리면 메뉴와 목록에 나오지 않고 `check:content` 가 실패한다.
- 시리즈를 만들거나 이름을 바꾸면 `src/lib/series.ts` 의 한 줄 설명과 홈에서 먼저 보이는 목록도 고친다.
- 커밋은 한국어로 `[#이슈번호] type: 설명`. 자세한 것은 `.github/git-commit-instructions.md`.
- 파일은 모두 UTF-8 이다. 한글 파일을 만든 뒤 `file -I <파일>` 이 `charset=binary` 면 다시 쓴다.

## 글 쓰는 순서

1. `docs/start/` 에 기획(목차, 논의할 것)을 쓴다
2. `docs/start/{slug}/index.md` 에 초안을 쓴다. **`contents/` 에 바로 넣지 않는다**
3. 사용자가 리뷰를 마치면 `docs/merge_ready/{slug}/` 로 옮긴다
4. `contents/{category}/{slug}/` 로 옮기고 기획 문서는 지운다

## 콘텐츠 작성 규칙

Frontmatter 는 `title`, `description`, `date`, `update`(선택), `category`, `tags`, `series`(선택), `seriesOrder`(선택. 같은 날 올린 시리즈 글의 순서), `figure`, `figureNote` 다.

- **이모지를 쓰지 않는다**(본문, 표, 다이어그램, 퀴즈 모두).
- 참고 자료 바로 앞의 마지막 섹션 제목은 "정리"가 아니라 **"마무리"** 다.
- 가장 위 제목(`#` 또는 `##`)마다 구역이 되고, 셋 이상이면 차례가 나온다. 첫 제목보다 앞에 쓴 글이 머리말이다.
- 글의 결론 한 줄은 머리말에 `> **결론**` 처럼 통째로 굵게 쓴 인용문으로 적는다.
- `**1.75%**까지` 처럼 강조가 문장부호로 끝나고 조사가 붙으면 별표가 그대로 보인다. 조사까지 강조한다: `**1.75%까지**`

### 다이어그램 형식

ASCII art 를 쓰지 않는다. 항상 Mermaid 코드 블록을 쓴다.

- 라벨에 `%`, `/`, `(`, `)` 가 있으면 쌍따옴표로 감싼다. `~` 는 `-` 로 바꾼다. 쌍따옴표 안에서는 `<br/>` 이 듣지 않는다: `A["주식 포트폴리오 (80-85%)"]`
- 본문 폭을 넘으면 간격을 좁히고, 그래도 넘으면 `LR` 과 `TD` 를 바꾼다. 폰에서는 `graph LR` 이 세로가 되므로 본문에서 "오른쪽 상자"처럼 방향으로 가리키지 않는다.

### 목록의 큰 숫자 (figure)

```yaml
figure: "9.9%"
figureNote: "비과세 한도를 넘긴 순이익에 붙는 세율. 일반 계좌는 15.4%다."
```

- **본문에 있는 숫자만 쓴다.** 제목이 던진 질문에 답하는 숫자를 고른다
- `figure` 는 숫자(7글자까지)와 단위(5글자까지) 하나다. 큰 수는 만·억·조로 줄인다: `1,500만 원`, `3~5%`
- 오르내린 값에는 부호를 붙인다. `+` 는 빨강, `−`(하이픈이 아닌 U+2212)는 파랑으로 나온다
- `figureNote` 는 60글자까지, 제목을 되풀이하지 않는다
- `weekly/` 와 `history/` 글에는 적지 않는다. 저절로 만든다

### HTML 본문 임베드 (선택)

누르는 도구나 그래프가 많은 글은 글 폴더에 온전한 HTML 문서 `blog.html` 을 두고, `index.md` 본문에 `<!-- blog html -->` 를 자기 줄에 단독으로 넣는다. 표본은 `contents/etc/stock-interest-rate-exchange-rate-reading-guide/`.

- CSS·JS 는 안에 넣고 외부 글꼴을 부르지 않는다. 글꼴은 `var(--font-sans, 대체글꼴)` 로 받는다
- 제목·날짜·태그·차례는 넣지 않는다. `id` 가 붙은 `h2`/`h3` 가 블로그 차례에 오른다
- `<html data-theme="light|dark">` 두 값에 `color-scheme` 과 자기 색을 정한다. `html[data-framed]` 일 때는 배경을 비우고 블로그 색(`--blog-background`, `--blog-foreground`, `--blog-muted`, `--blog-muted-foreground`, `--blog-border`, `--blog-up`, `--blog-down`)을 쓴다
- `html`/`body` 에 `height:100%` 나 `vh` 를 쓰지 않는다. 높이 자동 맞춤이 깨진다
- 글 중간의 광고는 `body` 바로 아래 구역과 구역 사이에 들어간다. 구역을 다른 태그로 한 번 더 감싸면 자리를 찾지 못해 글 아래에 나온다
- `next dev` 는 임베드를 서빙하지 않는다. `npm run build && npm run start` 로 확인한다

### 퀴즈 (선택)

본문에 ` ```quiz ` 코드펜스를 열고 YAML 로 적는다. 표본은 `contents/etc/year-end-tax-settlement-preparation-guide/index.md` 의 10장.

| 유형 | 필수 필드 | 비고 |
|------|----------|------|
| `mcq` | `q`, `choices`, `answer`, `explain` | `answer` 는 0부터 세는 정답 번호 |
| `ox` | `q`, `answer`, `explain` | `answer` 는 `true`/`false` |
| `case` | `q`, `given`, `choices`, `answer`, `explain` | `given` 은 조건 문자열 배열 |
| `blank` | `q`, `answer`, `explain` | 빈칸은 `___`. `answer` 는 허용 답 배열 |

- 퀴즈 화면(`/quiz/`)에서는 본문 없이 한 문제씩 푼다. 글의 첫 태그가 그 화면의 이름이 되니 글의 주제를 첫 태그로 둔다
- 화면의 보기 번호는 1부터다. `explain` 에서 보기를 가리킬 때는 화면 번호를 쓴다
- `explain` 의 맨 끝에 근거 절("(4.1절)")을 적고, 문자열은 큰따옴표를 쓴다. 퀴즈 화면에서는 맨 끝의 이 괄호를 뺀다
- 세트당 10문항쯤, 네 유형을 섞고 `참고` 섹션 바로 앞에 둔다. 섹션 번호가 밀리면 본문의 참조를 고친다
- **본문에 근거가 있는 것만 묻는다.** `mcq`·`case` 는 4지선다로 하고, 오답은 본문을 대충 읽으면 고를 만한 것으로 만든다
- 정답 위치와 `ox` 의 참·거짓을 고르게 나누고, 한 문항의 보기 길이를 비슷하게 맞춘다
- **`blank` 정답이 다른 문항의 `q`·`choices`·`given` 에 나오면 안 된다.** 전 문항이 한 화면에 보인다. 검사는 글자가 같은 것만 잡으므로(대소문자·공백 무시) 뜻으로 드러나는 것은 세트 전체를 읽으며 직접 본다

## 화면 디자인

이름은 "시세표"다.

- 색은 `src/app/globals.css` 의 변수로만 정한다. `text-gray-500` 같은 Tailwind 기본색을 쓰면 어두운 화면에서 어긋난다. `bg-primary/90` 같은 투명도 표기는 듣지 않는다
- 오른 값은 `up`(빨강), 내린 값은 `down`(파랑)이다. 두 색은 오르내림에만 쓴다
- 글꼴은 IBM Plex Sans KR 400·600·700. 큰 숫자만 `font-number` 를 쓴다
- 본문 폭과 좌우 여백은 `mx-auto w-full max-w-page px-gutter` 로 맞춘다
- `.article-text` 규칙은 Tailwind 클래스보다 우선한다. 본문 안에 넣는 컴포넌트와 겹치지 않는지 본다
- 그래프의 선은 `--chart-1`~`--chart-4` 를 쓴다. 색각 이상까지 검사한 한 벌이라 하나만 바꾸지 않는다
- 목록처럼 링크가 많은 곳은 `prefetch={false}` 를 준다
