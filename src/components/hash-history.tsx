'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * 화면 안 링크(#)를 누른 뒤 다른 화면에 갔다가 "뒤로" 를 누르면 제자리로 돌아오게 한다.
 *
 * 화면 안 링크는 브라우저가 직접 처리해서 방문 기록에 Next.js 의 상태가 남지 않는다. Next.js 는 상태가 없는
 * 기록으로 돌아오면 아무 일도 하지 않아 주소만 바뀌고 화면은 그대로 남는다.
 * next/link 를 쓰면 상태는 남지만 CSS 의 :target 이 듣지 않아 고른 줄을 칠할 수 없다.
 */
export function HashHistory() {
  const pathname = usePathname();

  useEffect(() => {
    const page = window.location.pathname;
    const state = window.history.state;

    const onPopState = (event: PopStateEvent) => {
      if (event.state) return;
      // 화면 안에서 옮긴 것이면 이 화면의 상태를 적어 두고, 다른 화면으로 돌아온 것이면 새로 받는다
      if (window.location.pathname === page) window.history.replaceState(state, '');
      else window.location.reload();
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [pathname]);

  return null;
}
