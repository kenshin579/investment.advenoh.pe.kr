import type { CSSProperties, ReactNode } from 'react';
import { buildMarketHistory, CHART_HEIGHT, linePath } from '@/lib/market-history';
import { LABEL, LABEL_INSET, placeLabels, type LabelPlace } from '@/lib/timeline-view';
import { TONE_CLASS } from './tone';
import type { Point, TimelineEvent } from './types';

/**
 * 이름표 자리를 잡을 때 쓰는 그래프의 크기(px). 아래 클래스에서 정한 크기와 맞춘다.
 * 이보다 좁은 화면에서는 그래프를 옆으로 민다.
 */
const NARROW = { width: 1100, height: 404 };
const WIDE = { width: 1100, height: 632 };

/** 가로 눈금선이 시작하는 자리. 선의 왼쪽은 비어 있어 거기까지는 긋지 않는다 */
const GRID_START = ['38%', '60%'];

/** 점에서 보아 이름표를 어디에 맞추는가. 가운데에 둘 때는 그래프 밖으로 나가지 않게 막는다 */
const ALIGN: Record<LabelPlace['side'], (left: string) => { left: string; shift: string; text: string }> = {
  center: (left) => ({ left: `clamp(${LABEL.width / 2}px, ${left}, 100% - ${LABEL.width / 2}px)`, shift: '-50%', text: 'center' }),
  left: (left) => ({ left: `calc(${left} + ${LABEL_INSET}px)`, shift: '-100%', text: 'right' }),
  right: (left) => ({ left: `calc(${left} - ${LABEL_INSET}px)`, shift: '0', text: 'left' }),
};

function placeStyle(prefix: '' | 'wide-', { left, side, top, leader }: LabelPlace) {
  const label = ALIGN[side](`${left}%`);
  return {
    [`--${prefix}tip`]: `${left}%`,
    [`--${prefix}line-top`]: `${leader.top}%`,
    [`--${prefix}line-height`]: `${leader.height}%`,
    [`--${prefix}left`]: label.left,
    [`--${prefix}shift`]: label.shift,
    [`--${prefix}align`]: label.text,
    [`--${prefix}top`]: `${top}%`,
  };
}

interface HistoryChartProps {
  events: TimelineEvent[];
  /** S&P 500 월별 지수 */
  series: Point[];
  /** 그래프 왼쪽 위의 빈 곳에 놓는 제목 */
  children: ReactNode;
}

/** S&P 500 위에 사건의 구간과 이름을 모두 적은 그래프. 이름을 누르면 표의 그 줄로 간다 */
export function HistoryChart({ events, series, children }: HistoryChartProps) {
  const { ys, grid, years, first, last, events: spans } = buildMarketHistory(series, events);
  const end = ys.length - 1;
  const places = placeLabels(ys, spans, NARROW);
  const widePlaces = placeLabels(ys, spans, WIDE);

  const pathOf = (tone: 'up' | 'down') =>
    spans
      .filter(({ figures }) => figures[0].tone === tone)
      .map(({ from, to }) => linePath(ys, from, to))
      .join('');

  return (
    // scroll-px 가 없으면 키보드로 고른 이름표가 화면 끝에 반쯤 잘린 채 남는다
    <section className="scroll-px-24 overflow-x-auto overflow-y-hidden overscroll-x-contain [container-type:inline-size]">
      <div className="relative min-h-[504px] min-w-[calc(1100px+2*theme(padding.gutter))] wide:h-[740px]">
        {/* 제목은 그래프와 함께 밀린다. 글자를 키워도 아래 선을 가리지 않게 자리를 남긴다 */}
        <div className="w-[100cqw] px-gutter pb-[300px] pt-7 wide:pb-0 wide:pt-12">{children}</div>

        <div className="pointer-events-none absolute inset-0 px-gutter">
          <div className="relative h-full">
            <div className="absolute inset-x-0 bottom-11 top-14 border-b border-foreground text-[13px] wide:top-16">
              {grid.map(({ label, bottom }, index) => (
                <div
                  key={label}
                  style={{ left: GRID_START[index], bottom: `${bottom}%` }}
                  className="absolute right-0 border-t"
                >
                  <span className="absolute bottom-0.5 left-0 text-faint">{label}</span>
                </div>
              ))}

              <svg
                viewBox={`0 0 ${end} ${CHART_HEIGHT}`}
                preserveAspectRatio="none"
                role="img"
                aria-label={`${first.month}부터 ${last.month}까지 S&P 500 월별 지수, 로그 눈금`}
                className="absolute inset-0 size-full overflow-visible"
              >
                <g fill="none" strokeLinejoin="round" strokeLinecap="round">
                  <path d={linePath(ys, 0, end)} stroke="var(--foreground)" strokeWidth="1.75" vectorEffect="non-scaling-stroke" />
                  <path d={pathOf('down')} stroke="var(--down)" strokeWidth="5" vectorEffect="non-scaling-stroke" />
                  <path d={pathOf('up')} stroke="var(--up)" strokeWidth="5" vectorEffect="non-scaling-stroke" />
                </g>
              </svg>

              {spans.map(({ slug, figures: [move] }, index) => (
                <div
                  key={slug}
                  style={{ ...placeStyle('', places[index]), ...placeStyle('wide-', widePlaces[index]) } as CSSProperties}
                >
                  <div className="absolute left-[var(--tip)] top-[var(--line-top)] h-[var(--line-height)] w-px bg-faint wide:left-[var(--wide-tip)] wide:top-[var(--wide-line-top)] wide:h-[var(--wide-line-height)]" />
                  <a
                    href={`#event-${slug}`}
                    className="pointer-events-auto absolute left-[var(--left)] top-[var(--top)] translate-x-[var(--shift)] whitespace-nowrap bg-background text-sm font-semibold leading-5 decoration-2 underline-offset-[5px] [text-align:var(--align)] hover:underline wide:left-[var(--wide-left)] wide:top-[var(--wide-top)] wide:translate-x-[var(--wide-shift)] wide:[text-align:var(--wide-align)]"
                  >
                    {events[index].label}
                    <span className={`block font-number text-[21px] leading-[23px] ${TONE_CLASS[move.tone]}`}>
                      {move.text}
                    </span>
                  </a>
                </div>
              ))}

              <p className="absolute bottom-[calc(100%+8px)] right-0 text-right leading-[1.35] text-muted-foreground">
                {last.month}
                <br />
                {last.value}
              </p>

              <div aria-hidden="true" className="absolute inset-x-0 top-[calc(100%+6px)] text-muted-foreground">
                {years.map(({ label, left }) => (
                  <span key={label} style={{ left: `${left}%` }} className={`absolute ${left > 0 ? '-translate-x-1/2' : ''}`}>
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
