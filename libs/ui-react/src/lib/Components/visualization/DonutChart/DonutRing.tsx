import { useCallback, useMemo, useRef } from 'react';
import type { ComponentProps } from 'react';
import { chartConfig } from '../config';

import { useDonutLoadingAnimation } from './hooks/useDonutLoadingAnimation';
import { RevealAnimation } from './RevealAnimation';
import type { DonutGeometry, DonutRingSegment } from './types';
import { buildPlaceholderSegments, getDonutViewBox } from './utils';

const { hover } = chartConfig.donut;

type RingSegmentPathProps = ComponentProps<'path'> & {
  segment: DonutRingSegment;
};

function RingSegmentPath({ segment, ...props }: RingSegmentPathProps) {
  return (
    <path
      data-testid='donut-segment'
      data-segment-id={segment.id}
      d={segment.path}
      fill={segment.color}
      {...props}
    />
  );
}

type RingSegmentProps = {
  segment: DonutRingSegment;
  activeId: string | null;
  onSegmentEnter: (id: string) => void;
};

function RingSegment({ segment, activeId, onSegmentEnter }: RingSegmentProps) {
  const isActive = activeId === segment.id;
  const opacity =
    !segment.hoverEnabled || activeId == null || isActive
      ? 1
      : hover.dimOpacity;
  const { x, y } = isActive ? segment.hoverTranslate : { x: 0, y: 0 };

  const handleSegmentEnter = useCallback(() => {
    onSegmentEnter(segment.id);
  }, [segment.id, onSegmentEnter]);

  return (
    <RingSegmentPath
      segment={segment}
      role='button'
      aria-label={segment.id}
      aria-pressed={isActive}
      tabIndex={0}
      className='outline-none focus-visible:outline-2 focus-visible:outline-focus'
      onMouseEnter={handleSegmentEnter}
      onFocus={handleSegmentEnter}
      style={{
        cursor: 'pointer',
        opacity,
        transform: `translate(${x}px, ${y}px)`,
        transition: segment.hoverEnabled
          ? `${hover.opacityTransition}, ${hover.popTransition}`
          : undefined,
      }}
    />
  );
}

function EmptyRing({ geometry }: { geometry: DonutGeometry }) {
  const segments = useMemo(
    () => buildPlaceholderSegments(geometry),
    [geometry],
  );

  return (
    <g data-testid='donut-empty'>
      {segments.map((segment) => (
        <path
          key={segment.id}
          data-testid='donut-placeholder'
          d={segment.path}
          fill={chartConfig.donut.emptyRingColor}
        />
      ))}
    </g>
  );
}

function LoadingRing({ geometry }: { geometry: DonutGeometry }) {
  const segments = useMemo(
    () => buildPlaceholderSegments(geometry),
    [geometry],
  );
  const { animationStyle, keyframe, getSegmentDelay } =
    useDonutLoadingAnimation();

  return (
    <>
      <style>{keyframe}</style>
      <g data-testid='donut-loading'>
        {segments.map((segment) => (
          <path
            key={segment.id}
            data-testid='donut-placeholder'
            d={segment.path}
            fill={chartConfig.donut.emptyRingColor}
            style={{
              animation: animationStyle,
              animationDelay: getSegmentDelay(segment.midAngle),
            }}
          />
        ))}
      </g>
    </>
  );
}

type DonutRingProps = {
  segments: DonutRingSegment[];
  geometry: DonutGeometry;
  ariaLabel?: string;
  activeId: string | null;
  loading?: boolean;
  interactive?: boolean;
  onSegmentEnter: (id: string) => void;
};

function useRevealKey(loading: boolean): number {
  const keyRef = useRef(0);
  const prevRef = useRef(loading);
  if (prevRef.current && !loading) {
    keyRef.current += 1;
  }
  prevRef.current = loading;
  return keyRef.current;
}

// Internal, not exported. Segment paths are origin-centered, so the group is translated to the viewBox center.
export function DonutRing({
  segments,
  geometry,
  ariaLabel,
  activeId,
  loading = false,
  interactive = true,
  onSegmentEnter,
}: DonutRingProps) {
  const { box } = geometry;
  const center = box / 2;
  const hasSegments = segments.length > 0;
  const revealKey = useRevealKey(loading);

  return (
    <RevealAnimation key={revealKey}>
      <svg
        data-testid='donut-ring'
        width={box}
        height={box}
        viewBox={getDonutViewBox(geometry)}
        role={loading || !hasSegments || !interactive ? 'img' : 'group'}
        aria-label={ariaLabel}
        aria-busy={loading || undefined}
        style={{ display: 'block', overflow: 'visible' }}
      >
        <g transform={`translate(${center}, ${center})`}>
          {loading ? (
            <LoadingRing geometry={geometry} />
          ) : hasSegments ? (
            segments.map((segment) =>
              interactive ? (
                <RingSegment
                  key={segment.id}
                  segment={segment}
                  activeId={activeId}
                  onSegmentEnter={onSegmentEnter}
                />
              ) : (
                <RingSegmentPath key={segment.id} segment={segment} />
              ),
            )
          ) : (
            <EmptyRing geometry={geometry} />
          )}
        </g>
      </svg>
    </RevealAnimation>
  );
}
