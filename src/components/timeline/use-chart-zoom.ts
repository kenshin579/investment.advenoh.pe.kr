import { useEffect, useMemo, useReducer, useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent } from 'react';
import { fitView, fullView, isFullView, placeEvents, zoomView, type ChartEvent, type Line, type View } from '@/lib/timeline-chart';
import type { LabelPlace, Size } from '@/lib/timeline-view';

/** 단추를 한 번 누르면 보이는 길이가 이만큼으로 준다 */
const STEP = 0.6;
const GLIDE_MS = 380;
/** 이만큼(px) 움직여야 끄는 것으로 본다. 그 전에는 이름을 누른 것이다 */
const DRAG_FROM = 4;

/** 그래프의 양 끝에서 이 안쪽(폭의 비율)에 마우스가 있으면 끝을 잡고 확대한다 */
const EDGE = 0.03;

interface Frame {
  view: View;
  /** 그래프를 재기 전에는 null. 정적 HTML 은 화면 폭을 모른다 */
  size: Size | null;
  places: (LabelPlace | null)[] | null;
}

type Change = { size: Size } | { move: (view: View) => View };

/** 사파리에만 있어 타입스크립트가 모르는 이벤트. scale 은 벌리기 시작했을 때를 1로 본 배율이다 */
interface GestureEvent extends UIEvent {
  clientX: number;
  clientY: number;
  scale: number;
}

/** 휠 한 번에 보이는 길이를 몇 배로 할까 */
function wheelFactor(event: WheelEvent): number {
  // 파이어폭스는 px 이 아니라 줄 수로 준다
  const pixels = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? event.deltaY * 20 : event.deltaY;
  return Math.exp(Math.min(Math.max(pixels, -60), 60) * 0.007);
}

/** 확대할 때 제자리에 둘 곳. 끝 가까이에서 확대해도 마지막 몇 달이 밖으로 밀려나지 않게 끝에 붙인다 */
function anchorAt(clientX: number, { left, width }: DOMRect): number {
  const share = (clientX - left) / width;
  if (share < EDGE) return 0;
  return share > 1 - EDGE ? 1 : share;
}

/**
 * 그래프에서 보이는 기간을 ⌘(Ctrl)+휠, 트랙패드 벌리기, 끌기, 두 손가락, 단추, 화살표 키로 바꾼다.
 * 그냥 굴린 휠은 페이지가 쓰게 두고 안내만 띄운다.
 *
 * full 은 전체를 볼 때 이름표 자리를 잡는 크기다. 정적 HTML 과 자리가 같아야 화면이 열릴 때 이름표가 뛰지 않는다.
 */
