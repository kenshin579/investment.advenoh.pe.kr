import type { ReactNode } from 'react';

interface PageHeadProps {
  title: string;
  /** 제목 아래의 한 줄 안내 */
  children: ReactNode;
}

/** 목록 화면의 큰 제목 */
export function PageHead({ title, children }: PageHeadProps) {
  return (
    <>
      <h1 className="text-[clamp(40px,6.2vw,72px)] font-bold leading-[1.12] tracking-[-0.04em]">{title}</h1>
      <p className="mt-3 text-lg text-muted-foreground">{children}</p>
    </>
  );
}
