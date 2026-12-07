import { cn } from '@ledgerhq/lumen-design-core/cn';
import {
  getSliderDefaultValue,
  getSliderMarkLabelRoom,
  getSliderMarks,
  getSliderValueForKey,
  getSliderValueFromRatio,
  normalizeSliderValue,
  sliderValueToPercent,
  stepSliderValue,
  useDisabledContext,
  useMergedRef,
  type SliderConfig,
} from '@ledgerhq/lumen-utils-shared';
import { cva, type VariantProps } from 'class-variance-authority';
import { useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import { useControllableState } from '../../../../utils/useControllableState';
import { Tooltip, TooltipContent, TooltipTrigger } from '../Tooltip';
import type { SliderProps } from './types';

// A finger moves a little during a tap. Below this distance it is still a tap
// (the thumb animates), not a drag.
const MOVE_THRESHOLD = 3;

// The dots sit this far inside the track's rounded ends (`inset-x-4`). The
// thumb and the labels use the same inset so they line up with the dots.
const TRACK_INSET = 4;

const thumbVariants = cva(
  'relative shrink-0 rounded-full bg-interactive transition-[width,height] duration-150 ease-out has-disabled:bg-disabled-strong data-focus-visible:outline-2 data-focus-visible:outline-offset-2 data-focus-visible:outline-focus motion-reduce:transition-none',
  {
    variants: {
      state: {
        enabled:
          'size-16 group-hover/control:has-enabled:h-24 group-hover/control:has-enabled:w-14',
        pressed: 'h-28 w-10',
      },
    },
  },
);

type ThumbState = NonNullable<VariantProps<typeof thumbVariants>['state']>;

/**
 * Lets the user pick a single value from a range by dragging a thumb along a track.
 *
 * The title and the current value are not part of the component: compose them around it.
 *
 * @see {@link https://ldls.vercel.app/?path=/docs/react-slider--docs Guidelines}
 *
 * @warning The `className` prop is applied to the root element. Use it for layout adjustments only.
 *
 * @example
 * const [value, setValue] = useState(50);
 * <Slider aria-label='Volume' value={value} onLiveChange={setValue} onValueChange={save} />
 *
 * @example
 * // Only the values of the marks can be picked
 * <Slider
 *   aria-label='Slippage'
 *   min={0.1}
 *   max={3}
 *   step={null}
 *   marks={[{ value: 0.1, label: '0.1%' }, { value: 1, label: '1%' }, { value: 3, label: '3%' }]}
 *   valueLabelDisplay='auto'
 *   valueLabelFormat={(value) => `${value}%`}
 * />
 */
export const Slider = ({
  ref,
  className,
  value: valueProp,
  defaultValue,
  onLiveChange,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  marks: marksProp = false,
  valueLabelDisplay = 'off',
  valueLabelFormat,
  disabled: disabledProp,
  name,
  onKeyDown,
  onFocus,
  onBlur,
  ...props
}: SliderProps) => {
  const disabled = useDisabledContext({
    consumerName: 'Slider',
    mergeWith: { disabled: disabledProp },
  });
  const marks = getSliderMarks(marksProp, min, max, step);
  const config: SliderConfig = { min, max, step, marks };

  const [rawValue, setValue] = useControllableState({
    prop: valueProp,
    defaultProp: getSliderDefaultValue(defaultValue, config),
    onChange: onLiveChange,
  });
  // `min`, `max`, `step` or `marks` can change after the value was set.
  const value = normalizeSliderValue(rawValue, config);
  const [dragging, setDragging] = useState(false);
  const [moving, setMoving] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focusVisible, setFocusVisible] = useState(false);
  const controlRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const mergedInputRef = useMergedRef(ref, inputRef);
  const pointerIdRef = useRef<number | null>(null);
  const startXRef = useRef(0);
  const startValueRef = useRef(value);
  // Pointer events can fire several times before the parent re-renders.
  const valueRef = useRef(value);
  valueRef.current = value;

  const update = (next: number): void => {
    if (next === valueRef.current) return;
    if (valueProp === undefined) valueRef.current = next;
    setValue(next);
  };

  const updateAndNotify = (next: number): void => {
    if (next === valueRef.current) return;
    update(next);
    onValueChange?.(next);
  };

  // `disabled` misses a disabled ancestor fieldset, which only the input sees.
  const isDisabled = (): boolean =>
    !!disabled || !!inputRef.current?.matches(':disabled');

  const updateFromPointer = (clientX: number): void => {
    const rect = controlRef.current?.getBoundingClientRect();
    const trackWidth = (rect?.width ?? 0) - TRACK_INSET * 2;
    if (!rect || trackWidth <= 0) return;
    update(
      getSliderValueFromRatio(
        (clientX - rect.left - TRACK_INSET) / trackWidth,
        config,
      ),
    );
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>): void => {
    if (event.pointerId !== pointerIdRef.current) return;
    // After the browser's own mousedown focus handling, so the keyboard works right after a click.
    // Before clearing the pointer, so this focus does not open the value label.
    inputRef.current?.focus({ preventScroll: true });
    pointerIdRef.current = null;
    setDragging(false);
    setMoving(false);
    if (valueRef.current !== startValueRef.current) {
      onValueChange?.(valueRef.current);
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>): void => {
    if (isDisabled() || event.button !== 0 || pointerIdRef.current !== null) {
      return;
    }
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Throws if the pointer is already gone.
    }
    pointerIdRef.current = event.pointerId;
    setFocusVisible(false);
    startXRef.current = event.clientX;
    startValueRef.current = valueRef.current;
    setDragging(true);
    updateFromPointer(event.clientX);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>): void => {
    if (event.pointerId !== pointerIdRef.current) return;
    if (isDisabled()) {
      endDrag(event);
      return;
    }
    if (Math.abs(event.clientX - startXRef.current) > MOVE_THRESHOLD) {
      setMoving(true);
    }
    updateFromPointer(event.clientX);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>): void => {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    const next = getSliderValueForKey(event.key, valueRef.current, config);
    if (next === null) return;
    event.preventDefault();
    // The input keeps its focus from a click, so onFocus doesn't run again.
    setFocusVisible(true);
    updateAndNotify(next);
  };

  // Assistive technology can set the value without a key press.
  const handleInputChange = (raw: number): void => {
    const current = valueRef.current;
    const next = normalizeSliderValue(raw, config);
    // With `step={null}` a screen reader moves by a tiny amount, which snaps
    // back to the current mark: move to the next mark in that direction instead.
    if (next === current && raw !== current) {
      const direction = raw > current ? 1 : -1;
      updateAndNotify(stepSliderValue(current, direction, config));
      return;
    }
    updateAndNotify(next);
  };

  const formattedValue = valueLabelFormat
    ? valueLabelFormat(value)
    : String(value);
  const labeledMarks = marks.filter((mark) => mark.label);
  const position = `${sliderValueToPercent(value, min, max)}%`;
  const thumbState: ThumbState = dragging ? 'pressed' : 'enabled';

  // The anchor keeps the control's full height while the thumb changes size
  // inside it, so the value label above it stays in place across states.
  const thumb = (
    <div
      data-moving={moving && marks.length === 0 ? '' : undefined}
      className='absolute inset-y-0 flex w-0 items-center justify-center transition-[left] duration-200 ease-out data-moving:transition-none motion-reduce:transition-none'
      style={{ left: position }}
    >
      <div
        data-focus-visible={focusVisible ? '' : undefined}
        className={thumbVariants({ state: thumbState })}
      >
        <input
          {...props}
          ref={mergedInputRef}
          type='range'
          aria-valuetext={valueLabelFormat ? formattedValue : undefined}
          className='pointer-events-none absolute inset-0 size-full opacity-0'
          min={min}
          max={max}
          step={step ?? 'any'}
          value={value}
          name={name}
          disabled={disabled}
          onKeyDown={handleKeyDown}
          // Not :focus-visible: Chrome matches it for the focus that follows a click.
          onFocus={(event) => {
            setFocusVisible(pointerIdRef.current === null);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocusVisible(false);
            onBlur?.(event);
          }}
          onChange={(event) => handleInputChange(event.target.valueAsNumber)}
        />
      </div>
    </div>
  );

  return (
    <div className={cn('flex w-full flex-col gap-8', className)}>
      <div
        ref={controlRef}
        data-dragging={dragging ? '' : undefined}
        className='group/control relative flex h-28 w-full cursor-grab touch-none items-center select-none has-disabled:cursor-not-allowed data-dragging:cursor-grabbing'
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
        onPointerEnter={() => setHovered(!isDisabled())}
        onPointerLeave={() => setHovered(false)}
      >
        <div className='relative h-8 w-full rounded-full bg-muted group-has-disabled/control:bg-disabled'>
          <div
            data-moving={moving && marks.length === 0 ? '' : undefined}
            className='h-full rounded-full bg-muted-strong transition-[width] duration-200 ease-out group-has-disabled/control:bg-disabled-strong data-moving:transition-none motion-reduce:transition-none'
            style={{ width: position }}
          />
          <div aria-hidden className='absolute inset-x-4 inset-y-0'>
            {marks.map((mark) => (
              <span
                key={mark.value}
                data-testid='slider-mark'
                className='absolute top-1/2 size-4 -translate-1/2 rounded-full bg-muted-strong'
                style={{
                  left: `${sliderValueToPercent(mark.value, min, max)}%`,
                }}
              />
            ))}
          </div>
          {/* Clipped to the fill as it animates, so a dot turns light when the fill reaches it, not when the value changes. */}
          <div
            aria-hidden
            className='absolute inset-0 transition-[clip-path] duration-200 ease-out motion-reduce:transition-none'
            style={{ clipPath: `inset(0 calc(100% - ${position}) 0 0)` }}
          >
            <div className='absolute inset-x-4 inset-y-0'>
              {marks.map((mark) => (
                <span
                  key={mark.value}
                  className='absolute top-1/2 size-4 -translate-1/2 rounded-full bg-muted'
                  style={{
                    left: `${sliderValueToPercent(mark.value, min, max)}%`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
        <div className='absolute inset-x-4 inset-y-0'>
          {valueLabelDisplay === 'auto' ? (
            // Controlled: the label follows hover and drag, not the Tooltip's own hover delay.
            <Tooltip open={!disabled && (hovered || dragging || focusVisible)}>
              <TooltipTrigger asChild>{thumb}</TooltipTrigger>
              <TooltipContent
                aria-hidden
                // Re-measures every frame, so the label follows the moving thumb.
                updatePositionStrategy='always'
                className='pointer-events-none'
              >
                {formattedValue}
              </TooltipContent>
            </Tooltip>
          ) : (
            thumb
          )}
        </div>
      </div>
      {labeledMarks.length > 0 && (
        <div aria-hidden className='relative mx-4 h-16'>
          {labeledMarks.map((mark, i) => (
            <span
              key={mark.value}
              className='absolute top-0 -translate-x-1/2 truncate body-3 text-muted'
              style={{
                left: `${sliderValueToPercent(mark.value, min, max)}%`,
                maxWidth: `${getSliderMarkLabelRoom(labeledMarks, i, min, max)}%`,
              }}
            >
              {mark.label}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};
