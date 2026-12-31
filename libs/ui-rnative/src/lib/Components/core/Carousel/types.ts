import type { CarouselRef } from '@ledgerhq/lumen-utils-shared';
import type {
  Dispatch,
  ReactNode,
  Ref,
  RefObject,
  SetStateAction,
} from 'react';
import type { ScrollView, ScrollViewProps } from 'react-native';
import type { StyledViewProps } from '../../../../styles';
import type { IconButtonProps } from '../IconButton';
import type { PageIndicatorProps } from '../PageIndicator';

export type { CarouselRef };

export type CarouselProps = {
  /**
   * Names the carousel.
   * @required
   */
  accessibilityLabel: string;
  /**
   * How many items share the visible width. Items keep their own width when unset.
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
} & Omit<StyledViewProps, 'children' | 'accessibilityLabel' | 'ref'>;

export type CarouselContentProps = {
  /**
   * One `CarouselItem` per item.
   * @required
   */
  children: ReactNode;
} & Omit<StyledViewProps, 'children'>;

export type CarouselItemProps = {
  /**
   * Any content, such as a message, a tile or a card.
   */
  children?: ReactNode;
} & Omit<StyledViewProps, 'children'>;

export type CarouselButtonProps = {
  /**
   * Accessible label of the button. Translated by default.
   */
  accessibilityLabel?: string;
} & Omit<
  IconButtonProps,
  'accessibilityLabel' | 'icon' | 'loading' | 'children'
>;

export type CarouselPlayPauseProps = Omit<
  CarouselButtonProps,
  'accessibilityLabel'
>;

export type CarouselPageIndicatorProps = Omit<
  PageIndicatorProps,
  'currentPage' | 'totalPages'
>;

/** Where each item sits in the row, by item id. */
export type CarouselItemFrames = Record<string, { start: number; end: number }>;

export type CarouselContextValue = {
  itemsPerView?: number;
  autoPlay: boolean;
  view: number;
  scrollRef: RefObject<ScrollView | null>;
  scrollProps: ScrollViewProps;
  setFrames: Dispatch<SetStateAction<CarouselItemFrames>>;
  /** From the start of a swipe until the row rests. */
  swiping: boolean;
  measured: boolean;
  fits: boolean;
  /** Counted from 1. */
  page: number;
  total: number;
  canGoPrevious: boolean;
  canGoNext: boolean;
  goPrevious: () => void;
  goNext: () => void;
  stopped: boolean;
  setStopped: (stopped: boolean) => void;
};
