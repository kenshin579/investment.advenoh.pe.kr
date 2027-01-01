'use client';

import { useState, type PointerEvent } from 'react';
import { chartScale, spreadLabels, type ChartLine, type EventChartData } from '@/lib/event-chart';
import { formatLongDay } from '@/lib/post-view';
import type { SeriesKey } from '@/components/timeline/types';

const COLOR: Partial<Record<SeriesKey, string>> = {
  sp500: 'var(--foreground)',
  nasdaq: 'var(--chart-1)',
  gold: 'var(--chart-2)',
  cpi: 'var(--chart-3)',
  kospi: 'var(--chart-4)',
  ust10y: 'var(--foreground)',
  policyRate: 'var(--faint)',
};

/** SVG 안에서 쓰는 세로 눈금 수. 정수로 반올림해도 선이 계단져 보이지 않는다 */
const HEIGHT = 1000;

/** 이름표 하나의 높이. 그래프 높이(216px)를 100으로 본 값이다 */
const LABEL_GAP = 9;

function dot(ym: string): string {
  return ym.replace('-', '.');
}

/** 사건 앞뒤로 지수·금·물가와 금리가 어떻게 움직였는지 그래프 두 개로 보여 준다 */
export function EventChart({ chart }: { chart: EventChartData }) {
  const { months, span, prices, rates, note } = chart;
  // 처음에는 사건의 끝 달 값을 보여 준다
  const [picked, setPicked] = useState(span[1]);

  // 금값이 정해져 있던 때와 금 자료가 아직 없는 때에는 금을 그리지 않는다
  const hasGold = prices.some(({ key }) => key === 'gold');

  const plot = { months, span, picked, onPick: setPicked };
  return (
    <figure className="has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-8 has-[:focus-visible]:outline-ring">
      <input
        type="range"
        min={0}
        max={months.length - 1}
        value={picked}
        onChange={(event) => setPicked(Number(event.target.value))}
        aria-label="값을 볼 달"
        aria-valuetext={[
          formatLongDay(months[picked]),
          ...[...prices, ...rates].map(({ label, values }) => `${label} ${values[picked] ?? '없음'}`),
        ].join(', ')}
        className="sr-only"
      />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(360px,100%),1fr))] gap-x-8 gap-y-9">
        <Plot {...plot} title={hasGold ? '지수, 금, 물가' : '지수, 물가'} lines={prices} digits={1} />
        <Plot {...plot} title="금리(연 %)" lines={rates} digits={2} fromZero />
      </div>
      <figcaption className="mt-3 max-w-[720px] text-[13px] leading-[1.6] text-muted-foreground">
        {note} 출처: Robert Shiller / datasets.io, FRED{hasGold && ', LBMA'}
      </figcaption>
    </figure>
  );
}

interface PlotProps {
  title: string;
  months: string[];
  span: [number, number];
  lines: ChartLine[];
  digits: number;
  fromZero?: boolean;
  picked: number;
  onPick: (index: number) => void;
}

function Plot({ title, months, span, lines, digits, fromZero, picked, onPick }: PlotProps) {
  const end = months.length - 1;
  const { low, high, ticks } = chartScale(lines, fromZero);
  const top = (value: number) => ((high - value) / (high - low)) * 100;
  const left = (index: number) => (index / end) * 100;
  const [from, to] = span;

  const names = lines.map(({ values }) => values.findLast((value) => value !== null) ?? low);
  const nameTops = spreadLabels(names.map(top), LABEL_GAP);

  const pick = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const index = Math.round(((event.clientX - box.left) / box.width) * end);
    onPick(Math.min(Math.max(index, 0), end));
  };

  return (
    <div className="min-w-0 border-t border-foreground pt-3">
      <p className="text-[15px] font-semibold leading-[1.4]">{title}</p>
      <dl className="mt-1 flex min-h-11 flex-wrap content-start gap-x-4 text-[13px] leading-[22px]">
        <div className="w-[76px] text-muted-foreground">
          <dt className="sr-only">달</dt>
          <dd>{dot(months[picked])}</dd>
        </div>
        {lines.map(({ key, label, values }) => (
          <div key={key} className="flex items-center gap-1.5">
            <dt className="flex items-center gap-1.5 text-muted-foreground">
              <span aria-hidden="true" style={{ backgroundColor: COLOR[key] }} className="h-[3px] w-3" />
              {label}
            </dt>
            <dd className="font-number text-base font-semibold leading-none">{values[picked]?.toFixed(digits) ?? '없음'}</dd>
          </div>
        ))}
      </dl>

      {/* 왼쪽은 눈금 글자, 오른쪽은 선의 이름이 들어갈 자리다 */}
      <div className="mt-4 pl-8 pr-[72px]">
        {/* 손가락으로 옆으로 밀면 달을 고르고, 위아래로 밀면 화면이 움직인다 */}
        <div onPointerMove={pick} onPointerDown={pick} className="relative h-[216px] touch-pan-y">
          <div
            style={{ left: `${left(from)}%`, width: `${left(to) - left(from)}%` }}
            className={`absolute inset-y-0 ${from === to ? 'border-l border-dashed border-faint' : 'bg-muted'}`}
          />
          {ticks.map((tick) => (
            <div key={tick} style={{ top: `${top(tick)}%` }} className="absolute -left-8 right-0 border-t">
              <span className="absolute bottom-0.5 left-0 text-xs leading-none text-faint">{tick}</span>
            </div>
          ))}
          <svg
            viewBox={`0 0 ${end} ${HEIGHT}`}
            preserveAspectRatio="none"
            role="img"
            aria-label={`${formatLongDay(months[0])}부터 ${formatLongDay(months[end])}까지 ${lines.map(({ label }) => label).join(', ')}`}
            className="absolute inset-0 size-full overflow-visible"
          >
            {lines.map(({ key, values }) => (
              <path
                key={key}
                d={brokenPath(values.map((value) => (value === null ? null : Math.round((top(value) / 100) * HEIGHT))))}
                fill="none"
                stroke={COLOR[key]}
                strokeWidth={key === 'sp500' ? 2.5 : 2}
                strokeLinejoin="round"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
          <div style={{ left: `${left(picked)}%` }} className="absolute inset-y-0 border-l border-foreground" />
          {lines.map(({ key, values }) => {
            const value = values[picked];
            if (value === null) return null;
            return (
              <span
                key={key}
                style={{ left: `${left(picked)}%`, top: `${top(value)}%`, backgroundColor: COLOR[key] }}
                className="absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-background"
              />
            );
          })}
          {lines.map(({ key, label }, index) => (
            <span
              key={key}
              aria-hidden="true"
              style={{ top: `${nameTops[index]}%` }}
              className="absolute left-[calc(100%+8px)] -translate-y-1/2 whitespace-nowrap text-[13px] leading-none"
            >
              {label}
            </span>
          ))}
        </div>
        <div aria-hidden="true" className="mt-2 flex justify-between text-xs text-muted-foreground">
          <span>{dot(months[0])}</span>
          <span>{from === to ? dot(months[from]) : `${dot(months[from])} – ${dot(months[to])}`}</span>
          <span>{dot(months[end])}</span>
        </div>
      </div>
    </div>
  );
}

/** 값이 없는 달에서 끊기는 선 */
function brokenPath(ys: (number | null)[]): string {
  return ys
    .map((y, index) => (y === null ? '' : `${index === 0 || ys[index - 1] === null ? 'M' : 'L'}${index} ${y}`))
    .join('');
}
