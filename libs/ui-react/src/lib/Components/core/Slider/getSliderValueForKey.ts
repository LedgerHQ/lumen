import {
  normalizeSliderValue,
  stepSliderValue,
  type SliderConfig,
  type SliderDirection,
} from '@ledgerhq/lumen-utils-shared';

// In value units, not steps.
const SHIFT_STEP = 10;

/**
 * Shift + arrow and Page Up / Page Down move by 10. With `step={null}` they
 * move one mark, like the arrows.
 */
export const getSliderValueForKey = (
  key: string,
  value: number,
  config: SliderConfig,
  shiftKey = false,
): number | null => {
  const shiftBy = (direction: SliderDirection): number =>
    config.step === null
      ? stepSliderValue(value, direction, config)
      : normalizeSliderValue(value + direction * SHIFT_STEP, config);

  switch (key) {
    case 'Home':
      return normalizeSliderValue(config.min, config);
    case 'End':
      return normalizeSliderValue(config.max, config);
    case 'ArrowRight':
    case 'ArrowUp':
      return shiftKey ? shiftBy(1) : stepSliderValue(value, 1, config);
    case 'ArrowLeft':
    case 'ArrowDown':
      return shiftKey ? shiftBy(-1) : stepSliderValue(value, -1, config);
    case 'PageUp':
      return shiftBy(1);
    case 'PageDown':
      return shiftBy(-1);
    default:
      return null;
  }
};
