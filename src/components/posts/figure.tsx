import { FIGURE_SCALE, figureTone, splitFigure, type FigurePart } from '@/lib/post-view';

const SPACING: Record<FigurePart['kind'], string> = {
  number: 'ml-[0.14em]',
  percent: 'ml-[0.08em]',
  unit: 'ml-[0.27em] font-sans tracking-[-0.02em]',
};

const SIZE: Record<FigurePart['kind'], string | undefined> = {
  number: undefined,
  percent: `${FIGURE_SCALE.percent}em`,
  // 숫자를 작게 그리는 곳에서도 한글 단위는 읽힌다
  unit: `max(${FIGURE_SCALE.unit}em, 17px)`,
};

const TONE = { up: 'text-up', down: 'text-down' };

/** "1,500만 원" 을 큰 숫자와 작은 단위로 그린다. 글자 크기는 감싸는 쪽이 정한다 */
export function Figure({ value }: { value: string }) {
  const tone = figureTone(value);

  return (
    <span className={`whitespace-nowrap font-number font-semibold leading-none ${tone ? TONE[tone] : ''}`}>
      {splitFigure(value).map(({ kind, text }, index) => (
        <span
          key={index}
          className={index > 0 ? SPACING[kind] : undefined}
          style={{ fontSize: SIZE[kind] }}
        >
          {text}
        </span>
      ))}
    </span>
  );
}
