'use client';

import { useMemo, type ReactNode } from 'react';
import {
  buildScale,
  fullView,
  gridLines,
  isCompact,
  MIN_MONTHS,
  monthName,
  placeEvents,
  sliceLine,
  toLine,
  visibleSpan,
  yearTicks,
  type ChartEvent,
  type Line,
  type Scale,
  type TimelineChart,
  type View,
} from '@/lib/timeline-chart';
import { COMPACT_LABEL, LABEL, LABEL_INSET, type LabelPlace, type Size } from '@/lib/timeline-view';
import { cn } from '@/lib/utils';
import { TONE_CLASS } from './tone';
import { useChartZoom } from './use-chart-zoom';

/**
 * 화면 폭을 재기 전(정적 HTML)에 이름표 자리를 잡는 그래프의 크기(px). 아래 클래스에서 정한 높이와 맞춘다.
 * 폭은 그 모양에서 가장 좁을 때의 것이다. 넓어지면 이름표 사이가 벌어지기만 한다.
 */
const NARROW: Size = { width: 288, height: 300 };
const WIDE: Size = { width: 1000, height: 632 };

/** SVG 안에서 쓰는 눈금 수. 정수로 반올림해도 선이 계단져 보이지 않는다 */
const UNITS = { x: 10000, y: 5000 };

interface HistoryChartProps {
  chart: TimelineChart;
  /** 그래프 왼쪽 위의 빈 곳에 놓는 제목. 확대하면 선과 겹쳐 숨긴다 */
  children: ReactNode;
}

/** S&P 500 위에 사건의 구간과 이름을 모두 적은 그래프. 확대하고 옮길 수 있고, 이름을 누르면 표의 그 줄로 간다 */
export function HistoryChart({ chart, children }: HistoryChartProps) {
  const { start, last, events } = chart;
  const line = useMemo(() => toLine(chart), [chart]);
  const { view, size, places, wheelRef, areaRef, plotRef, hint, isFull, zoomIn, zoomOut, reset, handlers } = useChartZoom(
    line,
    events,
    WIDE,
  );
  const initial = useMemo(() => {
    const full = fullView(line);
    return { narrow: placeEvents(line, events, full, NARROW), wide: placeEvents(line, events, full, WIDE) };
  }, [line, events]);

  const plot = size ?? WIDE;
  const scale = buildScale(line, view, plot);
  const period = [view.from, view.to].map((at) => monthName(start, at));

  return (
    <section>
      <div ref={wheelRef} className="relative wide:h-[740px]">
        <div
          className={cn(
            'px-gutter pt-7 wide:absolute wide:left-0 wide:top-0 wide:z-[1] wide:pt-12 wide:transition-opacity',
            !isFull && 'wide:pointer-events-none wide:opacity-0',
          )}
        >
          {children}
        </div>

        <div className="px-gutter wide:absolute wide:inset-0">
          <div
            ref={areaRef}
            role="group"
            aria-label="S&P 500 그래프. 더하기와 빼기 키로 확대하고 축소하고, 왼쪽과 오른쪽 화살표 키로 옮긴다"
            tabIndex={0}
            {...handlers}
            className={cn('relative h-[400px] touch-pan-y select-none wide:h-full', !isFull && 'cursor-grab active:cursor-grabbing')}
          >
            <div ref={plotRef} className="absolute inset-x-0 bottom-11 top-14 border-b border-foreground text-[13px] wide:top-16">
              {gridLines(scale, isFull).map(({ label, left, top }) => (
                <div key={label} style={{ left: percent(left), top: percent(top) }} className="absolute right-0 border-t">
                  <span className="absolute bottom-0.5 left-0 text-faint">{label}</span>
                </div>
              ))}

              <svg
                viewBox={`0 0 ${UNITS.x} ${UNITS.y}`}
                preserveAspectRatio="none"
                role="img"
                aria-label={`${period[0]}부터 ${period[1]}까지 S&P 500 월별 지수, 로그 눈금`}
                className="pointer-events-none absolute inset-0 size-full overflow-visible"
              >
                <g fill="none" strokeLinejoin="round" strokeLinecap="round">
                  <path d={toPath(line, view, scale)} stroke="var(--foreground)" strokeWidth="1.75" vectorEffect="non-scaling-stroke" />
                  {events.map((event) => {
                    const span = visibleSpan(line, event, view);
                    return (
                      span && (
                        <path
                          key={event.slug}
                          d={toPath(line, span, scale)}
                          stroke={`var(--${event.move.tone})`}
                          className="[stroke-width:3.5] wide:[stroke-width:5]"
                          vectorEffect="non-scaling-stroke"
                        />
                      )
                    );
                  })}
                </g>
              </svg>

              {places ? (
                <Labels events={events} places={places} compact={isCompact(plot.width)} />
              ) : (
                <>
                  <Labels events={events} places={initial.narrow} compact className="wide:hidden" />
                  <Labels events={events} places={initial.wide} className="max-wide:hidden" />
                </>
              )}

              {view.to >= line.at[line.at.length - 1] - 0.01 && (
                <p className="pointer-events-none absolute bottom-[calc(100%+8px)] right-0 text-right leading-[1.35] text-muted-foreground">
                  {last.month}
                  <br />
                  {last.value}
                </p>
              )}

              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[calc(100%+6px)] text-muted-foreground">
                {yearTicks(start, view, isFull, plot.width).map(({ label, left }) => {
                  const x = left * plot.width;
                  // 양 끝의 연도는 그래프 밖으로 나가지 않게 왼쪽에 맞추거나 뺀다
                  if (x > plot.width - 16) return null;
                  return (
                    <span key={label} style={{ left: percent(left) }} className={cn('absolute', x > 16 && '-translate-x-1/2')}>
                      {label}
                    </span>
                  );
                })}
              </div>
            </div>

            <p
              className={cn(
                'pointer-events-none absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 whitespace-nowrap bg-primary px-5 py-3 font-semibold text-primary-foreground transition-opacity',
                !hint && 'opacity-0',
              )}
            >
              {hint}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 px-gutter pt-3">
        <ZoomButton onClick={zoomIn} disabled={view.to - view.from <= MIN_MONTHS + 0.01} label="확대">
          <span className="text-xl leading-none">+</span>
        </ZoomButton>
        <ZoomButton onClick={zoomOut} disabled={isFull} label="축소">
          <span className="text-xl leading-none">−</span>
        </ZoomButton>
        <ZoomButton onClick={reset} disabled={isFull}>
          전체
        </ZoomButton>
        <p className="ml-auto text-[15px] text-muted-foreground">
          {period[0]} – {period[1]}
        </p>
      </div>
    </section>
  );
}

