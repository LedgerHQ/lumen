import { useEffect, useState } from 'react';
import {
  cancelAnimation,
  ReduceMotion,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { useTimingConfig } from '../../animations/useTimingConfig';

type AnimatedSliderPosition = {
  fillStyle: ReturnType<typeof useAnimatedStyle>;
  thumbStyle: ReturnType<typeof useAnimatedStyle>;
  /** True while the thumb travels to a new value. */
  animating: boolean;
};

/**
 * Animates the fill and the thumb together to the given percentage, like the
 * ProgressBar. While the finger moves, both follow it with no animation. The
 * first render does not animate either.
 */
export const useAnimatedSliderPosition = (
  percent: number,
  moving: boolean,
): AnimatedSliderPosition => {
  const position = useSharedValue(percent);
  const [animating, setAnimating] = useState(false);
  const timingConfig = useTimingConfig({ duration: 200, easing: 'easeOut' });

  useEffect(() => {
    cancelAnimation(position);
    if (moving || position.value === percent) {
      position.value = percent;
      setAnimating(false);
      return;
    }
    setAnimating(true);
    position.value = withTiming(
      percent,
      { ...timingConfig, reduceMotion: ReduceMotion.System },
      (finished) => {
        if (finished) scheduleOnRN(setAnimating, false);
      },
    );
    return () => cancelAnimation(position);
  }, [percent, moving, position, timingConfig]);

  const fillStyle = useAnimatedStyle(
    () => ({ width: `${position.value}%` }),
    [position],
  );
  const thumbStyle = useAnimatedStyle(
    () => ({ start: `${position.value}%` }),
    [position],
  );

  return { fillStyle, thumbStyle, animating };
};
