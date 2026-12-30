import type { TocItem } from '@/lib/post-document';

/** 제목 길이에 맞춘 칸의 최소 폭(px). 용어집의 "ㄱ" 부터 마흔 글자 제목까지 있다 */
function columnWidth(items: TocItem[]): number {
  const longest = Math.max(...items.map(({ title }) => title.length));
  if (longest <= 3) return 44;
  // 폰에서도 두 칸이 들어간다
  if (longest <= 13) return 150;
  return 290;
}

export function ArticleToc({ items }: { items: TocItem[] }) {
  return (
    <nav aria-label="차례">
      <ol
        style={{ gridTemplateColumns: `repeat(auto-fill, minmax(min(${columnWidth(items)}px, 100%), 1fr))` }}
        className="-mt-2.5 grid gap-x-4"
      >
        {items.map(({ id, title }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className="flex min-h-11 items-center py-1.5 font-semibold leading-[1.4] decoration-2 underline-offset-[5px] hover:underline"
            >
              {title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
