import { useDisabledContext } from '@ledgerhq/lumen-utils-shared';
import { StyleSheet } from 'react-native';
import { useStyleSheet } from '../../../../styles';
import { Box } from '../../primitives';
import type { DotIndicatorProps } from './types';

export function DotIndicator({
  size = 'md',
  appearance = 'base',
  disabled: disabledProp = false,
  lx = {},
  style,
  children,
  accessibilityLabel,
  ...props
}: DotIndicatorProps) {
  const disabled = useDisabledContext({
    consumerName: 'DotIndicator',
    mergeWith: { disabled: disabledProp },
  });

  const styles = useStyles({
    size,
    appearance,
    disabled,
    pinned: !!children,
  });

  return (
    <Box
      lx={lx}
      style={StyleSheet.flatten([
        children ? { position: 'relative' } : undefined,
        style,
      ])}
      {...props}
    >
      <Box
        style={styles.container}
        accessibilityRole='image'
        accessibilityLabel={accessibilityLabel}
        accessible={!!accessibilityLabel}
        pointerEvents='none'
      />
      {children}
    </Box>
  );
}

const useStyles = ({
  size,
  appearance,
  disabled,
  pinned,
}: {
  size: NonNullable<DotIndicatorProps['size']>;
  appearance: NonNullable<DotIndicatorProps['appearance']>;
  disabled: boolean;
  pinned: boolean;
}) => {
  return useStyleSheet(
    (t) => {
      const sizeMap = {
        sm: t.sizes.s6,
        md: t.sizes.s8,
        lg: t.sizes.s10,
        xl: t.sizes.s12,
      };

      const bgColorMap = {
        base: { backgroundColor: t.colors.bg.interactive },
        red: { backgroundColor: t.colors.bg.errorStrong },
        green: { backgroundColor: t.colors.bg.successStrong },
        yellow: { backgroundColor: t.colors.bg.warningStrong },
      };

      return {
        container: {
          height: sizeMap[size],
          aspectRatio: 1,
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: t.borderRadius.full,
          ...(pinned && {
            position: 'absolute',
            top: t.spacings.s0,
            end: t.spacings.s0,
            zIndex: 1,
          }),
          ...(disabled
            ? { backgroundColor: t.colors.bg.disabled }
            : { ...bgColorMap[appearance] }),
        },
      };
    },
    [size, appearance, disabled, pinned],
  );
};
