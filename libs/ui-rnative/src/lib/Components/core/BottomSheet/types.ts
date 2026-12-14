import type {
  BottomSheetModal as GorhomBottomSheetModal,
  BottomSheetView as GorhomBottomSheetView,
  BottomSheetScrollView as GorhomBottomSheetScrollView,
  BottomSheetBackgroundProps,
  BottomSheetFlatListMethods,
  BottomSheetScrollableProps,
  BottomSheetSectionListMethods,
  BottomSheetVirtualizedListMethods,
} from '@gorhom/bottom-sheet';
import type { Density } from '@ledgerhq/lumen-utils-shared';
import type { FC, PropsWithChildren, ReactNode, Ref } from 'react';
import type {
  DefaultSectionT,
  FlatListProps,
  SectionListProps,
  VirtualizedListProps,
} from 'react-native';
import type { AnimatedProps } from 'react-native-reanimated';

import type { LumenViewStyle, StyledViewProps } from '../../../../styles';

type BottomSheetScrollableLxProps = {
  /**
   * Support LX property - [see documentation](/?path=/docs/style-system-lx--docs).
   */
  lx?: LumenViewStyle;
};
export type BottomSheetProps = PropsWithChildren & {
  /**
   * Ref to the bottom sheet component.
   */
  ref?: Ref<GorhomBottomSheetModal>;
  /**
   * Used to locate this view in end-to-end tests.
   */
  testID?: string;
  /**
   * The snap points represent allowed heights of the bottom sheet.
   * You can use presets like 'full', 'medium', 'small' or define your own snap points in % (string) or pixel (number).
   * This prop is required when enableDynamicSizing is false.
   * @default 'fullWithOffset'
   */
  snapPoints?:
    | 'full'
    | 'fullWithOffset'
    | 'medium'
    | 'small'
    | string[]
    | number[]
    | null;
  /**
   * If true, the bottom sheet will be resized to fit the content.
   * Setting this prop to true, will result in adding a new snap point to the provided snap points and will be sorted accordingly,
   * if provided snap points are [100, 1000], and the content size is 500 then the final snap points will be [100, 500, 1000].
   * @default false
   */
  enableDynamicSizing?: boolean;
  /**
   * The maximum dynamic content size of the bottom sheet.
   * You should define maxDynamicContentSize when enableDynamicSizing is true.
   * By default, the max dynamic content size is the container height.
   * @default undefined
   */
  maxDynamicContentSize?: 'full' | 'fullWithOffset' | number;
  /**
   * The callback function to handle the change event.
   * The index of the snap point in the array.
   * @default undefined
   */
  onChange?: (index: number, position: number, type: 0 | 1) => void;
  /**
   * The callback function to handle the change event.
   * @default undefined
   */
  onAnimate?: (
    fromIndex: number,
    toIndex: number,
    fromPosition: number,
    toPosition: number,
  ) => void;
  /**
   * The callback function to handle the back event.
   */
  onBack?: () => void;
  /**
   * If true, the close button will be hidden.
   * @default false
   */
  hideCloseButton?: boolean;
  /**
   * Callback fired when the modal is fully dismissed and removed from the presentation stack.
   * Unlike {@link onClose} (which fires when the sheet reaches the closed position during animation),
   * `onDismiss` fires only after the modal has been completely unmounted.
   * Use this for cleanup logic that requires the modal to be fully gone (e.g., queued drawer systems).
   * @default undefined
   */
  onDismiss?: () => void;
  /**
   * Callback function to handle the close event.
   * Fires when the sheet reaches the closed position (index = -1), before the modal is removed from the presentation stack.
   * If you need to wait for the modal to be fully unmounted, use {@link onDismiss} instead.
   * @default undefined
   */
  onClose?: () => void;
  /**
   * Callback function to handle when the close button in the header is pressed.
   * This is distinct from {@link onClose} and {@link onDismiss}—those will always
   * also be called after this event if the close button results in a full sheet dismissal.
   * Use this to react specifically to header close intent (e.g., tracking, custom UI),
   * but do cleanup/unmount logic in {@link onClose} or {@link onDismiss}.
   * @default undefined
   */
  onHeaderClosePressed?: () => void;
  /**
   * Callback function to handle the open event.
   * @default undefined
   */
  onOpen?: () => void;
  /**
   * If true, the backdrop will be hidden.
   * @default false
   */
  hideBackdrop?: boolean;
  /**
   * The behavior of the backdrop press event.
   * You can defined an index to snap to when the backdrop is pressed.
   * @default 'close'
   */
  backdropPressBehavior?: 'none' | 'close' | number;
  /**
   * The callback function to handle the backdrop press event.
   * @default undefined
   */
  onBackdropPress?: () => void;
  /**
   * Whether to enable handle panning gesture.
   * If true, the whole sheet area can be dragged to resize the sheet.
   * @default false
   */
  enableHandlePanningGesture?: boolean;
  /**
   * Whether to enable pan down to close.
   * If true, the sheet can be closed by dragging down.
   * @default true
   */
  enablePanDownToClose?: boolean;
  /**
   * Defines whether the bottom sheet is attached to the bottom or no.
   * @default false
   */
  detached?: boolean;
  /**
   * Whether to enable blur keyboard on gesture.
   * If true, the keyboard will be blurred when the user interacts with the bottom sheet.
   * @default true
   */
  enableBlurKeyboardOnGesture?: boolean;
  /**
   * Custom background component rendered behind the sheet content and handle.
   * Use to render gradients or other effects that should span the full sheet area,
   * including the handle strip. When provided, the default sheet background is removed.
   * @default undefined
   */
  backgroundComponent?: FC<BottomSheetBackgroundProps> | null;
  /**
   * If true, the drag handle (grabber) at the top of the sheet is hidden.
   * @default false
   */
  hideHandle?: boolean;
};