export function useChartZoom(line: Line, events: ChartEvent[], wide: Size) {
  const full = useMemo(() => fullView(line), [line]);
  const wheelRef = useRef<HTMLDivElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  const plotRef = useRef<HTMLDivElement>(null);
  const [hint, setHint] = useState('');

  const [frame, dispatch] = useReducer(
    (previous: Frame, change: Change): Frame => {
      const view = 'move' in change ? change.move(previous.view) : previous.view;
      const size = 'size' in change ? change.size : previous.size;
      if (!size) return { view, size, places: null };
      const isWideFull = isFullView(view, full) && size.width >= wide.width;
      return { view, size, places: placeEvents(line, events, view, isWideFull ? wide : size, previous.places ?? undefined) };
    },
    { view: full, size: null, places: null },
  );

  const gliding = useRef(0);
  const move = (next: (view: View) => View) => {
    cancelAnimationFrame(gliding.current);
    dispatch({ move: next });
  };
  const glide = (next: View) => {
    cancelAnimationFrame(gliding.current);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      dispatch({ move: () => next });
      return;
    }
    const { view } = frame;
    const began = performance.now();
    const tick = (now: number) => {
      const share = Math.min(Math.max((now - began) / GLIDE_MS, 0), 1);
      const eased = 1 - (1 - share) ** 3;
      dispatch({
        move: () => ({ from: view.from + (next.from - view.from) * eased, to: view.to + (next.to - view.to) * eased }),
      });
      if (share < 1) gliding.current = requestAnimationFrame(tick);
    };
    gliding.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    const plot = plotRef.current;
    if (!plot) return;
    const observer = new ResizeObserver(() => dispatch({ size: { width: plot.clientWidth, height: plot.clientHeight } }));
    observer.observe(plot);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(gliding.current);
    };
  }, []);

  // 리액트의 onWheel 은 passive 라 페이지가 함께 움직이는 것을 막지 못한다.
  // 넓은 화면에서는 제목이 그래프를 덮고 있어 둘을 감싼 칸에서 듣는다
  useEffect(() => {
    const target = wheelRef.current;
    const area = areaRef.current;
    if (!target || !area) return;
    // 좁은 화면에서는 제목이 그래프 위쪽에 따로 있다
    const isAbove = (event: { clientY: number }) => event.clientY < area.getBoundingClientRect().top;
    const zoomAt = (clientX: number, factor: number) => {
      setHint('');
      const share = anchorAt(clientX, area.getBoundingClientRect());
      cancelAnimationFrame(gliding.current);
      dispatch({ move: (view) => zoomView(view, factor, view.from + share * (view.to - view.from), full) });
    };

    let hiding = 0;
    const onWheel = (event: WheelEvent) => {
      if (isAbove(event)) return;
      clearTimeout(hiding);
      if (event.ctrlKey || event.metaKey) {
        event.preventDefault();
        zoomAt(event.clientX, wheelFactor(event));
        return;
      }
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      setHint(`${/Mac/.test(navigator.platform) ? '⌘' : 'Ctrl'}를 누르고 굴리면 확대된다`);
      hiding = window.setTimeout(() => setHint(''), 900);
    };
    target.addEventListener('wheel', onWheel, { passive: false });

    // 트랙패드로 벌리면 다른 브라우저는 Ctrl+휠로 알리지만 맥 사파리는 gesture 이벤트로 알린다.
    // 아이폰과 아이패드도 이 이벤트를 주는데, 거기서는 포인터 이벤트로 이미 확대한다
    const hasTouch = navigator.maxTouchPoints > 0;
    let pinched: number | null = null;
    const onGestureStart = (event: Event) => {
      const isPageZoomed = (window.visualViewport?.scale ?? 1) > 1.01;
      // 커진 페이지를 그래프 위에서도 되돌릴 수 있게 둔다
      if (isAbove(event as GestureEvent) || isPageZoomed) return;
      event.preventDefault();
      pinched = 1;
    };
    const onGestureChange = (event: Event) => {
      if (pinched === null) return;
      event.preventDefault();
      const { clientX, scale } = event as GestureEvent;
      // 한 번에 아주 크게 오므리면 0 이하가 온다. 나누면 보이는 기간이 NaN 이 된다
      if (scale <= 0) return;
      zoomAt(clientX, pinched / scale);
      pinched = scale;
    };
    const onGestureEnd = () => {
      pinched = null;
    };
    if (!hasTouch) {
      target.addEventListener('gesturestart', onGestureStart);
      target.addEventListener('gesturechange', onGestureChange);
      target.addEventListener('gestureend', onGestureEnd);
    }

    return () => {
      target.removeEventListener('wheel', onWheel);
      target.removeEventListener('gesturestart', onGestureStart);
      target.removeEventListener('gesturechange', onGestureChange);
      target.removeEventListener('gestureend', onGestureEnd);
      clearTimeout(hiding);
    };
  }, [full]);

  const isFull = isFullView(frame.view, full);

  // 누르고 있는 손가락(마우스)의 가로 자리
  const pointers = useRef(new Map<number, number>());
  const pressedAt = useRef(0);
  const isDragging = useRef(false);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    if (pointers.current.size === 0) {
      pressedAt.current = event.clientX;
      isDragging.current = false;
    }
    pointers.current.set(event.pointerId, event.clientX);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const held = pointers.current;
    if (!held.has(event.pointerId)) return;
    // 그래프 밖에서 뗀 마우스는 뗀 것을 알려 주지 않는다
    if (event.buttons === 0) {
      held.delete(event.pointerId);
      return;
    }
    const isPinch = held.size > 1;
    if (!isDragging.current) {
      if (!isPinch && (isFull || Math.abs(event.clientX - pressedAt.current) < DRAG_FROM)) return;
      isDragging.current = true;
      // 눌렀을 때 바로 잡으면 이름의 링크가 눌리지 않는다
      for (const id of held.keys()) event.currentTarget.setPointerCapture(id);
    }

    const before = [...held.values()];
    held.set(event.pointerId, event.clientX);
    const after = [...held.values()];
    const { left, width } = event.currentTarget.getBoundingClientRect();
    if (isPinch) {
      const gap = ([a, b]: number[]) => Math.max(Math.abs(a - b), 8);
      const share = ((after[0] + after[1]) / 2 - left) / width;
      move((view) => zoomView(view, gap(before) / gap(after), view.from + share * (view.to - view.from), full));
    } else {
      const share = (before[0] - after[0]) / width;
      move((view) => pan(view, share));
    }
  };

  const onPointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    pointers.current.delete(event.pointerId);
  };

  /** 끌고 나서 손을 뗀 자리에 이름이 있어도 표로 가지 않는다 */
  const onClickCapture = (event: MouseEvent) => {
    if (!isDragging.current) return;
    isDragging.current = false;
    event.preventDefault();
    event.stopPropagation();
  };

  /** 보이는 길이의 share 만큼 옮긴다 */
  const pan = (view: View, share: number) => {
    const distance = share * (view.to - view.from);
    return fitView({ from: view.from + distance, to: view.to + distance }, full);
  };
  const zoomAtCenter = (factor: number) => zoomView(frame.view, factor, (frame.view.from + frame.view.to) / 2, full);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget || event.metaKey || event.ctrlKey || event.altKey) return;
    const moves: Record<string, () => void> = {
      ArrowLeft: () => move((view) => pan(view, -0.1)),
      ArrowRight: () => move((view) => pan(view, 0.1)),
      '+': () => glide(zoomAtCenter(STEP)),
      '=': () => glide(zoomAtCenter(STEP)),
      '-': () => glide(zoomAtCenter(1 / STEP)),
    };
    const run = moves[event.key];
    if (!run) return;
    event.preventDefault();
    run();
  };

  return {
    ...frame,
    wheelRef,
    areaRef,
    plotRef,
    hint,
    isFull,
    zoomIn: () => glide(zoomAtCenter(STEP)),
    zoomOut: () => glide(zoomAtCenter(1 / STEP)),
    reset: () => glide(full),
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: onPointerEnd,
      onPointerCancel: onPointerEnd,
      onClickCapture,
      onKeyDown,
    },
  };
}
