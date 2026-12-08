import { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import { useStyleSheet } from '../../../../styles';
import { Box } from '../../primitives';
import { useBottomSheetContext } from './BottomSheet';
import { useIsInsideScrollableView } from './Scrollables';
import type { BottomSheetFooterProps } from './types';

const useStyles = (isInsideScrollableView: boolean) =>
  useStyleSheet(
    (t) => ({
      root: StyleSheet.flatten([
        {
          paddingTop: t.spacings.s12,
          paddingBottom: t.spacings.s16,
          backgroundColor: t.colors.bg.canvasSheet,
          gap: t.spacings.s8,
        },
        !isInsideScrollableView && { paddingHorizontal: t.spacings.s16 },
      ]),
    }),
    [isInsideScrollableView],
  );

export const BottomSheetFooter = ({
  children,
  style,
  ...props
}: BottomSheetFooterProps) => {
  const insideScrollableView = useIsInsideScrollableView();
  const styles = useStyles(insideScrollableView);
  const { setHasFooter } = useBottomSheetContext({
    consumerName: 'BottomSheetFooter',
    contextRequired: true,
  });

  useEffect(() => {
    setHasFooter(true);
    return () => setHasFooter(false);
  }, [setHasFooter]);

  return (
    <Box style={[styles.root, style]} {...props}>
      {children}
    </Box>
  );
};
