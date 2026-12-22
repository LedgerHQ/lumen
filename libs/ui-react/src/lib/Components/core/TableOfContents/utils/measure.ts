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
 * Whether a scroll area has not moved from its start, as before the browser
 * restores a position or jumps to a hash.
 */
export const isScrolledToTop = ({ scrollTop }: ScrollMetrics): boolean =>
  scrollTop < 1;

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
