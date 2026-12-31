import { cn } from '@ledgerhq/lumen-design-core/cn';
import { createSafeContext, useMergedRef } from '@ledgerhq/lumen-utils-shared';
import { useImperativeHandle } from 'react';
import { useCommonTranslation } from '../../../../translations';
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
 * Shows a row of items one page at a time, such as the messages of a global banner or a row of tiles.
 *
 * It holds the state and the accessible name. Lay out `CarouselContent` and the buttons inside it with `className`.
 *
 * @see {@link https://lumen-storybook-react.ledger.com/?path=/docs/react-carousel--docs Guidelines}
 *
 * @example
 * import {
 *   Carousel,
 *   CarouselContent,
 *   CarouselItem,
 *   CarouselNext,
 *   CarouselPrevious,
 * } from '@ledgerhq/lumen-ui-react';
 *
 * <Carousel aria-label='Explore assets' className='flex flex-col gap-12'>
 *   <div className='flex gap-8 self-end'>
 *     <CarouselPrevious />
 *     <CarouselNext />
 *   </div>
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
  className,
  children,
  onPointerEnter,
  onPointerLeave,
  onTouchStart,
  onTouchEnd,
  onTouchCancel,
  ...props
}: CarouselProps) {
  const { t } = useCommonTranslation();
  const { rotating, setHovered, setTouched, goToPage, ...carousel } =
    useCarousel({ autoPlay, loop, onPageChange });

  useImperativeHandle(ref, () => ({ goToPage }), [goToPage]);

  return (
    <CarouselProvider value={{ itemsPerView, autoPlay, ...carousel }}>
      <div
        role='group'
        aria-roledescription={t('components.carousel.roleDescription')}
        className={cn('relative min-w-0', className)}
        onPointerEnter={(event) => {
          onPointerEnter?.(event);
          if (event.pointerType === 'mouse') setHovered(true);
        }}
        onPointerLeave={(event) => {
          onPointerLeave?.(event);
          setHovered(false);
        }}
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
        <span
          role='status'
          aria-live={rotating ? 'off' : 'polite'}
          className='sr-only'
        >
          {carousel.measured &&
            !carousel.fits &&
            t('components.carousel.pageStatus', {
              page: carousel.page,
              total: carousel.total,
            })}
        </span>
      </div>
    </CarouselProvider>
  );
}

/**
 * The scrolling row of items.
 */
export function CarouselContent({
  ref,
  fadeEdges = false,
  className,
  children,
  onFocus,
  onBlur,
  ...props
}: CarouselContentProps) {
  const { contentRef, atStart, atEnd, setFocused } = useCarouselContext({
    consumerName: 'CarouselContent',
    contextRequired: true,
  });
  const mergedRef = useMergedRef(ref, contentRef);

  return (
    // eslint-disable-next-line jsx-a11y/no-redundant-roles, jsx-a11y/no-noninteractive-element-interactions -- Safari drops the list semantics of a list without markers, and the handlers only pause the rotation.
    <ul
      ref={mergedRef}
      role='list'
      className={cn(
        // The padding leaves room for the focus ring of the items, which the scroll area would cut.
        '-m-4 scrollbar-none flex min-w-0 snap-x snap-mandatory scroll-px-4 gap-12 overflow-x-auto overscroll-x-contain p-4',
        fadeEdges &&
          !atStart &&
          // eslint-disable-next-line shadcn/no-arbitrary-values
          'ltr:mask-l-from-[calc(100%-48px)] rtl:mask-r-from-[calc(100%-48px)]',
        fadeEdges &&
          !atEnd &&
          // eslint-disable-next-line shadcn/no-arbitrary-values
          'ltr:mask-r-from-[calc(100%-48px)] rtl:mask-l-from-[calc(100%-48px)]',
        className,
      )}
      onFocus={(event) => {
        onFocus?.(event);
        // Keyboard focus only: after a click, the mouse already pauses the rotation.
        if (event.target.matches(':focus-visible')) setFocused(true);
      }}
      onBlur={(event) => {
        onBlur?.(event);
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setFocused(false);
        }
      }}
      {...props}
    >
      {children}
    </ul>
  );
}

