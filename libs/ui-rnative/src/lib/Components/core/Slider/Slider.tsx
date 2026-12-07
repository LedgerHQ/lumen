import {
  getSliderDefaultValue,
  getSliderMarkLabelRoom,
  getSliderMarks,
  getSliderValueFromRatio,
  normalizeSliderValue,
  sliderValueToPercent,
  stepSliderValue,
  useDisabledContext,
  type SliderConfig,
  type SliderDirection,
} from '@ledgerhq/lumen-utils-shared';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  I18nManager,
  StyleSheet,
  View,
  type AccessibilityActionEvent,
  type LayoutChangeEvent,
} from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated from 'react-native-reanimated';
import { useStyleSheet, useTheme } from '../../../../styles';
import { triggerHapticFeedback } from '../../../Haptics';
import { useControllableState } from '../../../utils';
import { Box, Text } from '../../primitives';
import { SliderTooltip } from './SliderTooltip';
import type { SliderProps } from './types';
import { useAnimatedSliderPosition } from './useAnimatedSliderPosition';
import { useAnimatedThumbSize } from './useAnimatedThumbSize';

// A drag starts after this many points sideways. Moving this far vertically first
// hands the touch to the enclosing scroll view instead.
const DRAG_THRESHOLD = 10;

const useSliderStyles = ({
  disabled,
  pressed,
}: {
  disabled: boolean;
  pressed: boolean;
}) =>
  useStyleSheet(
    (t) => ({
      root: {
        width: '100%',
        gap: t.spacings.s8,
      },
      control: {
        height: t.sizes.s28,
        justifyContent: 'center',
      },
      track: {
        height: t.sizes.s8,
        borderRadius: t.borderRadius.full,
        backgroundColor: disabled ? t.colors.bg.disabled : t.colors.bg.muted,
      },
      fill: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        start: 0,
        borderRadius: t.borderRadius.full,
        backgroundColor: disabled
          ? t.colors.bg.disabledStrong
          : t.colors.bg.mutedStrong,
      },
      rail: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        start: t.sizes.s4,
        end: t.sizes.s4,
      },
      mark: {
        position: 'absolute',
        top: '50%',
        width: t.sizes.s4,
        height: t.sizes.s4,
        marginTop: -t.sizes.s4 / 2,
        marginStart: -t.sizes.s4 / 2,
        borderRadius: t.borderRadius.full,
      },
      markFilled: { backgroundColor: t.colors.bg.muted },
      markEmpty: { backgroundColor: t.colors.bg.mutedStrong },
      // Clipped to the fill as it animates, so a dot turns light when the fill
      // reaches it, not when the value changes.
      filledMarksClip: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        start: 0,
        overflow: 'hidden',
      },
      filledMarks: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        start: t.sizes.s4,
      },
      thumbAnchor: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        width: 0,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'visible',
      },
      thumb: StyleSheet.flatten([
        {
          width: t.sizes.s16,
          height: t.sizes.s16,
          borderRadius: t.borderRadius.full,
          backgroundColor: disabled
            ? t.colors.bg.disabledStrong
            : t.colors.bg.interactive,
        },
        pressed && { width: t.sizes.s10, height: t.sizes.s28 },
      ]),
      labels: {
        height: t.sizes.s16,
      },
      label: {
        position: 'absolute',
        top: 0,
        ...t.typographies.body3,
        color: t.colors.text.muted,
        textAlign: 'center',
      },
    }),
    [disabled, pressed],
  );

