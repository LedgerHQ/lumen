/** Offsets are counted from the start edge of the row. */
export type CarouselRow = {
  items: { start: number; end: number }[];
  view: number;
  /** The furthest the row scrolls. */
  max: number;
};

export type CarouselDirection = 'next' | 'previous';

export type CarouselPage = { page: number; total: number };

export type CarouselRef = {
  /**
   * Slides to a page, counted from 1. A page out of range goes to the nearest one.
   */
  goToPage: (page: number) => void;
};

export type CarouselEdges = { fits: boolean; atStart: boolean; atEnd: boolean };

/** Scroll offsets get rounded, so two offsets this close are the same. */
const TOLERANCE = 2;

/**
 * Offset of each page. A page starts at the first item the previous one doesn't fully show.
 */
export const getCarouselPages = ({
  items,
  view,
  max,
}: CarouselRow): number[] => {
  const pages = [0];
  let last = 0;
  while (last < max - TOLERANCE) {
    const from = last;
    const item = items.find(
      ({ start, end }) =>
        start > from + TOLERANCE && end > from + view + TOLERANCE,
    );
    last = Math.min(item?.start ?? max, max);
    pages.push(last);
  }
  return pages;
};

/**
 * Index of the page to show next. It goes around at both ends.
 */
export const getCarouselTarget = (
  pages: number[],
  position: number,
  direction: CarouselDirection,
): number => {
  if (direction === 'next') {
    return Math.max(
      0,
      pages.findIndex((page) => page > position + TOLERANCE),
    );
  }
  const before = pages.filter((page) => page < position - TOLERANCE).length;
  return (before || pages.length) - 1;
};

/**
 * Index of a page counted from 1, kept within the existing pages.
 */
export const getCarouselPageIndex = (pages: number[], page: number): number =>
  Math.min(Math.max(page, 1), pages.length) - 1;

export const getCarouselEdges = (
  position: number,
  max: number,
): CarouselEdges => ({
  fits: max <= TOLERANCE,
  atStart: position <= TOLERANCE,
  atEnd: position >= max - TOLERANCE,
});

/**
 * The page nearest to the position, counted from 1.
 */
export const getCarouselPage = (
  pages: number[],
  position: number,
): CarouselPage => {
  const distances = pages.map((page) => Math.abs(page - position));
  return {
    page: distances.indexOf(Math.min(...distances)) + 1,
    total: pages.length,
  };
};
