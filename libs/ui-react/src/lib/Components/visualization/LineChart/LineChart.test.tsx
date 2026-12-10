import { render } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { ThemeProvider } from '../../core/ThemeProvider';

import { LineChart } from './LineChart';
import type { LineChartProps } from './types';

const sampleSeries = [
  {
    id: 'test',
    stroke: '#000',
    data: [10, 20, 30, 40, 50],
  },
];

const LineChartWrapper = (props: LineChartProps) => {
  return (
    <ThemeProvider>
      <LineChart {...props} />
    </ThemeProvider>
  );
};

const hasShimmerStyle = (container: HTMLElement): boolean => {
  return Array.from(container.querySelectorAll('style')).some((styleEl) =>
    styleEl.textContent?.includes('shimmer-pulse'),
  );
};

describe('LineChart', () => {
  it('renders an svg element', () => {
    const { getByTestId } = render(
      <LineChartWrapper series={sampleSeries} width={400} height={200} />,
    );
    getByTestId('chart-svg');
  });

  it('renders a path for each series', () => {
    const { getAllByTestId } = render(
      <LineChartWrapper series={sampleSeries} width={400} height={200} />,
    );
    expect(getAllByTestId('line-path')).toHaveLength(1);
  });

  it('renders XAxis when showXAxis is true', () => {
    const { getByTestId } = render(
      <LineChartWrapper
        series={sampleSeries}
        width={400}
        height={200}
        showXAxis
        xAxis={{ showLine: true }}
      />,
    );
    getByTestId('x-axis');
  });

  it('does not render XAxis when showXAxis is false', () => {
    const { queryByTestId } = render(
      <LineChartWrapper series={sampleSeries} width={400} height={200} />,
    );
    expect(queryByTestId('x-axis')).toBeNull();
  });

  describe('resolves undefined axis overrides back to defaults', () => {
    const baselineCoord = (
      props: LineChartProps,
      axisTestId: 'x-axis' | 'y-axis',
      coord: 'x1' | 'y1',
    ): string | null => {
      const { container } = render(
        <LineChartWrapper
          series={sampleSeries}
          width={400}
          height={200}
          {...props}
        />,
      );
      return (
        container
          .querySelector(`[data-testid="${axisTestId}"] line`)
          ?.getAttribute(coord) ?? null
      );
    };

    it('treats an undefined x-axis position like the default', () => {
      const undefinedPosition = baselineCoord(
        { showXAxis: true, xAxis: { position: undefined, showLine: true } },
        'x-axis',
        'y1',
      );
      const explicitPosition = baselineCoord(
        { showXAxis: true, xAxis: { position: 'bottom', showLine: true } },
        'x-axis',
        'y1',
      );

      expect(undefinedPosition).not.toBeNull();
      expect(undefinedPosition).toBe(explicitPosition);
    });

    it('treats undefined y-axis position/width like the defaults', () => {
      const undefinedConfig = baselineCoord(
        {
          showYAxis: true,
          yAxis: { position: undefined, width: undefined, showLine: true },
        },
        'y-axis',
        'x1',
      );
      const explicitConfig = baselineCoord(
        {
          showYAxis: true,
          yAxis: { position: 'start', width: 40, showLine: true },
        },
        'y-axis',
        'x1',
      );

      expect(undefinedConfig).not.toBeNull();
      expect(undefinedConfig).toBe(explicitConfig);
    });
  });

  it('renders with no series', () => {
    const { getByTestId } = render(
      <LineChartWrapper width={400} height={200} />,
    );
    getByTestId('chart-svg');
  });

  it('renders area fill when showArea is true', () => {
    const { getAllByTestId } = render(
      <LineChartWrapper
        series={sampleSeries}
        width={400}
        height={200}
        showArea
      />,
    );
    expect(getAllByTestId('line-path')).toHaveLength(1);
    expect(getAllByTestId('line-area')).toHaveLength(1);
    expect(getAllByTestId('line-gradient')).toHaveLength(1);
  });

  it('does not render area fill when showArea is false', () => {
    const { queryAllByTestId } = render(
      <LineChartWrapper series={sampleSeries} width={400} height={200} />,
    );
    expect(queryAllByTestId('line-gradient')).toHaveLength(0);
  });

  it('renders clip-path animation wrapper by default', () => {
    const { container } = render(
      <LineChartWrapper series={sampleSeries} width={400} height={200} />,
    );
    const clipPathEl = container.querySelector('clipPath');
    expect(clipPathEl).not.toBeNull();
  });

  it('does not render clip-path when animate is false', () => {
    const { container } = render(
      <LineChartWrapper
        series={sampleSeries}
        width={400}
        height={200}
        animate={false}
      />,
    );
    const clipPathEl = container.querySelector('clipPath');
    expect(clipPathEl).toBeNull();
  });

  describe('null gaps and connectNulls', () => {
    const gappedSeries = [
      {
        id: 'gapped',
        stroke: '#000',
        data: [10, 20, null, 40, 50],
      },
    ];

    const linePathD = (container: HTMLElement): string =>
      container.querySelector('[data-testid="line-path"]')?.getAttribute('d') ??
      '';

    it('breaks the line into multiple segments at null values by default', () => {
      const { container } = render(
        <LineChartWrapper series={gappedSeries} width={400} height={200} />,
      );

      expect(linePathD(container).match(/M/g)).toHaveLength(2);
    });

    it('draws a single continuous segment when connectNulls is true', () => {
      const { container } = render(
        <LineChartWrapper
          series={gappedSeries}
          width={400}
          height={200}
          connectNulls
        />,
      );

      expect(linePathD(container).match(/M/g)).toHaveLength(1);
    });

    it('honors connectNulls per series', () => {
      const { getAllByTestId } = render(
        <LineChartWrapper
          series={[
            {
              id: 'connected',
              stroke: '#000',
              data: [10, 20, null, 40, 50],
              connectNulls: true,
            },
            { id: 'gapped', stroke: '#111', data: [50, 40, null, 20, 10] },
          ]}
          width={400}
          height={200}
        />,
      );

      const paths = getAllByTestId('line-path');
      expect(paths[0].getAttribute('d')?.match(/M/g)).toHaveLength(1);
      expect(paths[1].getAttribute('d')?.match(/M/g)).toHaveLength(2);
    });

    it('lets the chart-level connectNulls override the per-series value', () => {
      const { container } = render(
        <LineChartWrapper
          series={[
            {
              id: 'gapped',
              stroke: '#000',
              data: [10, 20, null, 40, 50],
              connectNulls: false,
            },
          ]}
          width={400}
          height={200}
          connectNulls
        />,
      );

      expect(linePathD(container).match(/M/g)).toHaveLength(1);
    });
  });

  describe('enableColorContrast', () => {
    it('renders without error when enableColorContrast is true and series have strokes', () => {
      const { getAllByTestId } = render(
        <LineChartWrapper
          series={[
            { id: 'test', stroke: '#f5f5f5', data: [10, 20, 30, 40, 50] },
          ]}
          width={400}
          height={200}
          enableColorContrast
        />,
      );
      expect(getAllByTestId('line-path')).toHaveLength(1);
    });

    it('renders without error when enableColorContrast is true and series have no stroke', () => {
      const noStrokeSeries = [{ id: 'test', data: [10, 20, 30] }];
      const { getAllByTestId } = render(
        <LineChartWrapper
          series={noStrokeSeries}
          width={400}
          height={200}
          enableColorContrast
        />,
      );
      expect(getAllByTestId('line-path')).toHaveLength(1);
    });

    it('renders without error when enableColorContrast is false (default)', () => {
      const { getAllByTestId } = render(
        <LineChartWrapper series={sampleSeries} width={400} height={200} />,
      );
      expect(getAllByTestId('line-path')).toHaveLength(1);
    });
  });

  describe('loading and empty states', () => {
    it('renders the shimmering placeholder with no data while loading (state 1)', () => {
      const { getByTestId, queryByTestId, container } = render(
        <LineChartWrapper width={400} height={200} loading />,
      );

      getByTestId('chart-empty-state');
      expect(hasShimmerStyle(container)).toBe(true);
      expect(queryByTestId('line-path')).toBeNull();
      expect(queryByTestId('chart-empty-label')).toBeNull();
    });

    it('renders the placeholder with the empty label when there is no data and not loading (state 2)', () => {
      const { getByTestId, queryByTestId, container } = render(
        <LineChartWrapper width={400} height={200} emptyLabel='Nothing here' />,
      );

      getByTestId('chart-empty-state');
      expect(hasShimmerStyle(container)).toBe(false);
      expect(getByTestId('chart-empty-label').textContent).toBe('Nothing here');
      expect(queryByTestId('line-path')).toBeNull();
    });

    it('defaults the empty label to "No data"', () => {
      const { getByTestId } = render(
        <LineChartWrapper width={400} height={200} />,
      );

      expect(getByTestId('chart-empty-label').textContent).toBe('No data');
    });

    it('keeps rendering the real line and axes during a transition load (state 3)', () => {
      const { getByTestId, queryByTestId } = render(
        <LineChartWrapper
          series={sampleSeries}
          width={400}
          height={200}
          showXAxis
          loading
        />,
      );

      getByTestId('line-path');
      getByTestId('x-axis');
      expect(queryByTestId('chart-empty-state')).toBeNull();
      expect(queryByTestId('chart-empty-label')).toBeNull();
    });

    it('renders the normal chart when idle with data (state 4)', () => {
      const { getByTestId, queryByTestId } = render(
        <LineChartWrapper series={sampleSeries} width={400} height={200} />,
      );

      getByTestId('line-path');
      expect(queryByTestId('chart-empty-state')).toBeNull();
      expect(queryByTestId('chart-empty-label')).toBeNull();
    });
  });
});

describe('LineChart prop forwarding', () => {
  it('forwards ref and className, and keeps its own height over style', () => {
    const ref = createRef<HTMLDivElement>();
    const { getByTestId } = render(
      <LineChartWrapper
        ref={ref}
        series={sampleSeries}
        height={120}
        className='mt-8'
        style={{ height: 10, margin: 4 }}
      />,
    );

    const root = getByTestId('chart-container');
    expect(ref.current).toBe(root);
    expect(root.classList.contains('mt-8')).toBe(true);
    expect(root.style.margin).toBe('4px');
    expect(root.style.height).toBe('120px');
  });
});
