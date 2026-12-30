import type { ReactNode } from 'react';
import Link from 'next/link';

const SITE = /^https?:\/\/investment\.advenoh\.pe\.kr(?=\/|$)/;

/** 본문의 링크. 이 블로그 안의 글은 같은 탭에서, 다른 사이트는 새 탭에서 연다 */
export function ArticleLink({ href = '', children }: { href?: string; children?: ReactNode }) {
  if (href.startsWith('#')) return <a href={href}>{children}</a>;

  const path = href.replace(SITE, '');
  if (path.startsWith('/') || path === '') {
    return (
      <Link href={path || '/'} prefetch={false}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}
