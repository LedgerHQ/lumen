import type { CarouselDirection } from '@ledgerhq/lumen-utils-shared';
import {
  getCarouselEdges,
  getCarouselPage,
  getCarouselPages,
  getCarouselTarget,
  shallowEqual,
} from '@ledgerhq/lumen-utils-shared';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ScrollView } from 'react-native';
import { AccessibilityInfo } from 'react-native';
import { useCommonTranslation } from '../../../../../translations';
import type { CarouselContextValue, CarouselItemFrames } from '../types';
import { useCalmMotion } from './useCalmMotion';
import { useCarouselAutoPlay } from './useCarouselAutoPlay';

type UseCarouselParams = { autoPlay: boolean; loop: boolean };

type UseCarouselResult = {
  context: Omit<CarouselContextValue, 'itemsPerView' | 'autoPlay'>;
  setTouched: (touched: boolean) => void;
};

export const useCarousel = ({
  autoPlay,
  loop,
}: UseCarouselParams): UseCarouselResult => {
  const { t } = useCommonTranslation();
  const { reducedMotion, screenReader } = useCalmMotion();
  const [view, setView] = useState(0);
  const [contentWidth, setContentWidth] = useState(0);
  const [frames, setFrames] = useState<CarouselItemFrames>({});
  const [place, setPlace] = useState({ atStart: true, atEnd: false, page: 1 });
  const [dragging, setDragging] = useState(false);
  const [swiping, setSwiping] = useState(false);
  const scrollRef = useRef<ScrollView>(null);
  const positionRef = useRef(0);
  /** Item at the start, as an index in `snapOffsets`. */
  const currentRef = useRef(0);
  /** Where a slide is going, so the page shown doesn't go back while it moves. */
  const slideRef = useRef<number | null>(null);

  const measured = view > 0 && contentWidth > 0;
  const max = Math.max(0, contentWidth - view);
  const { fits } = getCarouselEdges(0, max);

  const { pages, snapOffsets } = useMemo(() => {
    const items = Object.values(frames).sort((a, b) => a.start - b.start);
    return {
      pages: getCarouselPages({ items, view, max }),
      snapOffsets: [...new Set(items.map(({ start }) => Math.min(start, max)))],
    };
  }, [frames, view, max]);

  const follow = useCallback(
    (position: number): void => {
      positionRef.current = position;
      const { atStart, atEnd } = getCarouselEdges(position, max);
      const slide = slideRef.current;
      const sliding = slide !== null && Math.abs(slide - position) > 1;
      if (!sliding) slideRef.current = null;
      const { page } = getCarouselPage(pages, position);
      setPlace((prev) => {
        const next = { atStart, atEnd, page: sliding ? prev.page : page };
        return shallowEqual(prev, next) ? prev : next;
      });
    },
    [max, pages],
  );

  const scrollTo = useCallback(
    (x: number, animated: boolean): void => {
      slideRef.current = animated ? x : null;
      scrollRef.current?.scrollTo({ x, y: 0, animated });
      // iOS doesn't always send an event for a jump.
      if (!animated) follow(x);
    },
    [follow],
  );

  // Keeps the same item at the start when the sizes change, such as on rotation.
  useEffect(() => {
    if (!measured || !snapOffsets.length) return;
    const offset =
      snapOffsets[Math.min(currentRef.current, snapOffsets.length - 1)];
    if (Math.abs(offset - positionRef.current) > 1) scrollTo(offset, false);
    else follow(positionRef.current);
  }, [measured, snapOffsets, scrollTo, follow]);

  const settle = (position: number): void => {
    slideRef.current = null;
    follow(position);
    const distances = snapOffsets.map((offset) => Math.abs(offset - position));
    currentRef.current = Math.max(0, distances.indexOf(Math.min(...distances)));
  };

  const go = useCallback(
    (direction: CarouselDirection): number => {
      const target = getCarouselTarget(pages, positionRef.current, direction);
      currentRef.current = Math.max(0, snapOffsets.indexOf(pages[target]));
      scrollTo(pages[target], !reducedMotion);
      setPlace((prev) => ({ ...prev, page: target + 1 }));
      return target + 1;
    },
    [pages, snapOffsets, reducedMotion, scrollTo],
  );

  const { restartWait, setTouched, ...rotation } = useCarouselAutoPlay({
    autoPlay,
    canRotate: measured && !fits && !dragging,
    calm: reducedMotion || screenReader,
    onTurn: useCallback(() => go('next'), [go]),
  });

  const press = (direction: CarouselDirection): void => {
    const page = go(direction);
    AccessibilityInfo.announceForAccessibility(
      t('components.carousel.pageStatus', { page, total: pages.length }),
    );
    restartWait();
  };

  return {
    context: {
      view,
      scrollRef,
      scrollProps: {
        snapToOffsets: snapOffsets,
        onLayout: (event) => setView(event.nativeEvent.layout.width),
        onContentSizeChange: setContentWidth,
        onScroll: (event) => follow(event.nativeEvent.contentOffset.x),
        onScrollBeginDrag: () => {
          slideRef.current = null;
          setDragging(true);
          setSwiping(true);
        },
        onScrollEndDrag: (event) => {
          setDragging(false);
          // A slow drag ends without momentum.
          setSwiping(false);
          settle(event.nativeEvent.contentOffset.x);
        },
        onMomentumScrollBegin: () => setSwiping(true),
        onMomentumScrollEnd: (event) => {
          setSwiping(false);
          settle(event.nativeEvent.contentOffset.x);
        },
      },
      setFrames,
      swiping,
      measured,
      fits: measured && fits,
      page: place.page,
      total: pages.length,
      canGoPrevious: loop || !place.atStart,
      canGoNext: loop || !place.atEnd,
      goPrevious: () => press('previous'),
      goNext: () => press('next'),
      ...rotation,
    },
    setTouched,
  };
};
