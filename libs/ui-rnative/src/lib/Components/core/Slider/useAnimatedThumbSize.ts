import {
  ReduceMotion,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import { useTimingConfig } from '../../animations/useTimingConfig';

type ThumbSize = { width: number; height: number };

/**
 * Animates the thumb to the given size, so it eases between its resting and
 * pressed shapes instead of snapping.
 */
export const useAnimatedThumbSize = ({
  width,
  height,
}: ThumbSize): ReturnType<typeof useAnimatedStyle> => {
  const timingConfig = useTimingConfig({ duration: 150, easing: 'easeOut' });

  return useAnimatedStyle(() => {
    const config = { ...timingConfig, reduceMotion: ReduceMotion.System };
    return {
      width: withTiming(width, config),
      height: withTiming(height, config),
    };
  }, [width, height, timingConfig]);
};
