import type { ReactNode } from 'react';

interface ArticleColumnsProps {
  /** 왼쪽 290px. 오른쪽 글을 읽는 동안 화면에 남아 있다 */
  side: ReactNode;
  children: ReactNode;
  className?: string;
  id?: string;
}

/** 왼쪽에 제목이나 차례, 오른쪽에 본문을 놓는 두 단. 좁은 화면에서는 위아래로 쌓인다 */
export function ArticleColumns({ side, children, className = '', id }: ArticleColumnsProps) {
  return (
    <section
      id={id}
      className={`grid scroll-mt-2 grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-4 border-foreground pt-6 split:grid-cols-[290px_minmax(0,1fr)] ${className}`}
    >
      <div className="min-w-0 split:sticky split:top-6 split:self-start">{side}</div>
      <div className="min-w-0 max-w-[934px]">{children}</div>
    </section>
  );
}