/**
 * Lets the user pick a single value from a range by dragging a thumb along a track.
 *
 * The title and the current value are not part of the component: compose them around it.
 * Dragging needs `react-native-gesture-handler`'s `GestureHandlerRootView` at the root of the app.
 *
 * @see {@link https://ldls-react-native.vercel.app/?path=/docs/rnative-slider--docs Guidelines}
 *
 * @warning The `lx` prop should only be used for layout adjustments like margins or positioning.
 *
 * @example
 * const [value, setValue] = useState(50);
 * <Slider accessibilityLabel='Volume' value={value} onLiveChange={setValue} onValueChange={save} />
 *
 * @example
 * // Only the values of the marks can be picked
 * <Slider
 *   accessibilityLabel='Slippage'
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
  lx,
  style,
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
  accessibilityLabel,
  accessibilityHint,
  accessibilityLabelledBy,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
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
  const [pressed, setPressed] = useState(false);
  const [moving, setMoving] = useState(false);
  const [touched, setTouched] = useState(false);
  const [width, setWidth] = useState(0);
  // The gesture callbacks outlive a render: read the latest value from a ref.
  const valueRef = useRef(value);
  valueRef.current = value;
  const startValueRef = useRef(value);

  const styles = useSliderStyles({ disabled: !!disabled, pressed });
  const { theme } = useTheme();
  const railInset = theme.sizes.s4;
  const railWidth = width - railInset * 2;
  const thumbSizeStyle = useAnimatedThumbSize(styles.thumb);

  const update = (next: number): void => {
    if (next === valueRef.current) return;
    valueRef.current = next;
    setValue(next);
    if (marks.some((mark) => mark.value === next)) {
      triggerHapticFeedback('light');
    }
  };

  const updateFromPosition = (x: number): void => {
    if (railWidth <= 0) return;
    const ratio = (x - railInset) / railWidth;
    update(
      getSliderValueFromRatio(I18nManager.isRTL ? 1 - ratio : ratio, config),
    );
  };

  // A new gesture on every render reconfigures the native handler mid-drag,
  // which makes fast drags lag. Build it once and read the latest callbacks here.
  const notifyIfChanged = (): void => {
    if (valueRef.current !== startValueRef.current) {
      onValueChange?.(valueRef.current);
    }
  };

  const latest = useRef({ updateFromPosition, notifyIfChanged });
  latest.current = { updateFromPosition, notifyIfChanged };

  // The value only changes once a tap or a horizontal drag is recognized, so a
  // vertical swipe that starts on the track scrolls without touching the value.
  const gesture = useMemo(() => {
    const drag = Gesture.Pan()
      .enabled(!disabled)
      .activeOffsetX([-DRAG_THRESHOLD, DRAG_THRESHOLD])
      .failOffsetY([-DRAG_THRESHOLD, DRAG_THRESHOLD])
      .runOnJS(true)
      .onBegin(() => {
        setPressed(true);
        setTouched(true);
      })
      .onStart((event) => {
        startValueRef.current = valueRef.current;
        setMoving(true);
        latest.current.updateFromPosition(event.x);
      })
      .onUpdate((event) => latest.current.updateFromPosition(event.x))
      .onEnd(() => latest.current.notifyIfChanged())
      .onFinalize(() => {
        setPressed(false);
        setMoving(false);
      });
    const tap = Gesture.Tap()
      .enabled(!disabled)
      .maxDistance(DRAG_THRESHOLD)
      .runOnJS(true)
      .onEnd((event, success) => {
        if (!success) return;
        startValueRef.current = valueRef.current;
        setTouched(true);
        latest.current.updateFromPosition(event.x);
        latest.current.notifyIfChanged();
      });
    return Gesture.Race(drag, tap);
  }, [disabled]);

  const adjust = (direction: SliderDirection): void => {
    const next = stepSliderValue(valueRef.current, direction, config);
    if (next === valueRef.current) return;
    update(next);
    onValueChange?.(next);
  };

  const onAccessibilityAction = (event: AccessibilityActionEvent): void => {
    if (disabled) return;
    if (event.nativeEvent.actionName === 'increment') adjust(1);
    if (event.nativeEvent.actionName === 'decrement') adjust(-1);
  };

  const onLayout = (event: LayoutChangeEvent): void => {
    setWidth(event.nativeEvent.layout.width);
  };

  const formattedValue = valueLabelFormat
    ? valueLabelFormat(value)
    : String(value);
  const { fillStyle, thumbStyle, animating } = useAnimatedSliderPosition(
    sliderValueToPercent(value, min, max),
    moving && marks.length === 0,
  );
  // After a tap, the label rides along with the thumb until it lands, instead
  // of vanishing mid-track on release.
  useEffect(() => {
    if (!pressed && !animating) setTouched(false);
  }, [pressed, animating]);
  const labeledMarks = marks.filter((mark) => mark.label);

  return (
    <Box
      ref={ref}
      lx={lx}
      style={StyleSheet.flatten([styles.root, style])}
      {...props}
    >
      <GestureDetector gesture={gesture}>
        <View
          testID='slider-control'
          accessible
          role='slider'
          accessibilityState={{ disabled: !!disabled }}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={value}
          aria-valuetext={formattedValue}
          accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
          onAccessibilityAction={onAccessibilityAction}
          accessibilityLabel={accessibilityLabel}
          accessibilityHint={accessibilityHint}
          accessibilityLabelledBy={accessibilityLabelledBy}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          style={styles.control}
          onLayout={onLayout}
        >
          <View style={styles.track}>
            <Animated.View style={[styles.fill, fillStyle]} />
            <View style={styles.rail} pointerEvents='none'>
              {marks.map((mark) => (
                <View
                  key={mark.value}
                  testID='slider-mark'
                  style={[
                    styles.mark,
                    styles.markEmpty,
                    { start: `${sliderValueToPercent(mark.value, min, max)}%` },
                  ]}
                />
              ))}
            </View>
            <Animated.View
              pointerEvents='none'
              style={[styles.filledMarksClip, fillStyle]}
            >
              <View style={[styles.filledMarks, { width: railWidth }]}>
                {marks.map((mark) => (
                  <View
                    key={mark.value}
                    style={[
                      styles.mark,
                      styles.markFilled,
                      {
                        start: `${sliderValueToPercent(mark.value, min, max)}%`,
                      },
                    ]}
                  />
                ))}
              </View>
            </Animated.View>
          </View>
          <View style={styles.rail} pointerEvents='none'>
            <Animated.View style={[styles.thumbAnchor, thumbStyle]}>
              {valueLabelDisplay === 'auto' && touched && !disabled && (
                <SliderTooltip label={formattedValue} />
              )}
              <Animated.View
                testID='slider-thumb'
                style={[styles.thumb, thumbSizeStyle]}
              />
            </Animated.View>
          </View>
        </View>
      </GestureDetector>
      {labeledMarks.length > 0 && (
        <View
          style={styles.labels}
          importantForAccessibility='no-hide-descendants'
          accessibilityElementsHidden
        >
          {labeledMarks.map((mark, i) => {
            const markPosition = sliderValueToPercent(mark.value, min, max);
            const room = getSliderMarkLabelRoom(labeledMarks, i, min, max);
            const labelWidth = (room / 100) * railWidth;
            return (
              <Text
                key={mark.value}
                numberOfLines={1}
                style={[
                  styles.label,
                  {
                    width: labelWidth,
                    start:
                      railInset +
                      (markPosition / 100) * railWidth -
                      labelWidth / 2,
                  },
                ]}
              >
                {mark.label}
              </Text>
            );
          })}
        </View>
      )}
    </Box>
  );
};