function percent(share: number): string {
  return `${Math.round(share * 10000) / 100}%`;
}

/** 보이는 부분의 선을 잇는 SVG 경로. 정적 HTML 이 커지지 않게 앞 점과의 차이를 정수로 적는다 */
function toPath(line: Line, span: View, { x, y }: Scale): string {
  const points = sliceLine(line, span).map(([at, log]) => [Math.round(x(at) * UNITS.x), Math.round(y(log) * UNITS.y)]);
  return points
    .map(([left, top], index) => (index === 0 ? `M${left} ${top}` : `l${left - points[index - 1][0]} ${top - points[index - 1][1]}`))
    .join('');
}

/** 점에서 보아 이름표를 어디에 맞추는가. 가운데에 둘 때는 그래프 밖으로 나가지 않게 막는다 */
function alignLabel({ left, side }: LabelPlace, { width }: Size) {
  switch (side) {
    case 'center':
      return { left: `clamp(${width / 2}px, ${left}%, 100% - ${width / 2}px)`, transform: 'translateX(-50%)', textAlign: 'center' } as const;
    case 'left':
      return { left: `calc(${left}% + ${LABEL_INSET}px)`, transform: 'translateX(-100%)', textAlign: 'right' } as const;
    case 'right':
      return { left: `calc(${left}% - ${LABEL_INSET}px)`, textAlign: 'left' } as const;
  }
}

interface LabelsProps {
  events: ChartEvent[];
  places: (LabelPlace | null)[];
  /** 좁은 화면의 작은 이름표 */
  compact?: boolean;
  className?: string;
}

function Labels({ events, places, compact = false, className }: LabelsProps) {
  return (
    <div className={className}>
      {events.map(({ slug, label, move }, index) => {
        const place = places[index];
        if (!place) return null;
        return (
          <div key={slug}>
            <div
              style={{ left: `${place.left}%`, top: `${place.leader.top}%`, height: `${place.leader.height}%` }}
              className="pointer-events-none absolute w-px bg-faint"
            />
            <a
              href={`#event-${slug}`}
              draggable={false}
              style={{ ...alignLabel(place, compact ? COMPACT_LABEL : LABEL), top: `${place.top}%` }}
              className={cn(
                'absolute whitespace-nowrap bg-background font-semibold decoration-2 underline-offset-[5px] hover:underline',
                compact ? 'text-xs leading-4' : 'text-sm leading-5',
              )}
            >
              {label}
              <span className={cn('block font-number', compact ? 'text-base leading-[18px]' : 'text-[21px] leading-[23px]', TONE_CLASS[move.tone])}>
                {move.text}
              </span>
            </a>
          </div>
        );
      })}
    </div>
  );
}

function ZoomButton({ label, ...props }: { label?: string; onClick: () => void; disabled: boolean; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="min-h-11 min-w-11 border border-faint px-3.5 text-[15px] font-semibold hover:border-foreground disabled:border-border disabled:text-faint"
      {...props}
    />
  );
}
