import type { SNAP_POINT_TYPE } from '@gorhom/bottom-sheet';
import { BottomSheetModal as GorhomBottomSheetModal } from '@gorhom/bottom-sheet';
import { createSafeContext, useMergedRef } from '@ledgerhq/lumen-utils-shared';
import {
  useCallback,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
} from 'react';
import { StyleSheet } from 'react-native';
import { useStyleSheet } from '../../../../styles';
import {
  LumenStyleSheetContextProvider,
  useLumenStyleSheetContext,
} from '../../../../styles/provider';
import { RuntimeConstants } from '../../../utils';
import type { BottomSheetHeaderSlot } from './BottomSheetHeaderSlot';
import {
  createHandleWithHeader,
  createHeaderSlot,
} from './BottomSheetHeaderSlot';
import { CustomBackdrop } from './CustomBackdrop';
import { CustomHandle, HiddenHandle } from './CustomHandle';
import {
  createStyleSheetBridge,
  withStyleSheetBridge,
} from './StyleSheetBridge';
import type { BottomSheetProps } from './types';

const OFFSET_TOP = 25;
const FULL_HEIGHT = RuntimeConstants.insetDimensions.height;
const FULL_WITH_OFFSET = FULL_HEIGHT - OFFSET_TOP;

const SNAP_POINTS_MAP = {
  full: [FULL_HEIGHT],
  fullWithOffset: [FULL_WITH_OFFSET],
  medium: ['50%'],
  small: ['25%'],
};

const MAX_DYNAMIC_CONTENT_SIZE = {
  full: FULL_HEIGHT,
  fullWithOffset: FULL_WITH_OFFSET,
};

const useStyles = ({
  shadow,
  hasCustomBackground,
}: {
  shadow: boolean;
  hasCustomBackground: boolean;
}) => {
  return useStyleSheet(
    (t) => ({
      root: StyleSheet.flatten([
        {
          marginBottom: t.spacings.s16,
          width: t.sizes.full,
          flex: 1,
          borderTopStartRadius: t.borderRadius.xl,
          borderTopEndRadius: t.borderRadius.xl,
          overflow: 'hidden',
        },
        shadow && {
          boxShadow: t.shadows.lg,
        },
      ]),
      background: {
        marginBottom: t.spacings.s16,
        backgroundColor: t.colors.bg.canvasSheet,
      },
    }),
    [shadow, hasCustomBackground],
  );
};

const [BottomSheetProvider, useBottomSheetContext] = createSafeContext<
  Pick<
    BottomSheetProps,
    'onBack' | 'hideCloseButton' | 'onHeaderClosePressed'
  > & {
    hasFooter: boolean;
    setHasFooter: Dispatch<SetStateAction<boolean>>;
    headerSlot: BottomSheetHeaderSlot;
  }
>('BottomSheet');

