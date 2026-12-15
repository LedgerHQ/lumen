/**
 * Adds an event listener and returns the function that removes it.
 */
export const listen = (
  target: EventTarget,
  type: string,
  handler: EventListener,
  options?: AddEventListenerOptions,
): (() => void) => {
  target.addEventListener(type, handler, options);
  return () => target.removeEventListener(type, handler);
};

/**
 * The top of the scroll root's visible area, in viewport px.
 */
export const getRootTop = (scrollRoot: HTMLElement | null): number =>
  scrollRoot ? scrollRoot.getBoundingClientRect().top : 0;

/**
 * Where a section starts, in px below `rootTop`, minus its own
 * `scroll-margin-top` so every section compares against the same line.
 */
export const getSectionTop = (element: Element, rootTop: number): number => {
  const scrollMarginTop =
    Number.parseFloat(getComputedStyle(element).scrollMarginTop) || 0;
  return element.getBoundingClientRect().top - rootTop - scrollMarginTop;
};

export type ScrollMetrics = {
  scrollTop: number;
  clientHeight: number;
  scrollHeight: number;
};

/**
 * The scroll metrics of an element, or of the page when it is null.
 */
export const getScrollMetrics = (
  scrollRoot: HTMLElement | null,
): ScrollMetrics => {
  if (scrollRoot) {
    const { scrollTop, clientHeight, scrollHeight } = scrollRoot;
    return { scrollTop, clientHeight, scrollHeight };
  }
  return {
    scrollTop: window.scrollY,
    clientHeight: window.innerHeight,
    scrollHeight: document.documentElement.scrollHeight,
  };
};

/**
 * Absorbs sub-pixel scroll positions on high-density screens and zoom levels.
 */
const BOTTOM_TOLERANCE_PX = 2;

/**
 * Whether a scroll area has reached its end, from its scroll metrics. False
 * when nothing scrolls, so a short page keeps its first section active.
 */
export const isScrolledToBottom = ({
  scrollTop,
  clientHeight,
  scrollHeight,
}: ScrollMetrics): boolean =>
  scrollHeight - clientHeight > BOTTOM_TOLERANCE_PX &&
  scrollTop + clientHeight >= scrollHeight - BOTTOM_TOLERANCE_PX;

/**
 * Returns the index of the last position at or above `line`, or -1 when none
 * has reached it yet. Positions are in document order but not always sorted:
 * a larger `scroll-margin-top` can pull a later section above an earlier one.
 */
export const findLastPassedIndex = (
  positions: readonly number[],
  line: number,
): number => {
  for (let index = positions.length - 1; index >= 0; index--) {
    if (positions[index] <= line) return index;
  }
  return -1;
};

type SectionMeasures = {
  ids: string[];
  positions: number[];
};

/**
 * Sorts elements by their position in the document.
 */
const byDocumentOrder = (a: Element, b: Element): number =>
  a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;

/**
 * The section elements of `ids` in document order, whatever the order the ids
 * were registered in. Ids with no element are skipped.
 */
export const getSectionsInDocumentOrder = (ids: readonly string[]): Element[] =>
  ids
    .map((id) => document.getElementById(id))
    .filter((element): element is HTMLElement => element !== null)
    .sort(byDocumentOrder);

/**
 * Where each section starts, in px from the top of the scroll root's visible
 * area, in document order. Sections already scrolled past are negative.
 */
export const measureSections = (
  ids: readonly string[],
  scrollRoot: HTMLElement | null,
): SectionMeasures => {
  const rootTop = getRootTop(scrollRoot);
  const sections = getSectionsInDocumentOrder(ids);
  return {
    ids: sections.map((section) => section.id),
    positions: sections.map((section) => getSectionTop(section, rootTop)),
  };
};

/**
 * The active section: the last one whose top passed the line, the last one at
 * the bottom, and the first one before any has passed.
 */
export const resolveActiveId = ({
  ids,
  positions,
  line,
  atBottom,
}: {
  ids: readonly string[];
  positions: readonly number[];
  line: number;
  atBottom: boolean;
}): string | undefined => {
  if (ids.length === 0) return undefined;
  if (atBottom) return ids.at(-1);

  const index = findLastPassedIndex(positions, line);
  return ids[Math.max(index, 0)];
};

