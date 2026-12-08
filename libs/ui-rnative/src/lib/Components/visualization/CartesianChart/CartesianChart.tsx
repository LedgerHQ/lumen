import { useCallback, useMemo, useState } from 'react';
import type { LayoutChangeEvent } from 'react-native';
import { Svg } from 'react-native-svg';

import { useResolveViewStyle } from '../../../../styles';
import { useCommonTranslation } from '../../../../translations';
import { Box } from '../../primitives/Box';
import { MagneticPointsProvider } from '../Point/pointContext';
import { ScrubberProvider } from '../Scrubber/ScrubberProvider';
import { CartesianChartProvider, useBuildChartContext } from './context';
import { RevealAnimationProvider } from './RevealAnimation';
import type { CartesianChartProps } from './types';
import {
  DEFAULT_HEIGHT,
  OVERFLOW_BUFFER,
  OVERFLOW_OFFSET,
  resolveAxisPadding,
  resolveInset,
} from './utils';

export function CartesianChart({
  ref,
  lx = {},
  style,
  series,
  xAxis,
  yAxis,
  width,
  height = DEFAULT_HEIGHT,
  inset,
  axisPadding,
  ariaLabel,
  ariaBusy = false,
  overlay,
  children,
  enableScrubbing = false,
  onScrubberPositionChange,
  animate = true,
  magnetRadius,
  onLayout,
  ...props
}: Readonly<CartesianChartProps>) {
  const { t } = useCommonTranslation();
  const lxStyle = useResolveViewStyle(lx);
  const [measuredWidth, setMeasuredWidth] = useState<number | undefined>(width);

  const needsMeasurement = width === undefined;
  const handleLayout = useCallback(
    (e: LayoutChangeEvent) => {
      if (needsMeasurement) {
        setMeasuredWidth(e.nativeEvent.layout.width);
      }
      onLayout?.(e);
    },
    [needsMeasurement, onLayout],
  );

  const resolvedWidth = width ?? measuredWidth ?? 0;

  // The SVG canvas is enlarged by the overflow buffer on every side so edge
  // content (labels, points, ticks) is not clipped, then shifted back by
  // `OVERFLOW_OFFSET` so the drawing area still spans the container footprint.
  const svgWidth =
    resolvedWidth > 0
      ? resolvedWidth + OVERFLOW_BUFFER.left + OVERFLOW_BUFFER.right
      : 0;
  const svgHeight = height + OVERFLOW_BUFFER.top + OVERFLOW_BUFFER.bottom;

  const resolvedInset = useMemo(() => resolveInset(inset), [inset]);
  const resolvedAxisPadding = useMemo(
    () => resolveAxisPadding(axisPadding),
    [axisPadding],
  );

  const contextValue = useBuildChartContext({
    series,
    xAxis,
    yAxis,
    width: svgWidth,
    height: svgHeight,
    inset: resolvedInset,
    axisPadding: resolvedAxisPadding,
    loading: ariaBusy,
  });

  return (
    <Box
      testID='chart-container'
      {...props}
      ref={ref}
      onLayout={handleLayout}
      accessibilityRole='image'
      accessibilityLabel={ariaLabel || t('components.chart.defaultAriaLabel')}
      accessibilityState={{ busy: ariaBusy }}
      style={[
        style,
        lxStyle,
        {
          width: needsMeasurement ? undefined : resolvedWidth,
          height,
          overflow: 'visible',
        },
      ]}
    >
      {resolvedWidth > 0 && (
        <>
          <CartesianChartProvider value={contextValue}>
            <MagneticPointsProvider>
              <ScrubberProvider
                width={svgWidth}
                height={svgHeight}
                enableScrubbing={enableScrubbing}
                onScrubberPositionChange={onScrubberPositionChange}
                style={OVERFLOW_OFFSET}
                magnetRadius={magnetRadius}
              >
                <Svg
                  testID='chart-svg'
                  width={svgWidth}
                  height={svgHeight}
                  style={{ overflow: 'visible' }}
                >
                  <RevealAnimationProvider
                    drawingArea={contextValue.drawingArea}
                    series={series}
                    animate={animate}
                  >
                    {children}
                  </RevealAnimationProvider>
                </Svg>
              </ScrubberProvider>
            </MagneticPointsProvider>
          </CartesianChartProvider>
          {overlay}
        </>
      )}
    </Box>
  );
}
