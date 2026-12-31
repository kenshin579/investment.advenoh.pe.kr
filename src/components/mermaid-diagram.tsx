'use client';

import { useEffect, useRef, useState } from 'react';
import { useTheme } from '@/hooks/use-theme';

interface MermaidDiagramProps {
  chart: string;
}

/** 자리보다 넓은 그림은 이만큼까지 줄인다. 16px 글자가 13.6px 가 된다 */
const MIN_SCALE = 0.85;

/** 촘촘히 그릴 때의 간격. 상자 안의 글도 일찍 줄을 바꿔 상자가 좁아진다 */
const COMPACT = { nodeSpacing: 24, rankSpacing: 32, padding: 10, wrappingWidth: 140 };

const DIRECTION = /^(\s*(?:graph|flowchart)\s+)(LR|RL|TB|TD|BT)\b/;

/** Mermaid 는 그릴 때마다 겹치지 않는 id 를 받아야 한다 */
let drawn = 0;

/** 화면의 색을 다이어그램에 넘긴다. Mermaid 는 CSS 변수를 읽지 못한다 */
function themeVariables(isDark: boolean, fontFamily: string) {
  const styles = getComputedStyle(document.documentElement);
  const color = (name: string) => styles.getPropertyValue(`--${name}`).trim();
  return {
    darkMode: isDark,
    fontFamily,
    fontSize: '16px',
    background: color('background'),
    primaryColor: color('muted'),
    primaryTextColor: color('foreground'),
    primaryBorderColor: color('foreground'),
    secondaryColor: color('accent'),
    tertiaryColor: color('background'),
    lineColor: color('foreground'),
    textColor: color('foreground'),
    clusterBkg: 'transparent',
    clusterBorder: color('border'),
    titleColor: color('foreground'),
    edgeLabelBackground: color('background'),
  };
}

/**
 * 같은 순서도를 그리는 여러 방법. 앞에 있을수록 글에 적은 모양에 가깝다.
 * 좁은 자리에서는 옆으로 늘어선 그림을 아래로 늘어세워야 들어간다.
 */
function variantsOf(chart: string): string[] {
  const direction = DIRECTION.exec(chart)?.[2];
  if (!direction) return [chart];
  const turned = chart.replace(DIRECTION, `$1${direction === 'LR' || direction === 'RL' ? 'TD' : 'LR'}`);
  // inheritDir 를 끄면 subgraph 안은 바깥과 엇갈린 방향으로 놓인다
  const compact = (source: string, inheritDir: boolean) =>
    `---\nconfig: ${JSON.stringify({ flowchart: { ...COMPACT, inheritDir } })}\n---\n${source}`;
  return [chart, compact(chart, false), compact(turned, false), compact(turned, true), compact(chart, true)];
}

function widthOf(svg: string): number {
  return Number(/viewBox="\S+ \S+ (\S+)/.exec(svg)?.[1] ?? 0);
}

export function MermaidDiagram({ chart }: MermaidDiagramProps) {
  const { theme } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let isCurrent = true;

    const draw = async () => {
      try {
        const { fontFamily } = getComputedStyle(document.body);
        const [{ default: mermaid }] = await Promise.all([
          import('mermaid'),
          // 글꼴이 오기 전에 재면 상자가 글자보다 좁게 그려진다. load 는 하나라도 못 받으면 바로
          // 거부된다. 대체 글꼴이 쓰는 Arial 이 없는 안드로이드가 그렇다. 나머지가 끝나기를 기다려 그린다
          document.fonts.load(`16px ${fontFamily}`, chart).catch(() => document.fonts.ready),
        ]);
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'loose',
          theme: 'base',
          themeVariables: themeVariables(theme === 'dark', fontFamily),
          flowchart: { useMaxWidth: false },
        });
        // 자리에 들어가는 첫 번째 것을 쓴다. 모두 넘치면 가장 좁은 것을 옆으로 밀어 보게 한다
        let narrowest = { svg: '', width: Infinity };
        for (const source of variantsOf(chart)) {
          const { svg } = await mermaid.render(`mermaid-${drawn++}`, source);
          if (!isCurrent) return;
          const width = widthOf(svg);
          if (width < narrowest.width) narrowest = { svg, width };
          if (narrowest.width * MIN_SCALE <= container.clientWidth) break;
        }
        const { svg, width } = narrowest;
        container.innerHTML = svg;
        const drawing = container.querySelector('svg');
        if (drawing) {
          drawing.style.width = `min(100%, ${width}px)`;
          drawing.style.minWidth = `${width * MIN_SCALE}px`;
          drawing.style.height = 'auto';
        }
      } catch (e) {
        if (isCurrent) setError(e instanceof Error ? e.message : 'Mermaid 다이어그램 렌더링 실패');
      }
    };
    draw();

    return () => {
      isCurrent = false;
    };
  }, [chart, theme]);

  if (error) {
    return (
      <div className="border-l-4 border-foreground bg-muted px-6 py-[18px]">
        <p className="font-semibold">다이어그램을 그리지 못했다</p>
        <pre className="mt-2 whitespace-pre-wrap text-[13px]">{error}</pre>
      </div>
    );
  }

  return <div ref={containerRef} className="overflow-x-auto" />;
}
