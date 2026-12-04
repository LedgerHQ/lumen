import { View } from 'react-native';
import { useStyleSheet } from '../../../../styles';
import { Text } from '../../primitives';
import type { SliderTooltipProps } from './types';

const useSliderTooltipStyles = () =>
  useStyleSheet(
    (t) => ({
      root: {
        position: 'absolute',
        bottom: '100%',
        marginBottom: t.spacings.s10,
        alignItems: 'center',
      },
      bubble: {
        paddingHorizontal: t.spacings.s8,
        paddingVertical: t.spacings.s4,
        borderRadius: t.borderRadius.xs,
        backgroundColor: t.colors.bg.interactive,
      },
      label: {
        ...t.typographies.body3,
        color: t.colors.text.onInteractive,
      },
      arrow: {
        position: 'absolute',
        bottom: -t.sizes.s10 / 2 + 1,
        width: t.sizes.s10,
        height: t.sizes.s10,
        borderRadius: 1,
        backgroundColor: t.colors.bg.interactive,
        transform: [{ rotate: '45deg' }],
      },
    }),
    [],
  );

/**
 * The value bubble above the Slider thumb. It draws the web Tooltip's look,
 * because the React Native Tooltip opens a bottom sheet instead.
 */
export const SliderTooltip = ({ label }: SliderTooltipProps) => {
  const styles = useSliderTooltipStyles();

  return (
    <View style={styles.root} pointerEvents='none'>
      <View style={styles.arrow} />
      <View style={styles.bubble}>
        <Text style={styles.label} numberOfLines={1}>
          {label}
        </Text>
      </View>
    </View>
  );
};
