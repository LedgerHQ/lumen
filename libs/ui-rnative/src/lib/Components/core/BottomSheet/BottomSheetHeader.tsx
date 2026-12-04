import { useBottomSheet } from '@gorhom/bottom-sheet';
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useState,
  useSyncExternalStore,
} from 'react';
import { StyleSheet } from 'react-native';
import { useStyleSheet } from '../../../../styles';
import { useCommonTranslation } from '../../../../translations';
import { Box, Text } from '../../primitives';
import { ArrowLeft, Close } from '../../symbols';
import { IconButton } from '../IconButton';
import { BottomSheetProvider, useBottomSheetContext } from './BottomSheet';
import type { BottomSheetHeaderProps } from './types';

type DensityValue = NonNullable<BottomSheetHeaderProps['density']>;

const Z_INDEX_DIALOG_CONTENT = 1000;

const useStyles = ({
  density,
  spacing,
  hidden,
}: {
  density: DensityValue;
  spacing: boolean;
  hidden: boolean;
}) => {
  return useStyleSheet(
    (t) => ({
      root: StyleSheet.flatten([
        {
          position: 'relative',
          zIndex: Z_INDEX_DIALOG_CONTENT,
          backgroundColor: 'transparent',
          paddingBottom: t.spacings.s12,
        },
        spacing && {
          paddingHorizontal: t.spacings.s16,
        },
      ]),
      inner: StyleSheet.flatten([
        {
          flexDirection: 'row',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: t.spacings.s16,
        },
        density === 'expanded' && {
          marginBottom: t.spacings.s16,
        },
        hidden && {
          display: 'none',
        },
      ]),
      textWrapper: StyleSheet.flatten([
        {
          flex: 1,
        },
        density === 'expanded' && {
          gap: t.spacings.s4,
          flex: 0,
        },
      ]),
      title: StyleSheet.flatten([
        {
          color: t.colors.text.base,
        },
        density === 'expanded' && {
          ...t.typographies.heading3SemiBold,
        },
        density === 'compact' && {
          textAlign: 'center',
          ...t.typographies.heading5SemiBold,
        },
      ]),
      description: StyleSheet.flatten([
        t.typographies.body2,
        {
          color: t.colors.text.muted,
          textAlign: density === 'compact' ? 'center' : 'left',
        },
      ]),
      iconPlaceholder: {
        width: t.sizes.s32,
        height: t.sizes.s32,
      },
    }),
    [density, spacing, hidden],
  );
};

type BottomSheetHeaderContentProps = Omit<BottomSheetHeaderProps, 'sticky'>;

const BottomSheetHeaderContent = ({
  lx,
  style,
  title,
  description,
  density = 'compact',
  spacing = false,
  ...props
}: BottomSheetHeaderContentProps) => {
  const { t } = useCommonTranslation();
  const { close } = useBottomSheet();
  const { onBack, hideCloseButton, onHeaderClosePressed } =
    useBottomSheetContext({
      consumerName: 'BottomSheetHeader',
      contextRequired: true,
    });

  const handleClose = useCallback(() => {
    if (onHeaderClosePressed) {
      onHeaderClosePressed();
    }
    close();
  }, [close, onHeaderClosePressed]);

  const hasTitleSection = Boolean(title || description);
  const hasIcons = Boolean(onBack || !hideCloseButton);

  const styles = useStyles({
    density,
    spacing,
    hidden: !hasIcons && density !== 'compact',
  });

  const titleComponent = hasTitleSection ? (
    <Box style={styles.textWrapper}>
      {title && (
        <Text style={styles.title} testID='bottom-sheet-header-title'>
          {title}
        </Text>
      )}
      {description && (
        <Text
          style={styles.description}
          testID='bottom-sheet-header-description'
        >
          {description}
        </Text>
      )}
    </Box>
  ) : null;

  return (
    <Box {...props} lx={lx} style={[styles.root, style]}>
      <Box style={styles.inner}>
        <Box style={styles.iconPlaceholder}>
          {onBack && (
            <IconButton
              accessibilityLabel={t(
                'components.bottomSheetHeader.goBackAriaLabel',
              )}
              size='xs'
              onPress={onBack}
              icon={ArrowLeft}
              appearance='transparent'
              testID='bottom-sheet-header-back-button'
            />
          )}
        </Box>
        {density === 'compact' && titleComponent}
        <Box style={styles.iconPlaceholder}>
          {!hideCloseButton && (
            <IconButton
              accessibilityLabel={t(
                'components.bottomSheetHeader.closeAriaLabel',
              )}
              size='xs'
              onPress={handleClose}
              icon={Close}
              appearance='transparent'
              testID='bottom-sheet-header-close-button'
            />
          )}
        </Box>
      </Box>
      {density === 'expanded' && titleComponent}
    </Box>
  );
};

export const BottomSheetHeader = ({
  sticky = false,
  ...props
}: BottomSheetHeaderProps) => {
  const context = useBottomSheetContext({
    consumerName: 'BottomSheetHeader',
    contextRequired: true,
  });
  const { headerSlot } = context;
  const [owner] = useState(() => ({}));
  const hasHost = useSyncExternalStore(
    headerSlot.subscribe,
    headerSlot.hasHost,
    headerSlot.hasHost,
  );
  const [hasMounted, setHasMounted] = useState(false);
  useEffect(() => {
    setHasMounted(true);
  }, []);

  // The handle mounts in the same commit as the content, after it, so until
  // the first effects run, a handle is assumed and the header never shows in
  // the content first. Without one (gorhom's jest mock renders none), the
  // header falls back to rendering in place.
  const inHandle = sticky && (hasHost || !hasMounted);

  useLayoutEffect(() => {
    if (!inHandle) {
      return;
    }
    // The handle is outside BottomSheetProvider, so the header takes it along.
    // Content containers pad their children; the handle doesn't, hence `spacing`.
    headerSlot.setHeader(
      owner,
      <BottomSheetProvider value={context}>
        <BottomSheetHeaderContent {...props} spacing />
      </BottomSheetProvider>,
    );
  });

  useLayoutEffect(() => {
    if (!inHandle) {
      return;
    }
    return () => headerSlot.clearHeader(owner);
  }, [inHandle, headerSlot, owner]);

  return inHandle ? null : <BottomSheetHeaderContent {...props} />;
};
