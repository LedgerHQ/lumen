import { prefersReducedMotion } from '../../../../../utils/prefersReducedMotion/prefersReducedMotion';
import { getRootTop, getSectionTop } from './measure';
import { listen } from './scrollEvents';

/**
 * Scrolls so the section lands `offset` px below the top of the scroll root.
 * Jumps at once when `instant` or under prefers-reduced-motion. Returns the
 * distance to scroll.
 */
export const scrollToSection = (
  element: Element,
  scrollRoot: HTMLElement | null,
  offset: number,
  instant = false,
): number => {
  const top = getSectionTop(element, getRootTop(scrollRoot)) - offset;
  (scrollRoot ?? window).scrollBy({
    top,
    behavior: instant || prefersReducedMotion() ? 'instant' : 'smooth',
  });
  return top;
};

/**
 * Ends the navigation without `scrollend`. Long enough for a busy page to start
 * the scroll.
 */
const IDLE_TIMEOUT_MS = 1000;

const SCROLL_KEYS = new Set([
  'ArrowUp',
  'ArrowDown',
  'PageUp',
  'PageDown',
  'Home',
  'End',
  ' ',
]);

const isScrollKey = (event: Event): boolean =>
  event instanceof KeyboardEvent && SCROLL_KEYS.has(event.key);

/**
 * Calls `onEnd` once a programmatic scroll stops, or as soon as the user takes
 * over with the wheel, touch or a scroll key. Returns a cleanup.
 */
export const watchNavigation = (
  scrollTarget: HTMLElement | Window,
  onEnd: () => void,
): (() => void) => {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const cleanup = (): void => {
    clearTimeout(timer);
    removeListeners.forEach((remove) => remove());
  };
  const end = (): void => {
    cleanup();
    onEnd();
  };
  const restartTimer = (): void => {
    clearTimeout(timer);
    timer = setTimeout(end, IDLE_TIMEOUT_MS);
  };
  const passive = { passive: true };
  const removeListeners = [
    listen(scrollTarget, 'scroll', restartTimer, passive),
    listen(scrollTarget, 'scrollend', end),
    listen(scrollTarget, 'wheel', end, passive),
    listen(scrollTarget, 'touchmove', end, passive),
    listen(window, 'keydown', (event) => isScrollKey(event) && end()),
  ];
  restartTimer();
  return cleanup;
};
