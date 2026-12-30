import { describe, expect, it } from 'vitest';
import type { TimelineEvent } from './timeline/buildEvents';
import { checkFigure, fillDerivedFigures } from './figures';

const rules = (figure?: string, note?: string) => checkFigure(figure, note).map((p) => p.rule);
const NOTE = '비과세 한도를 넘긴 순이익에 붙는 세율.';

describe('checkFigure', () => {
  it.each(['9.9%', '1,500만 원', '9조 달러', '3~5%', '8~12%', '23:30 개장', '10:1 분할', '17가지'])(
    '%s 는 통과한다',
    (figure) => {
      expect(rules(figure, NOTE)).toEqual([]);
    },
  );

  it('둘 다 없으면 경고만 한다', () => {
    expect(checkFigure(undefined, undefined)).toMatchObject([{ severity: 'warn' }]);
  });

  it('하나만 있으면 잡는다', () => {
    expect(rules('9.9%', undefined)).toEqual(['큰 숫자의 짝이 없음']);
    expect(rules(undefined, NOTE)).toEqual(['큰 숫자의 짝이 없음']);
  });

  it('숫자로 시작하지 않거나 단위가 둘이면 잡는다', () => {
    expect(rules('약 10%', NOTE)).toEqual(['큰 숫자 모양']);
    expect(rules('6시간 30분', NOTE)).toEqual(['큰 숫자 모양']);
    expect(rules('2025', NOTE)).toEqual(['큰 숫자 모양']);
  });

  it('길면 잡는다', () => {
    expect(rules('15,000,000원', NOTE)).toEqual(['큰 숫자가 김']);
    expect(rules('3개', '가'.repeat(61))).toEqual(['숫자 설명이 김']);
  });
});

describe('fillDerivedFigures', () => {
  it('주간 정리는 폴더 이름에서, 투자 역사는 사건에서 만들고 나머지는 그대로 둔다', () => {
    const posts = [
      { slug: '2025-aug-week2-weekly-stock-summary', categories: ['Weekly'] },
      { slug: '2008-financial-crisis', categories: ['History'] },
      { slug: 'isa-basics', categories: ['Etc'], figure: '9.9%', figureNote: NOTE },
    ];
    const event = {
      slug: '2008-financial-crisis',
      summary: '신용이 얼어붙었다.',
      indicators: { sp500: { kind: 'change', value: -56.8 } },
    } as unknown as TimelineEvent;

    fillDerivedFigures(posts, [event]);

    expect(posts).toEqual([
      { slug: '2025-aug-week2-weekly-stock-summary', categories: ['Weekly'], figure: '8월 2주' },
      { slug: '2008-financial-crisis', categories: ['History'], figure: '−56.8%', figureNote: '신용이 얼어붙었다.' },
      { slug: 'isa-basics', categories: ['Etc'], figure: '9.9%', figureNote: NOTE },
    ]);
  });
});
