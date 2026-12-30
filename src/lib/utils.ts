import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** 옆으로 미는 칸(scroller)을 움직여 item 이 가운데에 보이게 한다 */
export function scrollToCenter(scroller: HTMLElement, item: HTMLElement) {
  scroller.scrollLeft = item.offsetLeft - scroller.offsetLeft - (scroller.clientWidth - item.offsetWidth) / 2;
}
