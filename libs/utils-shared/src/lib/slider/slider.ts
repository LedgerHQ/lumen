export type SliderMark = {
  /**
   * The position of the mark, between `min` and `max`.
   */
  value: number;
  /**
   * The text shown under the mark. Without it, only the dot is shown.
   */
  label?: string;
};

/** Clamped to the track, and 0 for an empty range (`min === max`). */
export const sliderValueToPercent = (
  value: number,
  min: number,
  max: number,
): number => {
  if (max <= min) return 0;
  return Math.min(Math.max(((value - min) / (max - min)) * 100, 0), 100);
};

/** Decimal places of a number, including the exponent form (`1e-7` has 7). */
const getDecimalPrecision = (value: number): number => {
  if (!Number.isFinite(value) || Number.isInteger(value)) return 0;
  const [mantissa, exponent] = value.toExponential().split('e');
  return Math.max(0, (mantissa.split('.')[1] ?? '').length - Number(exponent));
};

/**
 * Trims the floating-point noise of step arithmetic. Values on the step grid
 * have as many decimals as the step or `min`, whichever has more.
 */
const trimToStepPrecision = (
  value: number,
  step: number,
  min: number,
): number =>
  Number(
    value.toFixed(
      Math.max(getDecimalPrecision(step), getDecimalPrecision(min)),
    ),
  );

/**
 * Number of whole steps that fit in the range. The epsilon absorbs float
 * noise, so `0.3 / 0.1` (2.9999999999999996) counts as 3.
 */
const getSliderStepCount = (min: number, max: number, step: number): number =>
  Math.floor((max - min) / step + 1e-9);

/** A zero or negative step can't divide the range: it acts as no step. */
const isValidStep = (step: number | null): step is number =>
  step !== null && step > 0;

/**
 * Resolves the `marks` prop to a sorted list. `true` puts a mark on every
 * step, which is not possible with `step={null}`.
 */
export const getSliderMarks = (
  marks: boolean | SliderMark[] | undefined,
  min: number,
  max: number,
  step: number | null,
): SliderMark[] => {
  if (Array.isArray(marks)) {
    return [...marks].sort((a, b) => a.value - b.value);
  }
  if (!marks || !isValidStep(step)) {
    return [];
  }
  return Array.from(
    { length: getSliderStepCount(min, max, step) + 1 },
    (_, i) => ({
      value: trimToStepPrecision(min + i * step, step, min),
    }),
  );
};

export const getNearestSliderMark = (
  value: number,
  marks: SliderMark[],
): number =>
  marks.reduce(
    (nearest, mark) =>
      Math.abs(mark.value - value) < Math.abs(nearest - value)
        ? mark.value
        : nearest,
    marks[0].value,
  );

export const clampSliderValue = (
  value: number,
  min: number,
  max: number,
): number => Math.min(Math.max(value, min), max);

/** Rounds to the step, counted from `min`. */
export const roundSliderValueToStep = (
  value: number,
  step: number,
  min: number,
): number =>
  trimToStepPrecision(Math.round((value - min) / step) * step + min, step, min);

/**
 * Width available to a mark label, in percent of the track: each label gets
 * half of the gap to its neighbors on either side, so labels never overlap.
 */
export const getSliderMarkLabelRoom = (
  labeledMarks: SliderMark[],
  index: number,
  min: number,
  max: number,
): number => {
  const position = sliderValueToPercent(labeledMarks[index].value, min, max);
  const previous = labeledMarks[index - 1];
  const next = labeledMarks[index + 1];
  return Math.min(
    previous ? position - sliderValueToPercent(previous.value, min, max) : 100,
    next ? sliderValueToPercent(next.value, min, max) - position : 100,
  );
};

export type SliderConfig = {
  min: number;
  max: number;
  /** `null` only allows the values of `marks`. */
  step: number | null;
  /** Already resolved with `getSliderMarks`. */
  marks: SliderMark[];
};

const LARGE_STEP_MULTIPLIER = 10;
/** Without a step, the keyboard moves by a hundredth of the range. */
const FALLBACK_STEP_DIVISOR = 100;

export const snapsToSliderMarks = ({ step, marks }: SliderConfig): boolean =>
  step === null && marks.length > 0;

/**
 * Clamps a raw value, then snaps it to the step or to the nearest mark. When
 * the step does not divide the range, the last step before `max` is the highest
 * value, so rounding never goes past `max`.
 */
export const normalizeSliderValue = (
  raw: number,
  config: SliderConfig,
): number => {
  const { min, max, step } = config;
  const clamped = clampSliderValue(raw, min, max);
  if (snapsToSliderMarks(config)) {
    return getNearestSliderMark(clamped, config.marks);
  }
  if (!isValidStep(step)) return clamped;
  const lastStep = trimToStepPrecision(
    min + getSliderStepCount(min, max, step) * step,
    step,
    min,
  );
  return Math.min(roundSliderValueToStep(clamped, step, min), lastStep);
};

export const getSliderDefaultValue = (
  defaultValue: number | undefined,
  config: SliderConfig,
): number =>
  normalizeSliderValue(
    defaultValue ??
      (snapsToSliderMarks(config) ? config.marks[0].value : config.min),
    config,
  );

/** `ratio` is the position along the track, from 0 (start) to 1 (end). */
export const getSliderValueFromRatio = (
  ratio: number,
  config: SliderConfig,
): number =>
  normalizeSliderValue(
    config.min + clampSliderValue(ratio, 0, 1) * (config.max - config.min),
    config,
  );

export type SliderDirection = 1 | -1;

/**
 * Moves one step, or one mark with `step={null}`. `multiplier` makes bigger
 * steps (Page Up / Page Down) and is ignored when snapping to marks.
 */
export const stepSliderValue = (
  value: number,
  direction: SliderDirection,
  config: SliderConfig,
  multiplier = 1,
): number => {
  if (snapsToSliderMarks(config)) {
    const values = config.marks.map((mark) => mark.value);
    const index = values.indexOf(getNearestSliderMark(value, config.marks));
    return values[clampSliderValue(index + direction, 0, values.length - 1)];
  }
  const stepSize = isValidStep(config.step)
    ? config.step
    : (config.max - config.min) / FALLBACK_STEP_DIVISOR;
  return normalizeSliderValue(
    value + direction * stepSize * multiplier,
    config,
  );
};

/** The value a key moves to, or `null` when the key does nothing. */
export const getSliderValueForKey = (
  key: string,
  value: number,
  config: SliderConfig,
): number | null => {
  const snaps = snapsToSliderMarks(config);
  switch (key) {
    case 'Home':
      return snaps ? config.marks[0].value : config.min;
    case 'End':
      return snaps
        ? config.marks[config.marks.length - 1].value
        : normalizeSliderValue(config.max, config);
    case 'ArrowRight':
    case 'ArrowUp':
      return stepSliderValue(value, 1, config);
    case 'ArrowLeft':
    case 'ArrowDown':
      return stepSliderValue(value, -1, config);
    case 'PageUp':
      return stepSliderValue(value, 1, config, LARGE_STEP_MULTIPLIER);
    case 'PageDown':
      return stepSliderValue(value, -1, config, LARGE_STEP_MULTIPLIER);
    default:
      return null;
  }
};
