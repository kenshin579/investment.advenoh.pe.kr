'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { scrollToCenter } from '@/lib/utils';

export interface NavItem {
  href: string;
  label: string;
  count?: number;
  /** 이 분류의 글 주소가 시작하는 말. 글을 읽을 때도 메뉴에 표시한다 */
  posts?: string;
}

export function NavLinks({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);

  // 좁은 화면에서는 메뉴가 옆으로 밀린다. 지금 보는 분류가 가려지지 않게 가운데로 데려온다
  useEffect(() => {
    const nav = navRef.current;
    const here = nav?.querySelector<HTMLElement>('[aria-current]');
    if (nav && here) scrollToCenter(nav, here);
  }, [pathname]);

  return (
    <nav
      ref={navRef}
      aria-label="글 분류"
      className="flex min-w-0 flex-[1_1_520px] gap-x-[26px] overflow-x-auto whitespace-nowrap font-medium max-[1220px]:order-3 max-[1220px]:basis-full"
    >
      {items.map(({ href, label, count, posts }) => {
        const here = pathname.startsWith(href) || (posts !== undefined && pathname.startsWith(posts));
        return (
          <Link
            key={href}
            href={href}
            aria-current={here ? (pathname === href ? 'page' : 'true') : undefined}
            className={`flex min-h-11 shrink-0 items-center gap-[5px] decoration-2 underline-offset-[5px] hover:underline ${
              here ? 'shadow-[inset_0_-3px_0_var(--foreground)]' : ''
            }`}
          >
            {label}
            {count !== undefined && <span className="text-[13px] font-normal text-faint">{count}</span>}
          </Link>
        );
      })}
    </nav>
  );
}
