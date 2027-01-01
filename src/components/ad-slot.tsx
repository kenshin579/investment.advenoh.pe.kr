'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { ADS, type AdUnit } from '@/lib/ads';

/** 구글은 광고에 "광고"나 "스폰서 링크"라는 이름만 붙이게 한다 (애드센스 광고 게재위치 정책) */
const LABEL = '광고';

const SCRIPT_SRC = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADS.client}`;

/** 화면에 들어오기 이만큼 전에 부른다. 거기까지 읽지 않은 사람은 광고 스크립트를 받지 않는다 */
const LOAD_MARGIN = '800px 0px';

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

const neverChanges = () => () => {};

/** 광고를 부르는 주소인가. 미리 만든 HTML 에는 실제 화면의 모양을 넣는다 */
function useIsLive() {
  return useSyncExternalStore(
    neverChanges,
    () => location.hostname === ADS.host,
    () => true,
  );
}

function loadScript(onBlocked: () => void) {
  let script = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT_SRC}"]`);
  if (!script) {
    script = document.createElement('script');
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.src = SCRIPT_SRC;
    document.head.append(script);
  }
  const added = script;
  added.addEventListener(
    'error',
    () => {
      added.remove();
      onBlocked();
    },
    { once: true },
  );
}

interface AdSlotProps {
  unit: AdUnit;
  className?: string;
}

/**
 * 광고 한 칸. 높이를 미리 비워 두어 광고가 늦게 떠도 아래 글이 밀리지 않는다.
 * 들어올 광고가 없거나 광고 차단기가 막으면 자리를 없앤다.
 */
export function AdSlot({ unit, className = '' }: AdSlotProps) {
  const insRef = useRef<HTMLModElement>(null);
  const isLive = useIsLive();
  const [isEmpty, setIsEmpty] = useState(false);

  useEffect(() => {
    const ins = insRef.current;
    if (!isLive || !ins) return;

    const filled = new MutationObserver(() => {
      if (ins.dataset.adStatus === 'unfilled') setIsEmpty(true);
    });
    filled.observe(ins, { attributes: true, attributeFilter: ['data-ad-status'] });

    const near = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        near.disconnect();
        loadScript(() => setIsEmpty(true));
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      },
      { rootMargin: LOAD_MARGIN },
    );
    near.observe(ins);

    return () => {
      near.disconnect();
      filled.disconnect();
    };
  }, [isLive]);

  if (isEmpty) return null;

  return (
    <aside aria-label={LABEL} className={className}>
      <div className="mb-1.5 text-[13px] text-muted-foreground">{LABEL}</div>
      {isLive ? (
        <div className="min-h-[280px]">
          <ins
            ref={insRef}
            className="adsbygoogle block no-underline"
            data-ad-client={ADS.client}
            data-ad-slot={unit.slot}
            data-ad-format="auto"
            data-full-width-responsive="false"
          />
        </div>
      ) : (
        <div className="grid min-h-[280px] place-items-center border border-dashed border-border text-[15px] text-muted-foreground">
          광고 자리 ({ADS.host} 에서만 나온다)
        </div>
      )}
    </aside>
  );
}
