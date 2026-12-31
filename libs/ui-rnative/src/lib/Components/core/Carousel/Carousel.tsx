import { createSafeContext, shallowEqual } from '@ledgerhq/lumen-utils-shared';
import { useEffect, useId, useImperativeHandle } from 'react';
import { Platform, ScrollView, StyleSheet } from 'react-native';
import { useStyleSheet, useTheme } from '../../../../styles';
import { useCommonTranslation } from '../../../../translations';
import { Box } from '../../primitives';
import { ChevronLeft, ChevronRight, Pause, Play } from '../../symbols';
import { IconButton } from '../IconButton';
import { PageIndicator } from '../PageIndicator';
import { useCarousel } from './hooks/useCarousel';
import type {
  CarouselButtonProps,
  CarouselContentProps,
  CarouselContextValue,
  CarouselItemProps,
  CarouselPageIndicatorProps,
  CarouselPlayPauseProps,
  CarouselProps,
} from './types';

const [CarouselProvider, useCarouselContext] =
  createSafeContext<CarouselContextValue>('Carousel');

/**
 * On iOS a scroll event cancels a press anywhere in a parent `ScrollView`.
 * Longer than any slide, so events are only sent when it starts and ends.
 */
const SLIDE_THROTTLE_MS = 60_000;

const useStyles = () =>
  useStyleSheet(
    (t) => ({
      content: { minWidth: 0 },
      scroll: { flexGrow: 0 },
      row: { gap: t.spacings.s12 },
      hidden: { opacity: 0 },
    }),
    [],
  );

/**
 * Shows a row of items one page at a time, such as the messages of a global banner or a row of tiles.
 *
 * It holds the state and the accessible name. Lay out `CarouselContent` and the buttons inside it with `lx`.
 *
 * @see {@link https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-carousel--docs Guidelines}
 *
 * @example
 * import {
 *   Box,
 *   Carousel,
 *   CarouselContent,
 *   CarouselItem,
 *   CarouselNext,
 *   CarouselPrevious,
 * } from '@ledgerhq/lumen-ui-rnative';
 *
 * <Carousel accessibilityLabel='Explore assets' lx={{ gap: 's12' }}>
 *   <Box lx={{ flexDirection: 'row', alignSelf: 'flex-end', gap: 's8' }}>
 *     <CarouselPrevious />
 *     <CarouselNext />
 *   </Box>
 *   <CarouselContent>
 *     <CarouselItem>…</CarouselItem>
 *     <CarouselItem>…</CarouselItem>
 *   </CarouselContent>
 * </Carousel>
 */
export function Carousel({
  itemsPerView,
  autoPlay = false,
  loop = false,
  onPageChange,
  ref,
  children,
  onTouchStart,
  onTouchEnd,
  onTouchCancel,
  ...props
}: CarouselProps) {
  const { context, setTouched, goToPage } = useCarousel({
    autoPlay,
    loop,
    onPageChange,
  });

  useImperativeHandle(ref, () => ({ goToPage }), [goToPage]);

  return (
    <CarouselProvider value={{ itemsPerView, autoPlay, ...context }}>
      <Box
        role='group'
        onTouchStart={(event) => {
          onTouchStart?.(event);
          setTouched(true);
        }}
        onTouchEnd={(event) => {
          onTouchEnd?.(event);
          setTouched(false);
        }}
        onTouchCancel={(event) => {
          onTouchCancel?.(event);
          setTouched(false);
        }}
        {...props}
      >
        {children}
      </Box>
    </CarouselProvider>
  );
}

/**
 * The scrolling row of items.
 */
export function CarouselContent({
  style,
  children,
  ...props
}: CarouselContentProps) {
  const { itemsPerView, view, fits, swiping, scrollRef, scrollProps } =
    useCarouselContext({
      consumerName: 'CarouselContent',
      contextRequired: true,
    });
  const styles = useStyles();

  return (
    <Box style={StyleSheet.flatten([styles.content, style])} {...props}>
      <ScrollView
        ref={scrollRef}
        horizontal
        role='list'
        showsHorizontalScrollIndicator={false}
        scrollEnabled={!fits}
        decelerationRate='fast'
        // One message at a time, however fast the swipe is.
        disableIntervalMomentum={itemsPerView === 1}
        scrollEventThrottle={
          Platform.OS === 'ios' && !swiping ? SLIDE_THROTTLE_MS : 16
        }
        style={StyleSheet.flatten([
          styles.scroll,
          // Items get their width from the row, so wait for it instead of showing them at another size.
          !!itemsPerView && !view && styles.hidden,
        ])}
        contentContainerStyle={styles.row}
        {...scrollProps}
      >
        {children}
      </ScrollView>
    </Box>
  );
}

