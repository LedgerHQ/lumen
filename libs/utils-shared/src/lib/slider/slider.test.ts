import {
  clampSliderValue,
  getSliderDefaultValue,
  getSliderValueForKey,
  getSliderValueFromRatio,
  normalizeSliderValue,
  stepSliderValue,
  type SliderConfig,
  getNearestSliderMark,
  getSliderMarkLabelRoom,
  getSliderMarks,
  roundSliderValueToStep,
  sliderValueToPercent,
} from './slider';

const marks = [
  { value: 0.1, label: '0.1%' },
  { value: 0.5, label: '0.5%' },
  { value: 1, label: '1%' },
  { value: 3, label: '3%' },
];

describe('sliderValueToPercent', () => {
  it('maps the range to 0-100', () => {
    expect(sliderValueToPercent(0.1, 0.1, 3)).toBe(0);
    expect(sliderValueToPercent(3, 0.1, 3)).toBe(100);
    expect(sliderValueToPercent(50, 0, 100)).toBe(50);
  });

  it('stays on the track for values out of range', () => {
    expect(sliderValueToPercent(150, 0, 100)).toBe(100);
    expect(sliderValueToPercent(-10, 0, 100)).toBe(0);
  });

  it('returns 0 for an empty range', () => {
    expect(sliderValueToPercent(5, 5, 5)).toBe(0);
  });
});

describe('getSliderMarks', () => {
  it('returns custom marks sorted by value, without mutating the input', () => {
    const unsorted = [{ value: 3 }, { value: 1 }];
    expect(getSliderMarks(unsorted, 0, 3, null)).toEqual([
      { value: 1 },
      { value: 3 },
    ]);
    expect(unsorted[0].value).toBe(3);
  });

  it('puts a mark on every step when marks is true', () => {
    expect(getSliderMarks(true, 0, 4, 1)).toHaveLength(5);
  });

  it('keeps decimal marks free of floating-point noise', () => {
    expect(getSliderMarks(true, 0, 0.3, 0.1)).toEqual([
      { value: 0 },
      { value: 0.1 },
      { value: 0.2 },
      { value: 0.3 },
    ]);
  });

  it.each([
    [false, 1],
    [undefined, 1],
    [true, null],
    [true, 0],
  ])('returns no marks for marks=%s step=%s', (value, step) => {
    expect(getSliderMarks(value, 0, 4, step)).toEqual([]);
  });
});

describe('getNearestSliderMark', () => {
  it('returns the closest mark value', () => {
    expect(getNearestSliderMark(0.7, marks)).toBe(0.5);
    expect(getNearestSliderMark(2.5, marks)).toBe(3);
    expect(getNearestSliderMark(-5, marks)).toBe(0.1);
  });
});

describe('clampSliderValue', () => {
  it('keeps the value inside the range', () => {
    expect(clampSliderValue(-1, 0, 10)).toBe(0);
    expect(clampSliderValue(11, 0, 10)).toBe(10);
    expect(clampSliderValue(5, 0, 10)).toBe(5);
  });
});

describe('roundSliderValueToStep', () => {
  it('snaps to the step from the min', () => {
    expect(roundSliderValueToStep(13, 5, 0)).toBe(15);
    expect(roundSliderValueToStep(4, 5, 1)).toBe(6);
  });

  it('removes floating-point noise for decimal steps', () => {
    expect(roundSliderValueToStep(0.30000000000000004, 0.1, 0)).toBe(0.3);
    expect(roundSliderValueToStep(0.7, 0.1, 0)).toBe(0.7);
  });

  it('keeps the decimals of min', () => {
    expect(roundSliderValueToStep(1.4, 1, 0.5)).toBe(1.5);
    expect(roundSliderValueToStep(0.2, 0.1, 0.15)).toBe(0.25);
  });

  it('handles steps written in exponent form', () => {
    expect(roundSliderValueToStep(3.4e-7, 1e-7, 0)).toBe(3e-7);
  });
});

describe('getSliderMarkLabelRoom', () => {
  it('gives the full width to a lone label', () => {
    expect(getSliderMarkLabelRoom([{ value: 5 }], 0, 0, 10)).toBe(100);
  });

  it('is limited by the closest neighbor', () => {
    const labeled = [{ value: 0 }, { value: 2 }, { value: 10 }];
    expect(getSliderMarkLabelRoom(labeled, 0, 0, 10)).toBe(20);
    expect(getSliderMarkLabelRoom(labeled, 1, 0, 10)).toBe(20);
    expect(getSliderMarkLabelRoom(labeled, 2, 0, 10)).toBe(80);
  });
});

