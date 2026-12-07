import type { SliderConfig } from '@ledgerhq/lumen-utils-shared';
import { describe, expect, it } from 'vitest';
import { getSliderValueForKey } from './getSliderValueForKey';

const linear: SliderConfig = { min: 0, max: 100, step: 5, marks: [] };
const snapped: SliderConfig = {
  min: 0.1,
  max: 3,
  step: null,
  marks: [{ value: 0.1 }, { value: 0.5 }, { value: 1 }, { value: 3 }],
};

describe('getSliderValueForKey', () => {
  it.each([
    ['ArrowRight', 15],
    ['ArrowUp', 15],
    ['ArrowLeft', 5],
    ['ArrowDown', 5],
    ['PageUp', 20],
    ['PageDown', 0],
    ['Home', 0],
    ['End', 100],
  ])('%s moves 10 to %s', (key, expected) => {
    expect(getSliderValueForKey(key, 10, linear)).toBe(expected);
  });

  it.each([
    ['ArrowRight', 20],
    ['ArrowUp', 20],
    ['ArrowLeft', 0],
    ['ArrowDown', 0],
  ])('Shift + %s moves 10 to %s', (key, expected) => {
    expect(getSliderValueForKey(key, 10, linear, true)).toBe(expected);
  });

  it('moves by 10 in value units, whatever the step', () => {
    const fine: SliderConfig = { min: 0, max: 100, step: 0.5, marks: [] };
    expect(getSliderValueForKey('PageUp', 20, fine)).toBe(30);
  });

  it('moves one mark with Shift + arrow and Page keys when step is null', () => {
    expect(getSliderValueForKey('ArrowRight', 0.1, snapped, true)).toBe(0.5);
    expect(getSliderValueForKey('PageDown', 1, snapped)).toBe(0.5);
  });

  it('goes to the first and last mark with Home and End', () => {
    expect(getSliderValueForKey('Home', 1, snapped)).toBe(0.1);
    expect(getSliderValueForKey('End', 1, snapped)).toBe(3);
  });

  it('goes to the last step with End when the step does not divide the range', () => {
    const uneven: SliderConfig = { min: 0, max: 10, step: 4, marks: [] };
    expect(getSliderValueForKey('End', 0, uneven)).toBe(8);
  });

  it('ignores other keys', () => {
    expect(getSliderValueForKey('a', 10, linear)).toBeNull();
  });
});
