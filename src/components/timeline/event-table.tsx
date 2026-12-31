import Link from 'next/link';
import { buildEventTable, type TableCell } from '@/lib/timeline-view';
import { TONE_CLASS } from './tone';
import type { SeriesData, SeriesKey, TimelineEvent } from './types';

const CELL = 'border-b pb-3.5 pl-0 pt-3 align-top font-normal group-target:bg-accent split:pb-[18px] split:pt-4';

/** 좁은 화면에서는 옆으로 밀어도 왼쪽에 남는다. 밑으로 들어가는 숫자는 오른쪽 끝에서 흐려진다 */
const NAME_CELL =
  'sticky left-0 z-[1] bg-[linear-gradient(to_right,var(--background)_calc(100%-10px),transparent)] pl-gutter pr-2.5 group-target:bg-none split:static split:bg-none split:pl-0 split:pr-9 split:group-target:shadow-[-16px_0_0_var(--accent)]';

/** 옆으로 밀면 숫자가 잘리지 않게 칸의 왼쪽 끝에서 멈춘다. 맨 오른쪽 칸은 화면 끝에서 떨어뜨린다 */
const FIGURE_CELL =
  'snap-start pr-2.5 last:pr-gutter split:pr-4 split:last:pr-4 wide:pr-5 wide:last:pr-5 split:last:group-target:shadow-[16px_0_0_var(--accent)]';

interface EventTableProps {
  events: TimelineEvent[];
  series: Record<SeriesKey, SeriesData>;
}

/** 사건마다 여섯 지표가 얼마나 움직였는지 숫자와 막대로 견주는 표. 좁은 화면에서는 화면 끝까지 써서 옆으로 민다 */
export function EventTable({ events, series }: EventTableProps) {
  const { columns, rows } = buildEventTable(events, series);

  return (
    // relative 가 없으면 숨긴 열 이름이 이 칸을 벗어나 화면 전체가 옆으로 밀린다
    <div className="relative snap-x snap-mandatory scroll-pl-[calc(126px+theme(padding.gutter))] overflow-x-auto overscroll-x-contain split:overflow-visible split:px-gutter">
      <table className="w-full min-w-[720px] table-fixed border-separate border-spacing-0 border-t-2 border-foreground text-left">
        <colgroup>
          <col className="w-[calc(126px+theme(padding.gutter))] split:w-[31%]" />
          {columns.map(({ key }) => (
            <col key={key} />
          ))}
        </colgroup>
        <thead>
          <tr>
            <ColumnHead label="사건" />
            {columns.map(({ key, label, note }) => (
              <ColumnHead key={key} label={label} note={note} />
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ slug, name, period, summary, href, cells }) => (
            <tr key={slug} id={`event-${slug}`} className="group scroll-mt-4 split:scroll-mt-16">
              <th scope="row" className={`${CELL} ${NAME_CELL}`}>
                <div className="flex flex-col-reverse split:flex-row split:flex-wrap split:items-baseline split:gap-x-2.5">
                  <Link
                    href={href}
                    prefetch={false}
                    className="text-[17px] font-bold leading-[26px] tracking-[-0.02em] decoration-2 underline-offset-[5px] hover:underline split:text-[19px] split:leading-[30px]"
                  >
                    {name}
                  </Link>
                  <span className="text-[13px] leading-[18px] text-muted-foreground split:text-sm">{period}</span>
                </div>
                <p className="mt-0.5 text-[15px] leading-[1.5] text-muted-foreground max-split:hidden">{summary}</p>
              </th>
              {cells.map((cell) => (
                <td key={cell.label} className={`${CELL} ${FIGURE_CELL}`}>
                  <Cell {...cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** 열 이름. 좁은 화면에서는 칸마다 적으므로 화면 낭독기에만 들리게 한다 */
function ColumnHead({ label, note }: { label: string; note?: string }) {
  return (
    <th
      scope="col"
      className="p-0 align-top leading-[1.4] split:sticky split:top-0 split:z-[2] split:border-b split:border-foreground split:bg-background split:py-2.5 split:pr-4 wide:pr-5"
    >
      <span className="block font-semibold max-split:sr-only">{label}</span>
      {note && <span className="block text-[13px] font-normal text-muted-foreground max-split:sr-only">{note}</span>}
    </th>
  );
}

function Cell({ label, text, tone, bar }: TableCell) {
  return (
    <>
      <span aria-hidden="true" className="block text-[13px] leading-[18px] text-muted-foreground split:hidden">
        {label}
      </span>
      {tone === 'note' ? (
        <span className="block text-[15px] leading-[26px] text-muted-foreground split:leading-7">{text}</span>
      ) : (
        <span
          className={`block whitespace-nowrap font-number text-[22px] font-semibold leading-[26px] split:leading-7 wide:text-[25px] ${TONE_CLASS[tone]}`}
        >
          {text}
        </span>
      )}
      {bar > 0 && (
        <span
          aria-hidden="true"
          style={{ width: `${bar}%` }}
          className={`mt-1.5 block h-3 min-w-0.5 bg-current split:h-3.5 ${TONE_CLASS[tone]}`}
        />
      )}
    </>
  );
}
