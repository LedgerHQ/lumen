import { useMemo, type FocusEvent } from 'react';
import { useCommonTranslation } from '../../../../translations';
import { useControllableState } from '../../../../utils/useControllableState';

import { DonutChartAnimatedCenter } from './DonutChartAnimatedCenter';
import { DonutRing } from './DonutRing';
import { DonutSizeProvider } from './donutSizeContext';
import { useContrastSafeSeries } from './hooks/useContrastSafeSeries';
import type { DonutChartProps } from './types';
import {
  buildRingSegments,
  DONUT_GEOMETRY,
  formatPercentLabel,
  getSegmentPercents,
} from './utils';

export function DonutChart({
  className,
  style,
  series: seriesProp,
  size = 'md',
  ariaLabel,
  loading = false,
  static: isStatic = false,
  activeId: activeIdProp,
  defaultActiveId = null,
  onActiveIdChange,
  renderCenter,
  renderCenterActive,
  enableColorContrast = false,
  onMouseLeave,
  onBlur,
  ...props
}: DonutChartProps) {
  const { t } = useCommonTranslation();
  const geometry = DONUT_GEOMETRY[size];

  const series = useContrastSafeSeries(seriesProp, enableColorContrast);

  const [interactiveActiveId, setActiveId] = useControllableState({
    prop: activeIdProp,
    defaultProp: defaultActiveId,
    onChange: onActiveIdChange,
  });
  const interactive = !isStatic;
  const activeId = interactive ? interactiveActiveId : null;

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

  const resetActiveId = (): void => {
    if (activeId !== null) {
      setActiveId(null);
    }
  };

  const handleRingBlur = (event: FocusEvent<HTMLDivElement>): void => {
    const { relatedTarget } = event;
    const focusLeftRing =
      !(relatedTarget instanceof Node) ||
      !event.currentTarget.contains(relatedTarget);
    if (focusLeftRing) {
      resetActiveId();
    }
  };

  const hasCenter = renderCenter != null || renderCenterActive != null;
  const useAnimatedCenter = interactive && renderCenterActive != null;

  return (
    <div
      data-testid='donut-chart'
      {...props}
      role='presentation'
      className={className}
      style={{
        ...style,
        position: 'relative',
        width: geometry.box,
        height: geometry.box,
      }}
      onMouseLeave={
        interactive
          ? (event) => {
              resetActiveId();
              onMouseLeave?.(event);
            }
          : onMouseLeave
      }
      onBlur={
        interactive
          ? (event) => {
              handleRingBlur(event);
              onBlur?.(event);
            }
          : onBlur
      }
    >
      <DonutRing
        segments={segments}
        geometry={geometry}
        ariaLabel={
          loading
            ? t('components.chart.loadingAriaLabel')
            : (ariaLabel ?? t('components.chart.defaultAriaLabel'))
        }
        activeId={activeId}
        loading={loading}
        interactive={interactive}
        onSegmentEnter={setActiveId}
      />
      {hasCenter && (
        <div
          data-testid='donut-center'
          className='pointer-events-none absolute inset-0 flex items-center justify-center'
        >
          <DonutSizeProvider value={{ size }}>
            {useAnimatedCenter ? (
              <DonutChartAnimatedCenter
                activeSegment={activeSegment}
                renderResting={() =>
                  renderCenter?.({ series, activeSegment: null }) ?? null
                }
                renderActive={(segment) =>
                  renderCenterActive({ activeSegment: segment })
                }
              />
            ) : (
              renderCenter?.({ activeSegment, series })
            )}
          </DonutSizeProvider>
        </div>
      )}
    </div>
  );
}
