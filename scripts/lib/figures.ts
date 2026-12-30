/**
 * 목록에서 글 앞에 크게 보이는 숫자(figure)와 그 설명(figureNote).
 *
 * 글 대부분은 frontmatter 에 손으로 적는다. 주간 정리와 투자 역사는 자료에서 만들 수 있어 적지 않는다.
 */
import { formatChange } from '../../src/lib/market-history';
import { parseWeek } from '../../src/lib/weekly';
import type { TimelineEvent } from './timeline/buildEvents';

interface PostWithFigure {
  slug: string;
  categories: string[];
  figure?: string;
  figureNote?: string;
}

/** 자료에서 숫자를 만드는 분류. 이 글들은 frontmatter 에 숫자가 없어도 된다 */
export const DERIVED_CATEGORIES = ['weekly', 'history'];

/** 주간 정리는 "8월 2주", 투자 역사는 사건 동안 S&P 500 이 움직인 폭을 넣는다 */
export function fillDerivedFigures(posts: PostWithFigure[], events: TimelineEvent[]): void {
  const eventBySlug = new Map(events.map((event) => [event.slug, event]));

  for (const post of posts) {
    const week = post.categories[0]?.toLowerCase() === 'weekly' ? parseWeek(post.slug) : null;
    if (week) post.figure = `${week.month}월 ${week.week}주`;

    const event = eventBySlug.get(post.slug);
    if (event && event.indicators.sp500.kind === 'change') {
      post.figure = formatChange(event.indicators.sp500.value);
      post.figureNote = event.summary;
    }
  }
}

export interface FigureProblem {
  rule: string;
  detail: string;
  severity: 'error' | 'warn';
}

/** 숫자 자리의 폭이 290px 이라 이보다 길면 제목을 밀어낸다 */
const MAX_NUMBER = 7;
const MAX_UNIT = 5;
const MAX_NOTE = 60;

/** 숫자(또는 3~5 같은 범위)와 단위 하나. "9.9%", "1,500만 원", "23:30 개장" */
const FIGURE_SHAPE = /^([+−]?\d[\d.,]*(?:[~:]\d[\d.,]*)?)\s?(\D+)$/;

export function checkFigure(figure: string | undefined, note: string | undefined): FigureProblem[] {
  if (figure === undefined && note === undefined) {
    return [
      {
        rule: '큰 숫자 없음',
        detail: 'frontmatter 에 figure 와 figureNote 를 적을 것. 없으면 목록에 숫자 대신 분류 이름이 나온다',
        severity: 'warn',
      },
    ];
  }
  if (!figure || !note) {
    return [{ rule: '큰 숫자의 짝이 없음', detail: 'figure 와 figureNote 는 함께 적는다', severity: 'error' }];
  }

  const problems: FigureProblem[] = [];
  const shape = figure.match(FIGURE_SHAPE);
  if (!shape) {
    problems.push({
      rule: '큰 숫자 모양',
      detail: `"${figure}": 숫자와 단위 하나로 적을 것. 예: 9.9%, 1,500만 원, 3~5%`,
      severity: 'error',
    });
  } else if (shape[1].length > MAX_NUMBER || shape[2].length > MAX_UNIT) {
    problems.push({
      rule: '큰 숫자가 김',
      detail: `"${figure}": 숫자는 ${MAX_NUMBER}글자, 단위는 ${MAX_UNIT}글자까지. 큰 수는 만·억·조로 줄일 것`,
      severity: 'error',
    });
  }
  if (note.length > MAX_NOTE) {
    problems.push({
      rule: '숫자 설명이 김',
      detail: `${note.length}글자다. ${MAX_NOTE}글자까지 쓴다: "${note}"`,
      severity: 'error',
    });
  }
  return problems;
}
