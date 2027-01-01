'use client'

import { useEffect, useRef, useState } from 'react';
import { AdSlot } from '@/components/ad-slot';
import { useTheme } from '@/hooks/use-theme';
import { MIDDLE, type AdUnit } from '@/lib/ads';
import type { BlogHtmlHeading } from '@/lib/blog-html';

interface BlogHtmlEmbedProps {
  src: string;
  title: string;
  headings: BlogHtmlHeading[];
  ad: AdUnit | null;
}

/**
 * 글 폴더의 blog.html 을 본문처럼 보이게 끼워 넣는다.
 *
 * - 높이: 내용 높이에 맞춰 늘려 iframe 안에서 따로 스크롤되지 않게 한다
 * - 테마: 블로그의 라이트/다크 값을 <html data-theme> 로 넘긴다
 * - 글꼴: 블로그가 쓰는 글꼴을 iframe 안에서도 불러오게 하고 이름을 --font-sans 로 넘긴다
 * - 목차: 보이지 않는 앵커 제목을 iframe 안 실제 제목 높이에 둔다. 목차는 이 앵커를 본다
 * - 광고: iframe 안의 구역과 구역 사이에 빈자리를 열고, 바깥에서 그 위에 얹는다. 빈자리의 높이는 광고가 정한다
 * - 링크: #링크는 바깥 페이지를 스크롤하고, 그 밖의 링크는 바깥 창에서 연다
 *
 * blog.html 은 같은 오리진에서 서빙되므로 contentDocument 에 바로 접근한다.
 */
export function BlogHtmlEmbed({ src, title, headings, ad }: BlogHtmlEmbedProps) {
  const { theme } = useTheme();
  const frameRef = useRef<HTMLIFrameElement>(null);
  const anchorsRef = useRef<HTMLDivElement>(null);
  const adRef = useRef<HTMLDivElement>(null);
  // 안을 다 읽어야 가운데가 어디인지 안다. 그전에는 광고를 그리지 않는다
  const [adPlace, setAdPlace] = useState<'unknown' | 'inside' | 'below'>('unknown');

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    let detach: (() => void) | undefined;
    const onLoad = () => {
      detach?.();
      detach = attach(frame, Array.from(anchorsRef.current?.children ?? []) as HTMLElement[], adRef.current, theme);
      if (adRef.current) setAdPlace(frame.contentDocument?.getElementById(AD_SPACE_ID) ? 'inside' : 'below');
    };
    frame.addEventListener('load', onLoad);

    // 이 효과가 돌기 전에 이미 다 읽었을 수 있다
    const doc = frame.contentDocument;
    if (doc?.readyState === 'complete' && doc.location.href !== 'about:blank') onLoad();

    return () => {
      frame.removeEventListener('load', onLoad);
      detach?.();
    };
  }, [src, theme]);

  return (
    <div className="relative">
      <div ref={anchorsRef} aria-hidden="true">
        {headings.map(({ id, text, level }) => {
          const Tag = level === 2 ? 'h2' : 'h3';
          return (
            <Tag
              key={id}
              id={id}
              className="pointer-events-none absolute left-0 top-0 h-px w-px scroll-mt-8 overflow-hidden opacity-0"
            >
              {text}
            </Tag>
          );
        })}
      </div>
      {/* iframe 과 그 안 문서의 color-scheme 이 다르면 브라우저가 불투명한 배경을 칠한다 */}
      <iframe
        ref={frameRef}
        src={src}
        title={title}
        className="block h-[85vh] w-full border-0 bg-transparent"
        style={{ colorScheme: theme }}
      />
      {ad && (
        <div ref={adRef} className={adPlace === 'inside' ? 'absolute' : 'max-w-[934px]'}>
          {adPlace !== 'unknown' && <AdSlot unit={ad} className={adPlace === 'inside' ? 'py-8' : 'mt-12'} />}
        </div>
      )}
    </div>
  );
}

const FONT_STYLE_ID = 'blog-fonts';

/** 글꼴은 문서마다 따로 불러야 한다. 이 화면의 @font-face 를 iframe 에 옮긴다 */
function shareFonts(doc: Document) {
  if (doc.getElementById(FONT_STYLE_ID)) return;
  const style = doc.createElement('style');
  style.id = FONT_STYLE_ID;
  style.textContent = Array.from(document.styleSheets)
    // 다른 사이트의 스타일시트는 읽을 수 없다
    .filter(({ href }) => !href || href.startsWith(location.origin))
    .flatMap((sheet) =>
      Array.from(sheet.cssRules)
        .filter((rule) => rule instanceof CSSFontFaceRule)
        // 스타일시트를 기준으로 적힌 주소를 온전한 주소로 바꾼다
        .map((rule) =>
          rule.cssText.replace(/url\("?([^")]+)"?\)/g, (_, url) => `url("${new URL(url, sheet.href ?? location.href)}")`),
        ),
    )
    .join('\n');
  doc.head.append(style);
}

