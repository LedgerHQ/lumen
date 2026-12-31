import type {
  CarouselEdges,
  CarouselPage,
  CarouselRef,
  CarouselRow,
} from '@ledgerhq/lumen-utils-shared';
import {
  getCarouselEdges,
  getCarouselPage,
  getCarouselPageIndex,
  getCarouselPages,
  getCarouselTarget,
  shallowEqual,
} from '@ledgerhq/lumen-utils-shared';
import type { RefCallback } from 'react';
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { prefersReducedMotion } from '../../../../../utils/prefersReducedMotion/prefersReducedMotion';
import { useCarouselAutoPlay } from './useCarouselAutoPlay';

const isRtl = (content: HTMLElement): boolean =>
  getComputedStyle(content).direction === 'rtl';

// RTL rows start at 0 on the right edge and go negative.
const getPosition = (content: HTMLElement): number =>
  Math.abs(content.scrollLeft);

const getMax = (content: HTMLElement): number =>
  content.scrollWidth - content.clientWidth;

const readRow = (content: HTMLElement): CarouselRow => {
  const { paddingLeft, paddingRight } = getComputedStyle(content);
  const rtl = isRtl(content);
  const rects = Array.from(content.children, (item) =>
    item.getBoundingClientRect(),
  );
  return {
    items: rects.map(({ left, right, width }) => {
      const start = rtl ? rects[0].right - right : left - rects[0].left;
      return { start, end: start + width };
    }),
    view:
      content.clientWidth -
      (Number.parseFloat(paddingLeft) || 0) -
      (Number.parseFloat(paddingRight) || 0),
    max: getMax(content),
  };
};

type GetPageIndex = (pages: number[], position: number) => number;

const getNextIndex: GetPageIndex = (pages, position) =>
  getCarouselTarget(pages, position, 'next');

const getPreviousIndex: GetPageIndex = (pages, position) =>
  getCarouselTarget(pages, position, 'previous');

type Place = CarouselEdges &
  CarouselPage & { canGoPrevious: boolean; canGoNext: boolean };

type UseCarouselParams = {
  autoPlay: boolean;
  loop: boolean;
  onPageChange?: (page: number) => void;
};

type UseCarouselResult = {
  contentRef: RefCallback<HTMLUListElement>;
  /** False until the row is measured, which never happens on the server. */
  measured: boolean;
  fits: boolean;
  atStart: boolean;
  atEnd: boolean;
  page: number;
  total: number;
  canGoPrevious: boolean;
  canGoNext: boolean;
  goPrevious: () => void;
  goNext: () => void;
} & CarouselRef &
  Omit<ReturnType<typeof useCarouselAutoPlay>, 'restartWait'>;

export const useCarousel = ({
  autoPlay,
  loop,
  onPageChange,
}: UseCarouselParams): UseCarouselResult => {
  const [content, setContent] = useState<HTMLUListElement | null>(null);
  const [place, setPlace] = useState<Place | null>(null);
  /** Where a slide is going, so the buttons and the page don't wait for its end. */
  const slideRef = useRef<number | null>(null);

  useLayoutEffect(() => {
    if (!content) return;
    // Kept between scroll events, to not measure every item on each one.
    let pages = [0];
    const follow = (): void => {
      if (!content.clientWidth) return;
      const position = getPosition(content);
      const max = getMax(content);
      const slide = slideRef.current;
      if (slide !== null && Math.abs(slide - position) <= 1) {
        slideRef.current = null;
      }
      const heading = slideRef.current ?? position;
      const { atStart, atEnd } = getCarouselEdges(heading, max);
      const next = {
        ...getCarouselEdges(position, max),
        ...getCarouselPage(pages, heading),
        canGoPrevious: !atStart,
        canGoNext: !atEnd,
      };
      setPlace((prev) => (prev && shallowEqual(prev, next) ? prev : next));
    };
    const endSlide = (): void => {
      slideRef.current = null;
      follow();
    };
    const measure = (): void => {
      pages = getCarouselPages(readRow(content));
      // Items added during a slide don't stop it.
      if ((slideRef.current ?? 0) > getMax(content) + 1) {
        slideRef.current = null;
      }
      follow();
    };
    const resizeObserver =
      typeof ResizeObserver === 'undefined'
        ? undefined
        : new ResizeObserver(measure);
    const observe = (): void => {
      resizeObserver?.disconnect();
      [content, ...Array.from(content.children)].forEach((element) =>
        resizeObserver?.observe(element),
      );
      measure();
    };
    const mutationObserver = new MutationObserver(observe);
    mutationObserver.observe(content, { childList: true });
    content.addEventListener('scroll', follow, { passive: true });
    // Touch and wheel take over a slide before it ends.
    const ends = ['scrollend', 'touchstart', 'wheel'];
    ends.forEach((type) =>
      content.addEventListener(type, endSlide, { passive: true }),
    );
    observe();
    return () => {
      resizeObserver?.disconnect();
      mutationObserver.disconnect();
      content.removeEventListener('scroll', follow);
      ends.forEach((type) => content.removeEventListener(type, endSlide));
      slideRef.current = null;
      setPlace(null);
    };
  }, [content]);

  const page = place?.page ?? 1;
  const reportedPageRef = useRef(1);
  useEffect(() => {
    if (page === reportedPageRef.current) return;
    reportedPageRef.current = page;
    onPageChange?.(page);
  }, [page, onPageChange]);

  const slide = useCallback(
    (getIndex: GetPageIndex): void => {
      if (!content) return;
      const pages = getCarouselPages(readRow(content));
      const from = slideRef.current ?? getPosition(content);
      const target = pages[getIndex(pages, from)];
      // Without a move, no scroll event would end the slide.
      slideRef.current =
        Math.abs(target - getPosition(content)) > 1 ? target : null;
      // Not scrollIntoView, which would also scroll the page.
      content.scrollTo({
        left: isRtl(content) ? -target : target,
        behavior: prefersReducedMotion() ? 'instant' : 'smooth',
      });
    },
    [content],
  );

  const { restartWait, ...rotation } = useCarouselAutoPlay({
    autoPlay,
    canRotate: !!place && !place.fits,
    onTurn: useCallback(() => slide(getNextIndex), [slide]),
  });

  const press = useCallback(
    (getIndex: GetPageIndex): void => {
      slide(getIndex);
      restartWait();
    },
    [slide, restartWait],
  );

  return {
    contentRef: setContent,
    measured: !!place,
    fits: !!place?.fits,
    atStart: place?.atStart ?? true,
    atEnd: place?.atEnd ?? true,
    page,
    total: place?.total ?? 1,
    canGoPrevious: loop || !!place?.canGoPrevious,
    canGoNext: loop || !!place?.canGoNext,
    goPrevious: () => press(getPreviousIndex),
    goNext: () => press(getNextIndex),
    goToPage: useCallback(
      (target) => press((pages) => getCarouselPageIndex(pages, target)),
      [press],
    ),
    ...rotation,
  };
};
