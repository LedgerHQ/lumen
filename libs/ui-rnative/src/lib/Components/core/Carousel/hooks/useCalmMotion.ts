import { useEffect, useState } from 'react';
import { AccessibilityInfo, Platform } from 'react-native';

type CalmMotion = { reducedMotion: boolean; screenReader: boolean };

/**
 * Follows the two settings that keep the carousel from moving on its own.
 */
export const useCalmMotion = (): CalmMotion => {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [screenReader, setScreenReader] = useState(false);

  useEffect(() => {
    let mounted = true;
    const follow = (
      read: () => Promise<boolean>,
      event: 'reduceMotionChanged' | 'screenReaderChanged',
      set: (value: boolean) => void,
    ): (() => void) => {
      read().then(
        (value) => mounted && set(value),
        () => undefined,
      );
      const subscription = AccessibilityInfo.addEventListener(event, set);
      return () => subscription?.remove();
    };

    const removals = [
      follow(
        () => AccessibilityInfo.isReduceMotionEnabled(),
        'reduceMotionChanged',
        setReducedMotion,
      ),
      // react-native-web always reports a screen reader.
      ...(Platform.OS === 'web'
        ? []
        : [
            follow(
              () => AccessibilityInfo.isScreenReaderEnabled(),
              'screenReaderChanged',
              setScreenReader,
            ),
          ]),
    ];
    return () => {
      mounted = false;
      removals.forEach((remove) => remove());
    };
  }, []);

  return { reducedMotion, screenReader };
};