/** 제목으로 갈 때 위에 남기는 여백. 앵커의 scroll-mt-8 과 같다 */
const HEADING_OFFSET = 32;

const AD_SPACE_ID = 'blog-ad-space';

/**
 * 본문 높이의 절반에 가장 가까운 구역 앞에 빈자리를 연다. 구역은 body 바로 아래 덩어리다.
 * 가운데쯤에 구역이 바뀌는 곳이 없으면 열지 않는다. 그때 광고는 글 아래에 나온다.
 */
function openAdSpace(doc: Document, headingIds: string[]): HTMLElement | null {
  const opened = doc.getElementById(AD_SPACE_ID);
  if (opened) return opened;

  const blockOf = (id: string) => {
    let block = doc.getElementById(id);
    while (block?.parentElement && block.parentElement !== doc.body && block.parentElement.tagName !== 'MAIN') {
      block = block.parentElement;
    }
    return block;
  };
  const height = doc.documentElement.getBoundingClientRect().height;
  const top = (block: HTMLElement) => block.getBoundingClientRect().top / height;
  const [middle] = [...new Set(headingIds.map(blockOf))]
    .filter((block): block is HTMLElement => block !== null)
    .filter((block) => top(block) >= MIDDLE.from && top(block) <= MIDDLE.to)
    .sort((a, b) => Math.abs(top(a) - 0.5) - Math.abs(top(b) - 0.5));
  if (!middle) return null;

  const space = doc.createElement('div');
  space.id = AD_SPACE_ID;
  middle.before(space);
  return space;
}

function attach(
  frame: HTMLIFrameElement,
  anchors: HTMLElement[],
  ad: HTMLElement | null,
  theme: string,
): () => void {
  const doc = frame.contentDocument;
  if (!doc?.body) return () => {};
  const root = doc.documentElement;

  root.setAttribute('data-theme', theme);
  root.style.setProperty('--font-sans', getComputedStyle(document.body).fontFamily);
  shareFonts(doc);

  const space = ad && openAdSpace(doc, anchors.map(({ id }) => id));
  const beside = space?.nextElementSibling?.querySelector('h2, h3');

  const sync = () => {
    if (ad && space) space.style.height = `${ad.offsetHeight}px`;
    const height = Math.ceil(root.getBoundingClientRect().height);
    if (height > 0 && frame.style.height !== `${height}px`) {
      frame.style.height = `${height}px`;
      root.style.overflow = 'hidden';
    }
    for (const anchor of anchors) {
      const target = doc.getElementById(anchor.id);
      if (target) anchor.style.top = `${Math.round(frame.offsetTop + target.getBoundingClientRect().top)}px`;
    }
    if (ad && space) {
      // 옆 구역의 글과 왼쪽 끝을 맞춘다
      const left = beside?.getBoundingClientRect().left ?? 0;
      ad.style.top = `${Math.round(frame.offsetTop + space.getBoundingClientRect().top)}px`;
      ad.style.left = `${left}px`;
      ad.style.width = `${frame.clientWidth - left * 2}px`;
    }
  };

  const observer = new ResizeObserver(sync);
  observer.observe(root);
  observer.observe(doc.body);
  if (ad && space) observer.observe(ad);
  sync();

  const onClick = (event: MouseEvent) => {
    const link = (event.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
    if (!link) return;
    const href = link.getAttribute('href') ?? '';
    if (!href.startsWith('#')) {
      // iframe 안에서 다른 페이지가 열리지 않게 한다. 새 탭 지정(target)은 그대로 둔다
      if (!link.target) link.target = '_top';
      return;
    }
    const target = doc.getElementById(decodeURIComponent(href.slice(1)));
    if (!target) return;
    event.preventDefault();
    const top = frame.getBoundingClientRect().top + target.getBoundingClientRect().top + window.scrollY - HEADING_OFFSET;
    window.scrollTo({ top, behavior: 'smooth' });
  };
  doc.addEventListener('click', onClick);

  return () => {
    observer.disconnect();
    doc.removeEventListener('click', onClick);
  };
}
