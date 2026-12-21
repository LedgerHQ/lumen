import { useCallback, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { scheduleOnRN } from 'react-native-worklets';
import { useCommonTranslation } from '../../../../translations';
import { useControllableState } from '../../../utils';
import { Box } from '../../primitives/Box';
import { DONUT_GEOMETRY } from '../config';
import { toRingLocalPoint } from './constants';
import { DonutChartAnimatedCenter } from './DonutChartAnimatedCenter';
import { DonutRing } from './DonutRing';
import { DonutSizeProvider } from './donutSizeContext';
import { useContrastSafeSeries } from './hooks/useContrastSafeSeries';
import type { DonutChartProps } from './types';
import {
  buildRingSegments,
  findSegmentIdAtPoint,
  formatPercentLabel,
  getCenterMaxWidth,
  getSegmentPercents,
} from './utils';

export function DonutChart({
  style,
  series: seriesProp,
  size = 'md',
  accessibilityLabel,
  loading = false,
  static: isStatic = false,
  activeId: activeIdProp,
  defaultActiveId = null,
  onActiveIdChange,
  renderCenter,
  renderCenterActive,
  enableColorContrast = false,
  ...props
}: DonutChartProps) {
  const { t } = useCommonTranslation();
  const geometry = DONUT_GEOMETRY[size];

  const [interactiveActiveId, setActiveId] = useControllableState({
    prop: activeIdProp,
    defaultProp: defaultActiveId,
    onChange: onActiveIdChange,
  });
  const interactive = !isStatic;
  const activeId = interactive ? interactiveActiveId : null;

  const series = useContrastSafeSeries(seriesProp, enableColorContrast);

  const segments = useMemo(
    () => buildRingSegments(series, geometry),
    [series, geometry],
  );

  const activeSegment = useMemo(() => {
    const index = series.findIndex((segment) => segment.id === activeId);
    if (activeId == null || index === -1) {
      return null;
    }
    const percent = getSegmentPercents(series)[index];
    return {
      ...series[index],
      percent,
      percentLabel: formatPercentLabel(percent),
    };
  }, [series, activeId]);

  const handleSegmentPress = useCallback(
    (id: string) => {
      setActiveId((prev) => (prev === id ? null : id));
    },
    [setActiveId],
  );

  const handleTap = useCallback(
    (point: { x: number; y: number }) => {
      if (loading) {
        return;
      }
      const localPoint = toRingLocalPoint(point, geometry);
      const hitId = findSegmentIdAtPoint(segments, localPoint, geometry);
      if (hitId) {
        handleSegmentPress(hitId);
      }
    },
    [segments, geometry, handleSegmentPress, loading],
  );

  const tap = useMemo(
    () =>
      Gesture.Tap().onEnd((e, success) => {
        'worklet';
        if (success) {
          scheduleOnRN(handleTap, { x: e.x, y: e.y });
        }
      }),
    [handleTap],
  );

  const hasCenter = renderCenter != null || renderCenterActive != null;
  const useAnimatedCenter = interactive && renderCenterActive != null;

  const renderRestingCenter = useCallback(
    () => renderCenter?.({ series, activeSegment: null }) ?? null,
    [renderCenter, series],
  );

  const renderActiveCenter = useCallback(
    (segment: NonNullable<typeof activeSegment>) =>
      renderCenterActive?.({ activeSegment: segment }) ?? null,
    [renderCenterActive],
  );

  return (
    <Box
      testID='donut-chart'
      {...props}
      style={[style, { width: geometry.box, height: geometry.box }]}
    >
      <DonutRing
        segments={segments}
        geometry={geometry}
        accessibilityLabel={
          loading
            ? t('components.chart.loadingAriaLabel')
            : (accessibilityLabel ?? t('components.chart.defaultAriaLabel'))
        }
        activeId={activeId}
        loading={loading}
        interactive={interactive}
      />
      {interactive && (
        <GestureDetector gesture={tap}>
          <View
            testID='donut-gesture-overlay'
            style={StyleSheet.absoluteFill}
          />
        </GestureDetector>
      )}
      {hasCenter && (
        <View
          testID='donut-center'
          pointerEvents='box-none'
          style={[
            StyleSheet.absoluteFill,
            { alignItems: 'center', justifyContent: 'center' },
          ]}
        >
          <DonutSizeProvider value={{ size }}>
            {useAnimatedCenter ? (
              <DonutChartAnimatedCenter
                activeSegment={activeSegment}
                contentWidth={getCenterMaxWidth(size)}
                renderResting={renderRestingCenter}
                renderActive={renderActiveCenter}
              />
            ) : (
              renderCenter?.({ activeSegment, series })
            )}
          </DonutSizeProvider>
        </View>
      )}
    </Box>
  );
}