/**
 * One item of the row. It holds any content.
 */
export function CarouselItem({
  className,
  style,
  ...props
}: CarouselItemProps) {
  const { itemsPerView } = useCarouselContext({
    consumerName: 'CarouselItem',
    contextRequired: true,
  });

  return (
    <li
      className={cn('max-w-full shrink-0 snap-start', className)}
      style={
        itemsPerView
          ? {
              width: `calc((100% - ${itemsPerView - 1} * var(--spacing-12)) / ${itemsPerView})`,
              ...style,
            }
          : style
      }
      {...props}
    />
  );
}

/**
 * Shows the previous page. Hidden when every item is visible.
 */
export function CarouselPrevious({
  className,
  disabled,
  onClick,
  ...props
}: CarouselButtonProps) {
  const { t } = useCommonTranslation();
  const { measured, fits, canGoPrevious, goPrevious } = useCarouselContext({
    consumerName: 'CarouselPrevious',
    contextRequired: true,
  });
  if (fits) return null;

  return (
    <IconButton
      appearance='transparent'
      size='xs'
      aria-label={t('components.carousel.previousPageAriaLabel')}
      className={cn('rtl:-scale-x-100', !measured && 'invisible', className)}
      {...props}
      icon={ChevronLeft}
      disabled={disabled || !canGoPrevious}
      onClick={(event) => {
        onClick?.(event);
        goPrevious();
      }}
    />
  );
}

/**
 * Shows the next page. Hidden when every item is visible.
 */
export function CarouselNext({
  className,
  disabled,
  onClick,
  ...props
}: CarouselButtonProps) {
  const { t } = useCommonTranslation();
  const { measured, fits, canGoNext, goNext } = useCarouselContext({
    consumerName: 'CarouselNext',
    contextRequired: true,
  });
  if (fits) return null;

  return (
    <IconButton
      appearance='transparent'
      size='xs'
      aria-label={t('components.carousel.nextPageAriaLabel')}
      className={cn('rtl:-scale-x-100', !measured && 'invisible', className)}
      {...props}
      icon={ChevronRight}
      disabled={disabled || !canGoNext}
      onClick={(event) => {
        onClick?.(event);
        goNext();
      }}
    />
  );
}

/**
 * Stops and restarts the rotation. It only shows with `autoPlay`.
 */
export function CarouselPlayPause({
  className,
  onClick,
  ...props
}: CarouselPlayPauseProps) {
  const { t } = useCommonTranslation();
  const { autoPlay, measured, fits, stopped, setStopped } = useCarouselContext({
    consumerName: 'CarouselPlayPause',
    contextRequired: true,
  });

  if (!autoPlay || fits) return null;

  return (
    <IconButton
      appearance='transparent'
      size='xs'
      className={cn(!measured && 'invisible', className)}
      {...props}
      icon={stopped ? Play : Pause}
      aria-label={t(
        stopped
          ? 'components.carousel.startRotationAriaLabel'
          : 'components.carousel.stopRotationAriaLabel',
      )}
      onClick={(event) => {
        onClick?.(event);
        setStopped(!stopped);
      }}
    />
  );
}

/**
 * Dots that show the current page. Hidden when every item is visible.
 */
export function CarouselPageIndicator({
  className,
  ...props
}: CarouselPageIndicatorProps) {
  const { measured, fits, page, total } = useCarouselContext({
    consumerName: 'CarouselPageIndicator',
    contextRequired: true,
  });
  if (fits) return null;

  return (
    <PageIndicator
      aria-hidden
      className={cn(!measured && 'invisible', className)}
      {...props}
      currentPage={page}
      totalPages={total}
    />
  );
}
