import type { CarouselRow } from './carousel';
import {
  getCarouselEdges,
  getCarouselPages,
  getCarouselTarget,
} from './carousel';

const GAP = 10;

const row = (count: number, size: number, view: number): CarouselRow => {
  const items = Array.from({ length: count }, (_, index) => {
    const start = index * (size + GAP);
    return { start, end: start + size };
  });
  return { items, view, max: Math.max(0, items[count - 1].end - view) };
};

describe('getCarouselPages', () => {
  it('starts each page at the first item not fully visible', () => {
    // 2.5 items fit, so the third one is cut.
    expect(getCarouselPages(row(6, 100, 260))).toEqual([0, 220, 390]);
  });

  it('ends the last page at the end of the row', () => {
    expect(getCarouselPages(row(5, 100, 210))).toEqual([0, 220, 330]);
  });

  it('has one page when every item is visible', () => {
    expect(getCarouselPages(row(3, 100, 320))).toEqual([0]);
  });

  it('shows items wider than the view one by one', () => {
    expect(getCarouselPages(row(3, 300, 200))).toEqual([0, 310, 620, 720]);
  });

  it('ignores rounded sizes', () => {
    expect(getCarouselPages({ ...row(2, 100, 210), max: 1 })).toEqual([0]);
  });
});

describe('getCarouselTarget', () => {
  const pages = [0, 220, 330];

  it('moves one page', () => {
    expect(getCarouselTarget(pages, 0, 'next')).toBe(1);
    expect(getCarouselTarget(pages, 330, 'previous')).toBe(1);
  });

  it('goes to the nearest page from an item in between', () => {
    expect(getCarouselTarget(pages, 110, 'next')).toBe(1);
    expect(getCarouselTarget(pages, 110, 'previous')).toBe(0);
  });

  it('goes around at both ends', () => {
    expect(getCarouselTarget(pages, 329, 'next')).toBe(0);
    expect(getCarouselTarget(pages, 1, 'previous')).toBe(2);
  });
});

describe('getCarouselEdges', () => {
  it('tells where the row is', () => {
    expect(getCarouselEdges(0, 100)).toEqual({
      fits: false,
      atStart: true,
      atEnd: false,
    });
    expect(getCarouselEdges(99, 100)).toEqual({
      fits: false,
      atStart: false,
      atEnd: true,
    });
    expect(getCarouselEdges(0, 1).fits).toBe(true);
  });
});