const linear: SliderConfig = { min: 0, max: 100, step: 5, marks: [] };
const snapped: SliderConfig = { min: 0.1, max: 3, step: null, marks };

describe('getSliderDefaultValue', () => {
  it('prefers the given default', () => {
    expect(getSliderDefaultValue(40, linear)).toBe(40);
  });

  it('falls back to min, or to the first mark when snapping to marks', () => {
    expect(getSliderDefaultValue(undefined, linear)).toBe(0);
    expect(getSliderDefaultValue(undefined, snapped)).toBe(0.1);
  });

  it('clamps and snaps the given default', () => {
    expect(getSliderDefaultValue(37, linear)).toBe(35);
    expect(getSliderDefaultValue(150, linear)).toBe(100);
    expect(getSliderDefaultValue(0.7, snapped)).toBe(0.5);
  });
});

describe('normalizeSliderValue', () => {
  it('clamps and rounds to the step', () => {
    expect(normalizeSliderValue(103, linear)).toBe(100);
    expect(normalizeSliderValue(-3, linear)).toBe(0);
    expect(normalizeSliderValue(12, linear)).toBe(10);
  });

  it('never goes past max when the step does not divide the range', () => {
    const uneven: SliderConfig = { min: 0, max: 10, step: 4, marks: [] };
    expect(normalizeSliderValue(10, uneven)).toBe(8);
    expect(getSliderValueFromRatio(1, uneven)).toBe(8);
    expect(getSliderValueForKey('End', 0, uneven)).toBe(8);
  });

  it('snaps to the nearest mark when step is null', () => {
    expect(normalizeSliderValue(0.7, snapped)).toBe(0.5);
  });

  it('keeps the raw value without step or marks', () => {
    expect(
      normalizeSliderValue(2.345, { min: 0, max: 10, step: null, marks: [] }),
    ).toBe(2.345);
  });

  it('treats a zero or negative step as no step', () => {
    expect(
      normalizeSliderValue(2.345, { min: 0, max: 10, step: 0, marks: [] }),
    ).toBe(2.345);
    expect(
      normalizeSliderValue(2.345, { min: 0, max: 10, step: -1, marks: [] }),
    ).toBe(2.345);
  });
});

describe('getSliderValueFromRatio', () => {
  it('maps a position along the track to a value', () => {
    expect(getSliderValueFromRatio(0.5, linear)).toBe(50);
    expect(getSliderValueFromRatio(-1, linear)).toBe(0);
    expect(getSliderValueFromRatio(2, linear)).toBe(100);
    expect(getSliderValueFromRatio(1, snapped)).toBe(3);
  });
});

describe('stepSliderValue', () => {
  it('moves by the step and stays in range', () => {
    expect(stepSliderValue(10, 1, linear)).toBe(15);
    expect(stepSliderValue(0, -1, linear)).toBe(0);
    expect(stepSliderValue(95, 1, linear, 10)).toBe(100);
  });

  it('moves to the next or previous mark when step is null', () => {
    expect(stepSliderValue(0.5, 1, snapped)).toBe(1);
    expect(stepSliderValue(0.5, -1, snapped)).toBe(0.1);
    expect(stepSliderValue(3, 1, snapped)).toBe(3);
  });

  it('moves by a hundredth of the range without step or marks', () => {
    expect(
      stepSliderValue(5, 1, { min: 0, max: 10, step: null, marks: [] }),
    ).toBe(5.1);
  });

  it('still moves in the key direction with a negative step', () => {
    expect(
      stepSliderValue(5, 1, { min: 0, max: 10, step: -1, marks: [] }),
    ).toBe(5.1);
  });
});

describe('getSliderValueForKey', () => {
  it.each([
    ['ArrowRight', 15],
    ['ArrowUp', 15],
    ['ArrowLeft', 5],
    ['ArrowDown', 5],
    ['PageUp', 60],
    ['PageDown', 0],
    ['Home', 0],
    ['End', 100],
  ])('%s moves 10 to %s', (key, expected) => {
    expect(getSliderValueForKey(key, 10, linear)).toBe(expected);
  });

  it('goes to the first and last mark with Home and End', () => {
    expect(getSliderValueForKey('Home', 1, snapped)).toBe(0.1);
    expect(getSliderValueForKey('End', 1, snapped)).toBe(3);
  });

  it('ignores other keys', () => {
    expect(getSliderValueForKey('a', 10, linear)).toBeNull();
  });
});