/**
 * One item of the row. It holds any content.
 */
export function CarouselItem({ style, onLayout, ...props }: CarouselItemProps) {
  const { itemsPerView, view, setFrames } = useCarouselContext({
    consumerName: 'CarouselItem',
    contextRequired: true,
  });
  const { theme } = useTheme();
  const id = useId();

  useEffect(
    () => () => setFrames(({ [id]: _removed, ...others }) => others),
    [id, setFrames],
  );

  const width =
    itemsPerView && view
      ? (view - (itemsPerView - 1) * theme.spacings.s12) / itemsPerView
      : undefined;

  return (
    <Box
      role='listitem'
      style={StyleSheet.flatten([
        { width, maxWidth: view || undefined },
        style,
      ])}
      onLayout={(event) => {
        onLayout?.(event);
        const { x, width: itemWidth } = event.nativeEvent.layout;
        const frame = { start: x, end: x + itemWidth };
        // A height change alone must not pull back a swipe.
        setFrames((frames) =>
          frames[id] && shallowEqual(frames[id], frame)
            ? frames
            : { ...frames, [id]: frame },
        );
      }}
      {...props}
    />
  );
}

/**
 * Shows the previous page. Hidden when every item is visible.
 */
export function CarouselPrevious({
  disabled,
  style,
  onPress,
  ...props
}: CarouselButtonProps) {
  const { t } = useCommonTranslation();
  const styles = useStyles();
  const { measured, fits, canGoPrevious, goPrevious } = useCarouselContext({
    consumerName: 'CarouselPrevious',
    contextRequired: true,
  });
  if (fits) return null;

  return (
    <IconButton
      appearance='transparent'
      size='xs'
      accessibilityLabel={t('components.carousel.previousPageAriaLabel')}
      style={[!measured && styles.hidden, style]}
      {...props}
      icon={ChevronLeft}
      disabled={disabled || !canGoPrevious}
      onPress={(event) => {
        onPress?.(event);
        goPrevious();
      }}
    />
  );
}

/**
 * Shows the next page. Hidden when every item is visible.
 */
export function CarouselNext({
  disabled,
  style,
  onPress,
  ...props
}: CarouselButtonProps) {
  const { t } = useCommonTranslation();
  const styles = useStyles();
  const { measured, fits, canGoNext, goNext } = useCarouselContext({
    consumerName: 'CarouselNext',
    contextRequired: true,
  });
  if (fits) return null;

  return (
    <IconButton
      appearance='transparent'
      size='xs'
      accessibilityLabel={t('components.carousel.nextPageAriaLabel')}
      style={[!measured && styles.hidden, style]}
      {...props}
      icon={ChevronRight}
      disabled={disabled || !canGoNext}
      onPress={(event) => {
        onPress?.(event);
        goNext();
      }}
    />
  );
}

/**
 * Stops and restarts the rotation. It only shows with `autoPlay`.
 */
export function CarouselPlayPause({
  style,
  onPress,
  ...props
}: CarouselPlayPauseProps) {
  const { t } = useCommonTranslation();
  const styles = useStyles();
  const { autoPlay, measured, fits, stopped, setStopped } = useCarouselContext({
    consumerName: 'CarouselPlayPause',
    contextRequired: true,
  });

  if (!autoPlay || fits) return null;

  return (
    <IconButton
      appearance='transparent'
      size='xs'
      style={[!measured && styles.hidden, style]}
      {...props}
      icon={stopped ? Play : Pause}
      accessibilityLabel={t(
        stopped
          ? 'components.carousel.startRotationAriaLabel'
          : 'components.carousel.stopRotationAriaLabel',
      )}
      onPress={(event) => {
        onPress?.(event);
        setStopped(!stopped);
      }}
    />
  );
}

/**
 * Dots that show the current page. Hidden when every item is visible.
 */
export function CarouselPageIndicator({
  style,
  ...props
}: CarouselPageIndicatorProps) {
  const styles = useStyles();
  const { measured, fits, page, total } = useCarouselContext({
    consumerName: 'CarouselPageIndicator',
    contextRequired: true,
  });
  if (fits) return null;

  return (
    <PageIndicator
      accessibilityElementsHidden
      importantForAccessibility='no-hide-descendants'
      style={[!measured && styles.hidden, style]}
      {...props}
      currentPage={page}
      totalPages={total}
    />
  );
}
