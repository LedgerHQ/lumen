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
  animating: boolean;
};

export const useAnimatedSliderPosition = (
  percent: number,
  moving: boolean,
): AnimatedSliderPosition => {
  const position = useSharedValue(percent);
  // Compared during render, so `animating` is already true in the render that sets a new value.
  const [landed, setLanded] = useState(percent);
  const timingConfig = useTimingConfig({ duration: 200, easing: 'easeOut' });

  useEffect(() => {
    cancelAnimation(position);
    if (moving || position.value === percent) {
      position.value = percent;
      // `animating` is false while moving: skip a second render per drag frame.
      if (!moving) setLanded(percent);
      return;
    }
    position.value = withTiming(
      percent,
      { ...timingConfig, reduceMotion: ReduceMotion.System },
      (finished) => {
        if (finished) scheduleOnRN(setLanded, percent);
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

  return { fillStyle, thumbStyle, animating: !moving && landed !== percent };
};
