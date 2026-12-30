import type { CarouselDirection } from '@ledgerhq/lumen-utils-shared';
import {
  getCarouselEdges,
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
  const [edges, setEdges] = useState({ atStart: true, atEnd: false });
  const [dragging, setDragging] = useState(false);
  const [swiping, setSwiping] = useState(false);
  const scrollRef = useRef<ScrollView>(null);
  const positionRef = useRef(0);
  /** Item at the start, as an index in `snapOffsets`. */
  const currentRef = useRef(0);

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
      const next = { atStart, atEnd };
      setEdges((prev) => (shallowEqual(prev, next) ? prev : next));
    },
    [max],
  );

  const scrollTo = useCallback(
    (x: number, animated: boolean): void => {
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
    follow(position);
    const distances = snapOffsets.map((offset) => Math.abs(offset - position));
    currentRef.current = Math.max(0, distances.indexOf(Math.min(...distances)));
  };

  const go = useCallback(
    (direction: CarouselDirection): number => {
      const target = getCarouselTarget(pages, positionRef.current, direction);
      currentRef.current = Math.max(0, snapOffsets.indexOf(pages[target]));
      scrollTo(pages[target], !reducedMotion);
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
          setDragging(true);
          setSwiping(true);
        },
        onScrollEndDrag: (event) => {
          setDragging(false);
          settle(event.nativeEvent.contentOffset.x);
        },
        onMomentumScrollEnd: (event) => {
          setSwiping(false);
          settle(event.nativeEvent.contentOffset.x);
        },
      },
      setFrames,
      swiping,
      measured,
      fits: measured && fits,
      canGoPrevious: loop || !edges.atStart,
      canGoNext: loop || !edges.atEnd,
      goPrevious: () => press('previous'),
      goNext: () => press('next'),
      ...rotation,
    },
    setTouched,
  };
};