/**
 * Absorbs sub-pixel rounding when a scroll lands exactly on a section.
 */
const LINE_TOLERANCE_PX = 1;

/**
 * The active section id at the current scroll position.
 */
export const findActiveId = (
  ids: readonly string[],
  scrollRoot: HTMLElement | null,
  offset: number,
): string | undefined => {
  const { ids: measuredIds, positions } = measureSections(ids, scrollRoot);
  return resolveActiveId({
    ids: measuredIds,
    positions,
    line: offset + LINE_TOLERANCE_PX,
    atBottom: isScrolledToBottom(getScrollMetrics(scrollRoot)),
  });
};

/**
 * Scrolls so the section lands `offset` px below the top of the scroll root.
 * Jumps at once under prefers-reduced-motion. Returns the distance to scroll.
 */
export const scrollToSection = (
  element: Element,
  scrollRoot: HTMLElement | null,
  offset: number,
): number => {
  const top = getSectionTop(element, getRootTop(scrollRoot)) - offset;
  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;
  (scrollRoot ?? window).scrollBy({
    top,
    behavior: reduceMotion ? 'instant' : 'smooth',
  });
  return top;
};

/**
 * The elements whose size moves the sections: the scroll root (the body for
 * the page), each section and its parent, which grows with the content below a
 * heading.
 */
export const getResizeTargets = (
  ids: readonly string[],
  scrollRoot: HTMLElement | null,
): Element[] => {
  const targets = new Set<Element>([scrollRoot ?? document.body]);
  for (const id of ids) {
    const element = document.getElementById(id);
    if (!element) continue;
    targets.add(element);
    if (element.parentElement) targets.add(element.parentElement);
  }
  return [...targets];
};

/**
 * Calls `callback` when any target changes size. Returns a cleanup.
 */
export const observeResize = (
  targets: readonly Element[],
  callback: () => void,
): (() => void) => {
  if (typeof ResizeObserver === 'undefined') return () => undefined;
  const observer = new ResizeObserver(callback);
  targets.forEach((target) => observer.observe(target));
  return () => observer.disconnect();
};

/**
 * Calls `callback` at most once per frame while the target scrolls, the window
 * resizes or one of `resizeTargets` changes size. Returns a cleanup.
 */
export const onScrollFrame = (
  scrollTarget: HTMLElement | Window,
  resizeTargets: readonly Element[],
  callback: () => void,
): (() => void) => {
  let frame = 0;
  const run = (): void => {
    frame = 0;
    callback();
  };
  const schedule = (): void => {
    if (frame === 0) frame = requestAnimationFrame(run);
  };
  const passive = { passive: true };
  const removeListeners = [
    listen(scrollTarget, 'scroll', schedule, passive),
    listen(window, 'resize', schedule, passive),
    observeResize(resizeTargets, schedule),
  ];
  return () => {
    removeListeners.forEach((remove) => remove());
    if (frame !== 0) cancelAnimationFrame(frame);
  };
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

/**
 * The URL fragment of a section id, encoded the way the browser stores it in
 * `location.hash`.
 */
export const toHash = (id: string): string => `#${encodeURIComponent(id)}`;

/**
 * Sets the URL hash to the section without scrolling. Replaces the entry when
 * the hash is already there, so repeated clicks don't stack history.
 */
export const updateHash = (id: string, replace: boolean): void => {
  const hash = toHash(id);
  if (replace || window.location.hash === hash) {
    window.history.replaceState(window.history.state, '', hash);
  } else {
    window.history.pushState(null, '', hash);
  }
};

/**
 * Moves focus to a section without scrolling, so the next Tab continues from it,
 * as a native in-page link would (WCAG 2.4.3).
 */
export const focusSection = (id: string): void => {
  const target = document.getElementById(id);
  if (!target) return;

  target.focus({ preventScroll: true });
  if (document.activeElement !== target && !target.hasAttribute('tabindex')) {
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  }
};
