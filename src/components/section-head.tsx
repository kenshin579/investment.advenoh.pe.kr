import Link from 'next/link';

interface SectionHeadProps {
  title: string;
  more?: { href: string; label: string };
}

/** 굵은 밑줄이 있는 구역 제목. 오른쪽에 "모두 보기" 링크를 둘 수 있다 */
export function SectionHead({ title, more }: SectionHeadProps) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b-2 border-foreground pb-3">
      <h2 className="min-w-0 text-[30px] font-bold leading-[1.6] tracking-[-0.03em]">{title}</h2>
      {more && (
        <Link
          href={more.href}
          className="-my-2.5 inline-block py-2.5 font-semibold underline underline-offset-[5px] hover:decoration-2"
        >
          {more.label}
        </Link>
      )}
    </div>
  );
}
