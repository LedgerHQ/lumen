import type { CarouselRef } from '@ledgerhq/lumen-utils-shared';
import type {
  ComponentPropsWithoutRef,
  ComponentPropsWithRef,
  ReactNode,
  Ref,
} from 'react';
import type { IconButtonProps } from '../IconButton';
import type { PageIndicatorProps } from '../PageIndicator';

export type { CarouselRef };

type CarouselName =
  | {
      /**
       * Names the carousel. Required unless `aria-labelledby` is set.
       */
      'aria-label': string;
      'aria-labelledby'?: never;
    }
  | {
      'aria-label'?: never;
      /**
       * The `id` of the heading that names the carousel.
       */
      'aria-labelledby': string;
    };

export type CarouselProps = {
  /**
   * How many items share the visible width. Items keep their own width when unset.
   * Keep the default gap of `CarouselContent`: the width of the items is based on it.
   */
  itemsPerView?: number;
  /**
   * Moves to the next page every 5 seconds. Add a `CarouselPlayPause`, so
   * users can stop it.
   * @default false
   */
  autoPlay?: boolean;
  /**
   * Goes back to the first item after the last, and to the last one before the first.
   * @default false
   */
  loop?: boolean;
  /**
   * Called with the new page, counted from 1, when a button, a swipe, the rotation or `goToPage` changes it.
   */
  onPageChange?: (page: number) => void;
  /**
   * Gives access to `goToPage`.
   */
  ref?: Ref<CarouselRef>;
  /**
   * `CarouselContent` and the buttons, in any layout.
   * @required
   */
  children: ReactNode;
} & CarouselName &
  Omit<
    ComponentPropsWithoutRef<'div'>,
    'children' | 'aria-label' | 'aria-labelledby'
  >;

export type CarouselContentProps = {
  /**
   * One `CarouselItem` per item.
   * @required
   */
  children: ReactNode;
  /**
   * Fades the items out at each edge that has more to show.
   * @default false
   */
  fadeEdges?: boolean;
} & Omit<ComponentPropsWithRef<'ul'>, 'children'>;

export type CarouselItemProps = {
  /**
   * Any content, such as a message, a tile or a card.
   */
  children?: ReactNode;
} & Omit<ComponentPropsWithRef<'li'>, 'children'>;

export type CarouselButtonProps = {
  /**
   * Accessible label of the button. Translated by default.
   */
  'aria-label'?: string;
  /**
   * The visual style of the button.
   * @default transparent
   */
  appearance?: IconButtonProps['appearance'];
  /**
   * The size of the button.
   * @default xs
   */
  size?: IconButtonProps['size'];
} & Omit<
  IconButtonProps,
  'aria-label' | 'appearance' | 'size' | 'icon' | 'loading' | 'children'
>;

export type CarouselPlayPauseProps = Omit<CarouselButtonProps, 'aria-label'>;

export type CarouselPageIndicatorProps = Omit<
  PageIndicatorProps,
  'currentPage' | 'totalPages'
>;

export type CarouselContextValue = {
  itemsPerView?: number;
  autoPlay: boolean;
  contentRef: (element: HTMLUListElement | null) => void;
  measured: boolean;
  fits: boolean;
  /** Counted from 1. */
  page: number;
  total: number;
  atStart: boolean;
  atEnd: boolean;
  canGoPrevious: boolean;
  canGoNext: boolean;
  goPrevious: () => void;
  goNext: () => void;
  stopped: boolean;
  setStopped: (stopped: boolean) => void;
  setFocused: (focused: boolean) => void;
};