export function BottomSheet({
  onOpen,
  onClose,
  onDismiss,
  onHeaderClosePressed,
  onBack,
  onAnimate,
  children,
  hideCloseButton = false,
  enablePanDownToClose = true,
  enableDynamicSizing = false,
  enableBlurKeyboardOnGesture = true,
  enableHandlePanningGesture = true,
  maxDynamicContentSize = undefined,
  detached = false,
  hideBackdrop = false,
  backdropPressBehavior = 'close',
  onBackdropPress,
  onChange,
  snapPoints = 'fullWithOffset',
  backgroundComponent,
  hideHandle = false,
  ref,
  ...props
}: BottomSheetProps) {
  // ref
  const innerRef = useRef<GorhomBottomSheetModal>(null);
  const mergedRefs = useMergedRef<GorhomBottomSheetModal>(ref, innerRef);
  const [isOpen, setIsOpen] = useState(false);
  const [hasFooter, setHasFooter] = useState(false);
  const [headerSlot] = useState(createHeaderSlot);

  // gorhom renders the sheet through a portal, under the app's portal host:
  // provide the theme of the place the sheet is declared again, so a sheet
  // opened inside a ScopedColorScheme keeps its scheme.
  const styleSheetContext = useLumenStyleSheetContext({
    consumerName: 'BottomSheet',
    contextRequired: true,
  });
  const [styleSheetBridge] = useState(() =>
    createStyleSheetBridge(styleSheetContext),
  );
  useLayoutEffect(() => {
    styleSheetBridge.set(styleSheetContext);
  }, [styleSheetBridge, styleSheetContext]);

  const [handles] = useState(() => ({
    visible: withStyleSheetBridge(
      styleSheetBridge,
      createHandleWithHeader(headerSlot, CustomHandle),
    ),
    hidden: withStyleSheetBridge(
      styleSheetBridge,
      createHandleWithHeader(headerSlot, HiddenHandle),
    ),
  }));
  const bridgedBackgroundComponent = useMemo(
    () =>
      backgroundComponent
        ? withStyleSheetBridge(styleSheetBridge, backgroundComponent)
        : backgroundComponent,
    [styleSheetBridge, backgroundComponent],
  );

  const styles = useStyles({
    shadow: hideBackdrop && isOpen,
    hasCustomBackground: Boolean(backgroundComponent),
  });

  /**
   * Match the snap points to the preset or the custom snap points array
   */
  const computedSnapPoints = useMemo(() => {
    if (!snapPoints) {
      return undefined;
    }

    if (Array.isArray(snapPoints)) {
      return snapPoints;
    }

    return SNAP_POINTS_MAP[snapPoints as keyof typeof SNAP_POINTS_MAP];
  }, [snapPoints]);

  /**
   * Match the max dynamic content size to the preset or the custom max dynamic content size
   */
  const computedMaxDynamicContentSize = useMemo(() => {
    if (!maxDynamicContentSize) {
      return undefined;
    }

    if (typeof maxDynamicContentSize === 'number') {
      return maxDynamicContentSize;
    }

    return MAX_DYNAMIC_CONTENT_SIZE[
      maxDynamicContentSize as keyof typeof MAX_DYNAMIC_CONTENT_SIZE
    ];
  }, [maxDynamicContentSize]);

  const renderBackdrop = useCallback(
    (backdropProps: React.ComponentProps<typeof CustomBackdrop>) => {
      return (
        <LumenStyleSheetContextProvider value={styleSheetContext}>
          <CustomBackdrop
            backdropPressBehavior={backdropPressBehavior}
            onPress={onBackdropPress}
            {...backdropProps}
          />
        </LumenStyleSheetContextProvider>
      );
    },
    [backdropPressBehavior, onBackdropPress, styleSheetContext],
  );

  const handleChange: BottomSheetProps['onChange'] = useCallback(
    (index: number, position: number, type: SNAP_POINT_TYPE) => {
      if (index === -1 && onClose) {
        onClose();
      }
      if (index === 0 && onOpen) {
        onOpen();
      }
      onChange?.(index, position, type);
    },
    [onClose, onOpen, onChange],
  );

  const handleAnimate: BottomSheetProps['onAnimate'] = useCallback(
    (
      fromIndex: number,
      toIndex: number,
      fromPosition: number,
      toPosition: number,
    ) => {
      const newIsOpen = fromIndex === -1 && toIndex >= 0;
      if (newIsOpen !== isOpen) {
        setIsOpen(newIsOpen);
      }
      onAnimate?.(fromIndex, toIndex, fromPosition, toPosition);
    },
    [isOpen, onAnimate],
  );

  return (
    <GorhomBottomSheetModal
      {...props}
      ref={mergedRefs}
      style={styles.root}
      backgroundStyle={backgroundComponent ? undefined : styles.background}
      backgroundComponent={bridgedBackgroundComponent}
      onChange={handleChange}
      onAnimate={handleAnimate}
      /**
       * Configuration
       */
      snapPoints={computedSnapPoints}
      enableDynamicSizing={enableDynamicSizing}
      detached={detached}
      enableHandlePanningGesture={enableHandlePanningGesture}
      overDragResistanceFactor={2.5}
      enablePanDownToClose={enablePanDownToClose}
      maxDynamicContentSize={computedMaxDynamicContentSize}
      /**
       * Keyboard
       */
      enableBlurKeyboardOnGesture={enableBlurKeyboardOnGesture}
      keyboardBehavior='extend'
      /**
       * Lifecycle
       */
      onDismiss={onDismiss}
      /**
       * Components
       */
      handleComponent={hideHandle ? handles.hidden : handles.visible}
      backdropComponent={hideBackdrop ? undefined : renderBackdrop}
    >
      <LumenStyleSheetContextProvider value={styleSheetContext}>
        <BottomSheetProvider
          value={{
            onBack,
            hideCloseButton,
            onHeaderClosePressed,
            hasFooter,
            setHasFooter,
            headerSlot,
          }}
        >
          {children}
        </BottomSheetProvider>
      </LumenStyleSheetContextProvider>
    </GorhomBottomSheetModal>
  );
}

export { BottomSheetProvider, useBottomSheetContext };