export type { BottomSheetBackgroundProps };

export type BottomSheetHeaderProps = {
  /**
   * The density of the header.
   * @default 'compact'
   */
  density?: Density;
  /**
   * The title of the header.
   */
  title?: ReactNode;
  /**
   * The description of the header.
   */
  description?: ReactNode;
  /**
   * Add spacing when used with virtual lists or section lists.
   * For these cases, spacing is needed because the header can't be wrapped on a BottomSheetView
   * @default false
   */
  spacing?: boolean;
  /**
   * Keeps the header in place while the content scrolls underneath it, wherever it sits in the sheet
   * and whatever the scrollable. The header moves to the sheet's handle area, so `enableDynamicSizing`
   * still counts it and custom sheet backgrounds show through. A sheet shows one sticky header: the
   * last one rendered.
   * @default false
   */
  sticky?: boolean;
} & Omit<StyledViewProps, 'children'>;
export type BottomSheetContentProps = StyledViewProps;
export type BottomSheetViewProps = Parameters<typeof GorhomBottomSheetView>[0] &
  BottomSheetScrollableLxProps;
/*
 * The list props mirror gorhom's own list types instead of being derived
 * from its components: gorhom's generic list components resolve `item`
 * to `any` or `unknown` depending on its version, and `Parameters<>` drops
 * the generic. Building them here keeps `item` inferred from `data` on every
 * gorhom 5.x a consumer may have installed.
 */
type GorhomListOmittedProps = 'decelerationRate' | 'scrollEventThrottle';
export type BottomSheetFlatListProps<T = unknown> = Omit<
  AnimatedProps<FlatListProps<T>>,
  GorhomListOmittedProps | 'onScroll'
> &
  BottomSheetScrollableProps &
  BottomSheetScrollableLxProps & {
    ref?: Ref<BottomSheetFlatListMethods>;
  };
export type BottomSheetSectionListProps<
  ItemT = unknown,
  SectionT = DefaultSectionT,
> = Omit<
  AnimatedProps<SectionListProps<ItemT, SectionT>>,
  GorhomListOmittedProps
> &
  BottomSheetScrollableProps &
  BottomSheetScrollableLxProps & {
    ref?: Ref<BottomSheetSectionListMethods>;
  };
export type BottomSheetScrollViewProps = Parameters<
  typeof GorhomBottomSheetScrollView
>[0] &
  BottomSheetScrollableLxProps;
export type BottomSheetVirtualizedListProps<T = unknown> = Omit<
  AnimatedProps<VirtualizedListProps<T>>,
  GorhomListOmittedProps
> &
  BottomSheetScrollableProps &
  BottomSheetScrollableLxProps & {
    ref?: Ref<BottomSheetVirtualizedListMethods>;
  };
export type BottomSheetFooterProps = StyledViewProps;
