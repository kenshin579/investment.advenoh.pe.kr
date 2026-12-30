'use client';

import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import Link from 'next/link';
import {
  CHART_HEIGHT,
  clearHeight,
  linePath,
  type EventFigure,
  type MarketHistory as MarketHistoryData,
} from '@/lib/market-history';
import { scrollToCenter } from '@/lib/utils';

/** 처음 보여 줄 사건 */
const FIRST_EVENT = '2008-financial-crisis';

/** 이름표의 절반 폭(px). 가장 긴 이름과 숫자가 들어가는 크기다 */
const CHIP_HALF = 84;

/** 그래프 폭을 재기 전에 쓰는 값. 정적 HTML 은 화면 폭을 모른다 */
const DEFAULT_WIDTH = 1264;

/** 가로 눈금선이 시작하는 자리. 넓은 화면에서 제목과 겹치지 않게 오른쪽만 긋는다 */
const GRID_START = ['55%', '78%'];

const TONE: Record<EventFigure['tone'], string> = {
  up: 'text-up',
  down: 'text-down',
  flat: '',
  note: 'text-muted-foreground',
};

/** S&P 500 그래프에서 사건을 고르면 그때의 숫자를 보여 준다. children 은 그래프 위에 얹는 제목이다 */
export function MarketHistory({ history, children }: { history: MarketHistoryData; children: ReactNode }) {
  const { ys, events, grid, years, first, last } = history;
  const [slug, setSlug] = useState(FIRST_EVENT);
  const event = events.find((item) => item.slug === slug) ?? events[0];
  const move = event.figures[0];

  const end = ys.length - 1;
  const markX = event.mark / end;

  const line = useMemo(() => linePath(ys, 0, end), [ys, end]);
  const drops = useMemo(
    () =>
      events
        .filter((item) => item.figures[0].tone === 'down')
        .map((item) => linePath(ys, item.from, item.to))
        .join(''),
    [ys, events],
  );

  const chartRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(DEFAULT_WIDTH);
  useEffect(() => {
    const chart = chartRef.current;
    if (!chart) return;
    const observer = new ResizeObserver(() => setWidth(chart.clientWidth));
    observer.observe(chart);
    return () => observer.disconnect();
  }, []);

  const chipHalf = CHIP_HALF / width;
  const chipX = Math.min(Math.max(markX, chipHalf), 1 - chipHalf);
  const chipBottom = clearHeight(ys, chipX, chipHalf);
  // 오른쪽 사건은 세로줄이 아래의 숫자 판을 가로지르지 않게 판 위에서 멈춘다. 판은 36.4%까지 올라온다
  const crossStart = markX > 0.6 ? 39 : 0;

  const stripRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const strip = stripRef.current;
    const picked = strip?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (strip && picked) scrollToCenter(strip, picked);
  }, [slug]);

  return (
    <>
      <section className="relative wide:h-[764px]">
        <div className="relative z-[1] pt-7 wide:absolute wide:left-0 wide:top-11 wide:w-[47vw] wide:max-w-[660px] wide:pt-0">
          {children}
        </div>

        <div className="relative h-[clamp(332px,42vw,460px)] wide:absolute wide:inset-0 wide:h-auto">
          <div ref={chartRef} className="absolute inset-x-0 bottom-11 top-14 border-b border-foreground text-[13px]">
            {grid.map(({ label, bottom }, index) => (
              <div
                key={label}
                style={{ bottom: `${bottom}%`, '--start': GRID_START[index] } as CSSProperties}
                className="absolute left-0 right-0 border-t wide:left-[var(--start)]"
              >
                <span className="absolute bottom-0.5 left-0 z-[1] bg-background pr-1.5 text-faint wide:left-auto wide:right-0 wide:pl-1.5 wide:pr-0">
                  {label}
                </span>
              </div>
            ))}

            <svg
              viewBox={`0 0 ${end} ${CHART_HEIGHT}`}
              preserveAspectRatio="none"
              role="img"
              aria-label={`${first.month}부터 ${last.month}까지 S&P 500 월별 지수, 로그 눈금`}
              className="draw-line absolute inset-0 size-full overflow-visible"
            >
              <g fill="none" strokeLinejoin="round" strokeLinecap="round">
                <path d={line} stroke="var(--foreground)" strokeWidth="1.75" vectorEffect="non-scaling-stroke" />
                <path d={drops} stroke="var(--down)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
                <path
                  d={linePath(ys, event.from, event.to)}
                  stroke="currentColor"
                  strokeWidth="6"
                  vectorEffect="non-scaling-stroke"
                  className={TONE[move.tone]}
                />
              </g>
            </svg>

            <div
              style={
                {
                  left: `${markX * 100}%`,
                  '--height': `${100 - (ys[event.mark] / CHART_HEIGHT) * 100}%`,
                  '--wide-start': `${crossStart}%`,
                  '--wide-height': `calc(${chipBottom - crossStart}% + 6px)`,
                } as CSSProperties
              }
              className="absolute bottom-0 h-[var(--height)] border-l border-dashed border-faint wide:bottom-[var(--wide-start)] wide:h-[var(--wide-height)]"
            />
            <p
              style={{ left: `${chipX * 100}%`, bottom: `${chipBottom}%` }}
              className="absolute mb-3 -translate-x-1/2 whitespace-nowrap text-[15px] font-semibold leading-[1.3] max-wide:hidden"
            >
              {event.name} <span className={`font-number text-lg leading-none ${TONE[move.tone]}`}>{move.text}</span>
            </p>

            {/* 고른 사건이 끝에 있으면 이름표와 겹치므로 그쪽 설명을 뺀다 */}
            {event.mark > 120 && (
              <p className="absolute bottom-[12%] left-0 leading-[1.35] text-muted-foreground max-wide:hidden">
                {first.month}
                <br />
                {first.value}
              </p>
            )}
            {event.mark < end - 120 && (
              <p className="absolute right-0 top-[17%] text-right leading-[1.35] text-muted-foreground max-wide:hidden">
                {last.month}
                <br />
                {last.value}
              </p>
            )}

            <div aria-hidden="true" className="absolute inset-x-0 top-[calc(100%+6px)] text-muted-foreground">
              {years.map(({ label, left }, index) => (
                <span
                  key={label}
                  style={{ left: `${left}%` }}
                  className={`absolute ${left > 0 ? '-translate-x-1/2' : ''} ${
                    // 아주 좁은 화면에서는 둘째 연도가 첫 연도에 닿는다
                    index === 1 ? 'max-[359px]:hidden' : ''
                  }`}
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div
          aria-live="polite"
          className="pb-7 pt-6 [container-type:inline-size] wide:absolute wide:bottom-[62px] wide:right-0 wide:z-[1] wide:w-[36vw] wide:max-w-[476px] wide:p-0"
        >
          <div className="flex flex-wrap items-baseline gap-x-3">
            <h2 className="text-2xl font-bold leading-[1.6] tracking-[-0.02em]">{event.name}</h2>
            <span className="text-[15px] text-muted-foreground">{event.period}</span>
            {/* 사건을 고를 때마다 글을 미리 받으면 데이터를 많이 쓴다 */}
            <Link
              href={event.href}
              prefetch={false}
              aria-label={`${event.name} 글 읽기`}
              className="-my-[11px] ml-auto inline-block py-[11px] text-[15px] font-semibold underline underline-offset-[5px] hover:decoration-2"
            >
              글 읽기
            </Link>
          </div>
          <p className="mt-1 text-[15px] leading-[1.55] text-muted-foreground">{event.summary}</p>
          <dl className="mt-3.5 grid grid-cols-3 gap-x-4 gap-y-2.5">
            {event.figures.map(({ label, text, tone }) => (
              <div key={label} className="min-w-0 border-t border-foreground pt-[7px]">
                <dt className="text-[13px] leading-[1.3] text-muted-foreground">{label}</dt>
                <dd
                  className={`flex min-h-[34px] items-center ${TONE[tone]} ${
                    tone === 'note'
                      ? 'text-[13px] leading-[1.3]'
                      : 'whitespace-nowrap font-number text-[clamp(22px,7cqw,29px)] font-semibold leading-none'
                  }`}
                >
                  {text}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div ref={stripRef} role="group" aria-label="사건 고르기" className="flex justify-between overflow-x-auto border-y">
        {events.map((item) => {
          const picked = item === event;
          return (
            <button
              key={item.slug}
              type="button"
              aria-pressed={picked}
              onClick={() => setSlug(item.slug)}
              className={`min-h-[66px] shrink-0 whitespace-nowrap px-[9px] py-2 text-left leading-[1.4] ${
                picked ? 'bg-primary text-primary-foreground' : 'hover:bg-accent'
              }`}
            >
              <span className="block text-[13px]">{item.year}</span>
              <span className="block text-sm font-semibold">{item.name}</span>
            </button>
          );
        })}
      </div>
      <p className="mt-2.5 text-[13px] text-muted-foreground">
        로그 눈금. 오른 값은 빨강, 내린 값은 파랑. 출처: Robert Shiller / datasets.io, FRED, LBMA
      </p>
    </>
  );
}
