'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { legacyTarget } from '@/lib/legacy-links';

/** 예전 홈 주소(/?category=Stock 등)로 들어온 사람을 새 자리로 옮긴다 */
export function LegacyLinks() {
  const router = useRouter();

  useEffect(() => {
    const target = legacyTarget(window.location.search);
    if (target) router.replace(target);
  }, [router]);

  return null;
}
