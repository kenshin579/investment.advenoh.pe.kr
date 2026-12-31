import type { EventFigure } from '@/lib/market-history';

/** 오르내린 값의 색 */
export const TONE_CLASS: Record<EventFigure['tone'], string> = {
  up: 'text-up',
  down: 'text-down',
  flat: '',
  note: 'text-muted-foreground',
};
