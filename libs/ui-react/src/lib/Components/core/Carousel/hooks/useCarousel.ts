import type {
  CarouselDirection,
  CarouselEdges,
  CarouselPage,
  CarouselRow,
} from '@ledgerhq/lumen-utils-shared';
import {
  getCarouselEdges,
  getCarouselPage,
  getCarouselPages,
  getCarouselTarget,
  shallowEqual,
} from '@ledgerhq/lumen-utils-shared';
import type { RefCallback } from 'react';
import { useCallback, useLayoutEffect, useState } from 'react';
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

type UseCarouselParams = { autoPlay: boolean; loop: boolean };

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
} & Omit<ReturnType<typeof useCarouselAutoPlay>, 'restartWait'>;

export const useCarousel = ({
  autoPlay,
  loop,
}: UseCarouselParams): UseCarouselResult => {
  const [content, setContent] = useState<HTMLUListElement | null>(null);
  const [place, setPlace] = useState<(CarouselEdges & CarouselPage) | null>(
    null,
  );

  useLayoutEffect(() => {
    if (!content) return;
    // Kept between scroll events, to not measure every item on each one.
    let pages = [0];
    const follow = (): void => {
      if (!content.clientWidth) return;
      const position = getPosition(content);
      const next = {
        ...getCarouselEdges(position, getMax(content)),
        ...getCarouselPage(pages, position),
      };
      setPlace((prev) => (prev && shallowEqual(prev, next) ? prev : next));
    };
    const measure = (): void => {
      pages = getCarouselPages(readRow(content));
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
    observe();
    return () => {
      resizeObserver?.disconnect();
      mutationObserver.disconnect();
      content.removeEventListener('scroll', follow);
      setPlace(null);
    };
  }, [content]);

  const go = useCallback(
    (direction: CarouselDirection): void => {
      if (!content) return;
      const pages = getCarouselPages(readRow(content));
      const target = getCarouselTarget(pages, getPosition(content), direction);
      // Not scrollIntoView, which would also scroll the page.
      content.scrollTo({
        left: isRtl(content) ? -pages[target] : pages[target],
        behavior: prefersReducedMotion() ? 'instant' : 'smooth',
      });
    },
    [content],
  );

  const { restartWait, ...rotation } = useCarouselAutoPlay({
    autoPlay,
    canRotate: !!place && !place.fits,
    onTurn: useCallback(() => go('next'), [go]),
  });

  const press = (direction: CarouselDirection): void => {
    go(direction);
    restartWait();
  };

  return {
    contentRef: setContent,
    measured: !!place,
    fits: !!place?.fits,
    atStart: place?.atStart ?? true,
    atEnd: place?.atEnd ?? true,
    page: place?.page ?? 1,
    total: place?.total ?? 1,
    canGoPrevious: loop || !place?.atStart,
    canGoNext: loop || !place?.atEnd,
    goPrevious: () => press('previous'),
    goNext: () => press('next'),
    ...rotation,
  };
};
