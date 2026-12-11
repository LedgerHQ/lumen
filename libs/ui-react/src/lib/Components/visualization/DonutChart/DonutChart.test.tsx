import { fireEvent, render } from '@testing-library/react';
import { createRef } from 'react';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { ThemeProvider } from '../../core/ThemeProvider';

import { chartConfig } from '../config';

import { DonutChart } from './DonutChart';
import { DonutChartCenter } from './DonutChartCenter';
import { DonutChartDescription } from './DonutChartDescription';
import { DonutChartTitle } from './DonutChartTitle';
import { DonutSizeProvider } from './donutSizeContext';
import type { DonutChartProps, DonutSegment } from './types';
import { getCenterContentInset } from './utils';

const wrapper = ({ children }: { children: ReactNode }) => (
  <ThemeProvider>{children}</ThemeProvider>
);

const sampleSeries: DonutSegment[] = [
  { id: 'bitcoin', label: 'Bitcoin', value: 50 },
  { id: 'ethereum', label: 'Ethereum', value: 30 },
  { id: 'tether', label: 'Tether', value: 20 },
];

const placeholderCount = chartConfig.donut.placeholder.segmentValues.length;

const getLoadingWaveStyle = (container: HTMLElement): string | null => {
  const styleEl = Array.from(container.querySelectorAll('style')).find((el) =>
    el.textContent?.includes('donut-loading-wave'),
  );
  return styleEl?.textContent ?? null;
};

describe('DonutChart', () => {
  it('renders the ring', () => {
    const { getByTestId } = render(<DonutChart series={sampleSeries} />, {
      wrapper,
    });
    getByTestId('donut-ring');
  });

  it('renders one segment path per series entry', () => {
    const { getAllByTestId } = render(<DonutChart series={sampleSeries} />, {
      wrapper,
    });
    expect(getAllByTestId('donut-segment')).toHaveLength(3);
  });

  it('renders segments in series order', () => {
    const { getAllByTestId } = render(<DonutChart series={sampleSeries} />, {
      wrapper,
    });
    const ids = getAllByTestId('donut-segment').map((el) =>
      el.getAttribute('data-segment-id'),
    );
    expect(ids).toEqual(['bitcoin', 'ethereum', 'tether']);
  });

  it('defaults to the md ring (168px)', () => {
    const { getByTestId } = render(<DonutChart series={sampleSeries} />, {
      wrapper,
    });
    expect(getByTestId('donut-ring').getAttribute('width')).toBe('168');
  });

  it('renders the sm ring (80px)', () => {
    const { getByTestId } = render(
      <DonutChart series={sampleSeries} size='sm' />,
      { wrapper },
    );
    expect(getByTestId('donut-ring').getAttribute('width')).toBe('80');
  });

  it('skips zero-value segments and renders only the positive ones', () => {
    const { getAllByTestId } = render(
      <DonutChart
        series={[
          { id: 'bitcoin', label: 'Bitcoin', value: 60 },
          { id: 'empty', label: 'Empty', value: 0 },
          { id: 'ethereum', label: 'Ethereum', value: 40 },
        ]}
      />,
      { wrapper },
    );
    const ids = getAllByTestId('donut-segment').map((el) =>
      el.getAttribute('data-segment-id'),
    );
    expect(ids).toEqual(['bitcoin', 'ethereum']);
  });

  it('renders the faint empty ring and no segments for an empty series', () => {
    const { getByTestId, queryByTestId } = render(<DonutChart series={[]} />, {
      wrapper,
    });
    getByTestId('donut-empty');
    expect(queryByTestId('donut-segment')).toBeNull();
  });

  it('renders the empty ring when every value is zero', () => {
    const { getByTestId, queryByTestId } = render(
      <DonutChart
        series={[
          { id: 'a', label: 'A', value: 0 },
          { id: 'b', label: 'B', value: 0 },
        ]}
      />,
      { wrapper },
    );
    getByTestId('donut-empty');
    expect(queryByTestId('donut-segment')).toBeNull();
  });

  describe('loading', () => {
    it('renders the animated placeholder instead of real segments', () => {
      const { getByTestId, queryByTestId } = render(
        <DonutChart series={sampleSeries} loading />,
        { wrapper },
      );

      getByTestId('donut-loading');
      expect(queryByTestId('donut-segment')).toBeNull();
      expect(queryByTestId('donut-empty')).toBeNull();
    });

    it('renders one placeholder path per configured placeholder segment', () => {
      const { getAllByTestId } = render(
        <DonutChart series={sampleSeries} loading />,
        { wrapper },
      );

      expect(getAllByTestId('donut-placeholder')).toHaveLength(
        placeholderCount,
      );
    });

    it('injects a keyframe style and animates the placeholder paths while loading', () => {
      const { getAllByTestId, container } = render(
        <DonutChart series={sampleSeries} loading />,
        { wrapper },
      );

      expect(getLoadingWaveStyle(container)).toContain('@keyframes');

      getAllByTestId('donut-placeholder').forEach((path) => {
        expect(path.getAttribute('style')).toContain('animation');
      });
    });

    it('holds the placeholder opaque under reduced motion', () => {
      const { container } = render(
        <DonutChart series={sampleSeries} loading />,
        { wrapper },
      );

      expect(getLoadingWaveStyle(container)).toContain(
        '@media (prefers-reduced-motion: reduce)',
      );
    });

    it('does not inject a loading style when not loading', () => {
      const { getByTestId, getAllByTestId, container } = render(
        <DonutChart series={[]} />,
        { wrapper },
      );

      getByTestId('donut-empty');
      expect(getLoadingWaveStyle(container)).toBeNull();

      getAllByTestId('donut-placeholder').forEach((path) => {
        expect(path.getAttribute('style') ?? '').not.toContain('animation');
      });
    });

    it('sets aria-busy and the loading aria label on the ring', () => {
      const { getByTestId } = render(
        <DonutChart
          series={sampleSeries}
          ariaLabel='Portfolio breakdown'
          loading
        />,
        { wrapper },
      );

      const ring = getByTestId('donut-ring');
      expect(ring.getAttribute('aria-busy')).toBe('true');
      expect(ring.getAttribute('aria-label')).toBe('Loading chart');
    });

    it('keeps rendering the center content, left to the consumer', () => {
      const renderCenter = vi.fn(() => null);
      const { getByTestId } = render(
        <DonutChart
          series={sampleSeries}
          renderCenter={renderCenter}
          loading
        />,
        { wrapper },
      );

      getByTestId('donut-center');
      expect(renderCenter).toHaveBeenCalled();
    });
  });

  describe('interactivity', () => {
    it('activates a segment on hover and dims the others', () => {
      const onActiveIdChange = vi.fn();
      const { getAllByTestId } = render(
        <DonutChart
          series={sampleSeries}
          onActiveIdChange={onActiveIdChange}
        />,
        { wrapper },
      );

      fireEvent.mouseEnter(
        getAllByTestId('donut-segment').find(
          (el) => el.getAttribute('data-segment-id') === 'ethereum',
        )!,
      );

      expect(onActiveIdChange).toHaveBeenCalledWith('ethereum');

      const segments = getAllByTestId('donut-segment');
      segments.forEach((segment) => {
        const id = segment.getAttribute('data-segment-id');
        const opacity = Number(segment.style.opacity);
        if (id === 'ethereum') {
          expect(opacity).toBe(1);
          expect(segment.style.transform).not.toBe('translate(0px, 0px)');
          expect(segment).toHaveAttribute('aria-pressed', 'true');
        } else {
          expect(opacity).toBe(chartConfig.donut.hover.dimOpacity);
          expect(segment.style.transform).toBe('translate(0px, 0px)');
          expect(segment).toHaveAttribute('aria-pressed', 'false');
        }
        expect(segment).toHaveAttribute('aria-label', id);
      });
    });

    it('resets activeId on mouseleave of the container', () => {
      const onActiveIdChange = vi.fn();
      const { getByTestId, getAllByTestId } = render(
        <DonutChart
          series={sampleSeries}
          onActiveIdChange={onActiveIdChange}
        />,
        { wrapper },
      );

      fireEvent.mouseEnter(
        getAllByTestId('donut-segment').find(
          (el) => el.getAttribute('data-segment-id') === 'bitcoin',
        )!,
      );
      onActiveIdChange.mockClear();

      fireEvent.mouseLeave(getByTestId('donut-chart'));

      expect(onActiveIdChange).toHaveBeenCalledWith(null);
    });

    it('respects controlled activeId for dimming', () => {
      const { getAllByTestId } = render(
        <DonutChart series={sampleSeries} activeId='tether' />,
        { wrapper },
      );

      const segments = getAllByTestId('donut-segment');
      segments.forEach((segment) => {
        const id = segment.getAttribute('data-segment-id');
        const opacity = Number(segment.style.opacity);
        if (id === 'tether') {
          expect(opacity).toBe(1);
          expect(segment.style.transform).not.toBe('translate(0px, 0px)');
        } else {
          expect(opacity).toBe(chartConfig.donut.hover.dimOpacity);
        }
      });
    });

    it('calls onActiveIdChange in controlled mode without self-updating', () => {
      const onActiveIdChange = vi.fn();
      const { getAllByTestId } = render(
        <DonutChart
          series={sampleSeries}
          activeId='bitcoin'
          onActiveIdChange={onActiveIdChange}
        />,
        { wrapper },
      );

      fireEvent.mouseEnter(
        getAllByTestId('donut-segment').find(
          (el) => el.getAttribute('data-segment-id') === 'ethereum',
        )!,
      );

      expect(onActiveIdChange).toHaveBeenCalledWith('ethereum');

      // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
      const bitcoin = getAllByTestId('donut-segment').find(
        (el) => el.getAttribute('data-segment-id') === 'bitcoin',
      )!;
      expect(Number(bitcoin.style.opacity)).toBe(1);

      expect(
        Number(
          getAllByTestId('donut-segment').find(
            (el) => el.getAttribute('data-segment-id') === 'ethereum',
          )!.style.opacity,
        ),
      ).toBe(chartConfig.donut.hover.dimOpacity);
    });

    it('renders with defaultActiveId in uncontrolled mode', () => {
      const { getAllByTestId } = render(
        <DonutChart series={sampleSeries} defaultActiveId='ethereum' />,
        { wrapper },
      );

      // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
      const ethereum = getAllByTestId('donut-segment').find(
        (el) => el.getAttribute('data-segment-id') === 'ethereum',
      )!;
      expect(Number(ethereum.style.opacity)).toBe(1);
      expect(ethereum.style.transform).not.toBe('translate(0px, 0px)');

      // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
      const bitcoin = getAllByTestId('donut-segment').find(
        (el) => el.getAttribute('data-segment-id') === 'bitcoin',
      )!;
      expect(Number(bitcoin.style.opacity)).toBe(
        chartConfig.donut.hover.dimOpacity,
      );
    });

    it('uses a pointer cursor on segments', () => {
      const { getAllByTestId } = render(<DonutChart series={sampleSeries} />, {
        wrapper,
      });
      getAllByTestId('donut-segment').forEach((segment) => {
        expect(segment.style.cursor).toBe('pointer');
      });
    });

    it('does not animate hover for a single segment', () => {
      const onActiveIdChange = vi.fn();
      const { getAllByTestId } = render(
        <DonutChart
          series={[{ id: 'bitcoin', label: 'Bitcoin', value: 100 }]}
          onActiveIdChange={onActiveIdChange}
        />,
        { wrapper },
      );

      const segment = getAllByTestId('donut-segment')[0];
      fireEvent.mouseEnter(segment);

      expect(onActiveIdChange).toHaveBeenCalledWith('bitcoin');
      expect(segment.style.transform).toBe('translate(0px, 0px)');
      expect(segment.style.transition).toBe('');
      expect(Number(segment.style.opacity)).toBe(1);
    });
  });

  describe('enableInteraction={false}', () => {
    it('renders a single labeled image with plain segment paths', () => {
      const { getByTestId, getAllByTestId } = render(
        <DonutChart
          series={sampleSeries}
          ariaLabel='Portfolio'
          enableInteraction={false}
        />,
        { wrapper },
      );

      const ring = getByTestId('donut-ring');
      expect(ring).toHaveAttribute('role', 'img');
      expect(ring).toHaveAttribute('aria-label', 'Portfolio');

      const segments = getAllByTestId('donut-segment');
      expect(segments).toHaveLength(3);
      segments.forEach((segment) => {
        expect(segment).not.toHaveAttribute('role');
        expect(segment).not.toHaveAttribute('tabindex');
        expect(segment).not.toHaveAttribute('aria-pressed');
        expect(segment).not.toHaveAttribute('aria-label');
        expect(segment.style.cursor).toBe('');
      });
    });

    it('does not dim or pop segments on hover or focus', () => {
      const { getAllByTestId } = render(
        <DonutChart series={sampleSeries} enableInteraction={false} />,
        { wrapper },
      );

      const [first] = getAllByTestId('donut-segment');
      fireEvent.mouseEnter(first);
      fireEvent.focus(first);

      getAllByTestId('donut-segment').forEach((segment) => {
        expect(segment.style.opacity).toBe('');
        expect(segment.style.transform).toBe('');
      });
    });

    it('calls renderCenter with activeSegment=null after hovering a segment', () => {
      const renderCenter = vi.fn<NonNullable<DonutChartProps['renderCenter']>>(
        () => null,
      );
      const { getAllByTestId } = render(
        <DonutChart
          series={sampleSeries}
          enableInteraction={false}
          renderCenter={renderCenter}
        />,
        { wrapper },
      );

      fireEvent.mouseEnter(getAllByTestId('donut-segment')[0]);

      expect(renderCenter).toHaveBeenCalled();
      renderCenter.mock.calls.forEach(([params]) => {
        expect(params).toEqual({ activeSegment: null, series: sampleSeries });
      });
    });

    it('still forwards consumer mouseleave and blur handlers', () => {
      const onMouseLeave = vi.fn();
      const onBlur = vi.fn();
      const { getByTestId } = render(
        <DonutChart
          series={sampleSeries}
          enableInteraction={false}
          onMouseLeave={onMouseLeave}
          onBlur={onBlur}
        />,
        { wrapper },
      );

      const root = getByTestId('donut-chart');
      fireEvent.mouseLeave(root);
      fireEvent.blur(root);

      expect(onMouseLeave).toHaveBeenCalledTimes(1);
      expect(onBlur).toHaveBeenCalledTimes(1);
    });

    it('ignores activeId and renderCenterActive', () => {
      const renderCenter = vi.fn<NonNullable<DonutChartProps['renderCenter']>>(
        () => null,
      );
      const renderCenterActive = vi.fn(() => null);
      const { getAllByTestId } = render(
        <DonutChart
          series={sampleSeries}
          enableInteraction={false}
          activeId='bitcoin'
          renderCenter={renderCenter}
          renderCenterActive={renderCenterActive}
        />,
        { wrapper },
      );

      getAllByTestId('donut-segment').forEach((segment) => {
        expect(segment.style.opacity).toBe('');
      });
      expect(renderCenterActive).not.toHaveBeenCalled();
      expect(renderCenter).toHaveBeenCalledWith({
        activeSegment: null,
        series: sampleSeries,
      });
    });
  });

  describe('DonutChartCenter', () => {
    it('applies the default layout classes', () => {
      const { getByTestId } = render(
        <DonutChartCenter data-testid='center' />,
        { wrapper },
      );

      expect(getByTestId('center').className).toContain(
        'pointer-events-auto flex min-w-0 flex-col items-center',
      );
    });

    it('lets consumers add spacing and override alignment via className', () => {
      const { getByTestId } = render(
        <DonutChartCenter
          data-testid='center'
          className='items-start gap-4 p-8'
        />,
        { wrapper },
      );

      const className = getByTestId('center').className;
      expect(className).toContain('gap-4');
      expect(className).toContain('p-8');
      expect(className).toContain('items-start');
      expect(className).not.toContain('items-center');
    });
  });

  describe('DonutChartDescription', () => {
    it('truncates a text label instead of clipping it as a flex item', () => {
      const { getByText } = render(
        <DonutChartDescription>
          A very long allocation name that should truncate
        </DonutChartDescription>,
        { wrapper },
      );

      const className = getByText(
        'A very long allocation name that should truncate',
      ).className;
      expect(className).toContain('truncate');
      expect(className).not.toContain('flex');
    });

    it('keeps a flex row when the label shares the line with an icon', () => {
      const { getByText } = render(
        <DonutChartDescription>
          <span>A very long allocation name that should truncate</span>
          <button aria-label='Details' />
        </DonutChartDescription>,
        { wrapper },
      );

      const description = getByText(
        'A very long allocation name that should truncate',
      ).parentElement;
      expect(description?.className).toContain('flex');
      expect(description?.className).not.toContain('truncate');
    });

    it.each(['md', 'sm'] as const)(
      'applies %s-ring horizontal padding from centerContentInset',
      (donutSize) => {
        const { getByText } = render(
          <DonutSizeProvider value={{ size: donutSize }}>
            <DonutChartDescription>Label</DonutChartDescription>
          </DonutSizeProvider>,
          { wrapper },
        );
        expect(getByText('Label').style.paddingInline).toBe(
          `${getCenterContentInset(donutSize)}px`,
        );
      },
    );
  });

  describe('DonutChartTitle', () => {
    it.each(['md', 'sm'] as const)(
      'applies %s-ring horizontal padding from centerContentInset',
      (donutSize) => {
        const { getByText } = render(
          <DonutSizeProvider value={{ size: donutSize }}>
            <DonutChartTitle>42</DonutChartTitle>
          </DonutSizeProvider>,
          { wrapper },
        );
        expect(getByText('42').style.paddingInline).toBe(
          `${getCenterContentInset(donutSize)}px`,
        );
      },
    );
  });

  describe('renderCenter', () => {
    it('does not render a center slot when render props are omitted', () => {
      const { queryByTestId } = render(<DonutChart series={sampleSeries} />, {
        wrapper,
      });
      expect(queryByTestId('donut-center')).toBeNull();
    });

    it('passes activeSegment=null and the full series when nothing is active', () => {
      const renderCenter = vi.fn(() => null);
      render(<DonutChart series={sampleSeries} renderCenter={renderCenter} />, {
        wrapper,
      });

      expect(renderCenter).toHaveBeenCalledWith({
        activeSegment: null,
        series: sampleSeries,
      });
    });

    it('enriches activeSegment with its computed percent', () => {
      const renderCenter = vi.fn(() => null);
      render(
        <DonutChart
          series={sampleSeries}
          defaultActiveId='ethereum'
          renderCenter={renderCenter}
        />,
        { wrapper },
      );

      expect(renderCenter).toHaveBeenCalledWith({
        activeSegment: { ...sampleSeries[1], percent: 30, percentLabel: '30%' },
        series: sampleSeries,
      });
    });

    it('renders the count by default and the percent/label when active', () => {
      const { getAllByTestId, getByText, queryByText } = render(
        <DonutChart
          series={sampleSeries}
          defaultActiveId={null}
          renderCenter={({ activeSegment, series }) =>
            activeSegment ? (
              <DonutChartCenter>
                <DonutChartTitle>{activeSegment.percentLabel}</DonutChartTitle>
                <DonutChartDescription>
                  {activeSegment.label}
                </DonutChartDescription>
              </DonutChartCenter>
            ) : (
              <DonutChartCenter>
                <DonutChartTitle>{series.length}</DonutChartTitle>
              </DonutChartCenter>
            )
          }
        />,
        { wrapper },
      );

      getByText('3');
      expect(queryByText('Bitcoin')).toBeNull();

      fireEvent.mouseEnter(
        getAllByTestId('donut-segment').find(
          (el) => el.getAttribute('data-segment-id') === 'bitcoin',
        )!,
      );

      getByText('50%');
      getByText('Bitcoin');
      expect(queryByText('3')).toBeNull();
    });

    it('renders an interactive icon inside the center slot', () => {
      const { getByRole } = render(
        <DonutChart
          series={sampleSeries}
          defaultActiveId='bitcoin'
          renderCenter={({ activeSegment }) => (
            <DonutChartCenter>
              <DonutChartTitle>{activeSegment?.percentLabel}</DonutChartTitle>
              <DonutChartDescription>
                {activeSegment?.label}
                <button aria-label='Bitcoin details' />
              </DonutChartDescription>
            </DonutChartCenter>
          )}
        />,
        { wrapper },
      );

      getByRole('button', { name: 'Bitcoin details' });
    });
  });

  describe('enableColorContrast', () => {
    it('renders without error when enableColorContrast is true and series have colors', () => {
      const seriesWithColors: DonutSegment[] = [
        { id: 'bitcoin', label: 'Bitcoin', value: 50, color: '#f5f5f5' },
        { id: 'ethereum', label: 'Ethereum', value: 50, color: '#000000' },
      ];
      const { getAllByTestId } = render(
        <DonutChart series={seriesWithColors} enableColorContrast />,
        { wrapper },
      );
      expect(getAllByTestId('donut-segment')).toHaveLength(2);
    });

    it('renders without error when enableColorContrast is true and series have no color', () => {
      const { getAllByTestId } = render(
        <DonutChart series={sampleSeries} enableColorContrast />,
        { wrapper },
      );
      expect(getAllByTestId('donut-segment')).toHaveLength(3);
    });

    it('renders without error when enableColorContrast is false (default)', () => {
      const seriesWithColors: DonutSegment[] = [
        { id: 'bitcoin', label: 'Bitcoin', value: 100, color: '#f5f5f5' },
      ];
      const { getAllByTestId } = render(
        <DonutChart series={seriesWithColors} />,
        { wrapper },
      );
      expect(getAllByTestId('donut-segment')).toHaveLength(1);
    });
  });

  describe('renderCenterActive', () => {
    it('calls renderCenter with activeSegment=null for the resting slot', () => {
      const renderCenter = vi.fn(() => null);
      const renderCenterActive = vi.fn(() => null);
      render(
        <DonutChart
          series={sampleSeries}
          renderCenter={renderCenter}
          renderCenterActive={renderCenterActive}
        />,
        { wrapper },
      );

      expect(renderCenter).toHaveBeenCalledWith({
        activeSegment: null,
        series: sampleSeries,
      });
    });

    it('passes the enriched active segment to renderCenterActive', () => {
      const renderCenterActive = vi.fn(() => null);
      render(
        <DonutChart
          series={sampleSeries}
          defaultActiveId='ethereum'
          renderCenter={() => null}
          renderCenterActive={renderCenterActive}
        />,
        { wrapper },
      );

      expect(renderCenterActive).toHaveBeenCalledWith({
        activeSegment: { ...sampleSeries[1], percent: 30, percentLabel: '30%' },
      });
    });

    it('keeps percent exact while percentLabel stays display-ready', () => {
      const renderCenterActive = vi.fn(() => null);
      render(
        <DonutChart
          series={[
            { id: 'sol', label: 'Solana', value: 7 },
            { id: 'rest', label: 'Rest', value: 93 },
          ]}
          defaultActiveId='sol'
          renderCenter={() => null}
          renderCenterActive={renderCenterActive}
        />,
        { wrapper },
      );

      expect(renderCenterActive).toHaveBeenCalledWith({
        activeSegment: expect.objectContaining({
          percent: (7 / 100) * 100,
          percentLabel: '7%',
        }),
      });
    });

    it('shows resting content by default and percent/label on hover', () => {
      const { getAllByTestId, getByText, queryByText } = render(
        <DonutChart
          series={sampleSeries}
          defaultActiveId={null}
          renderCenter={({ series }) => (
            <DonutChartCenter>
              <DonutChartTitle>{series.length}</DonutChartTitle>
            </DonutChartCenter>
          )}
          renderCenterActive={({ activeSegment }) => (
            <DonutChartCenter>
              <DonutChartTitle>{activeSegment.percentLabel}</DonutChartTitle>
              <DonutChartDescription>
                {activeSegment.label}
              </DonutChartDescription>
            </DonutChartCenter>
          )}
        />,
        { wrapper },
      );

      getByText('3');
      expect(queryByText('Bitcoin')).toBeNull();

      fireEvent.mouseEnter(
        getAllByTestId('donut-segment').find(
          (el) => el.getAttribute('data-segment-id') === 'bitcoin',
        )!,
      );

      getByText('50%');
      getByText('Bitcoin');
    });

    it('renders an interactive icon inside the center slot', () => {
      const { getByRole } = render(
        <DonutChart
          series={sampleSeries}
          defaultActiveId='bitcoin'
          renderCenter={() => null}
          renderCenterActive={({ activeSegment }) => (
            <DonutChartCenter>
              <DonutChartTitle>{activeSegment.percentLabel}</DonutChartTitle>
              <DonutChartDescription>
                {activeSegment.label}
                <button aria-label='Bitcoin details' />
              </DonutChartDescription>
            </DonutChartCenter>
          )}
        />,
        { wrapper },
      );

      getByRole('button', { name: 'Bitcoin details' });
    });

    it('keeps both resting and active content mounted and toggles visibility', () => {
      const { getAllByTestId, getByTestId, getByText, queryByTestId } = render(
        <DonutChart
          series={sampleSeries}
          defaultActiveId={null}
          renderCenter={({ series }) => (
            <DonutChartCenter>
              <DonutChartTitle data-testid='donut-center-resting'>
                {series.length}
              </DonutChartTitle>
            </DonutChartCenter>
          )}
          renderCenterActive={({ activeSegment }) => (
            <DonutChartCenter>
              <DonutChartTitle data-testid='donut-center-active'>
                {activeSegment.percentLabel}
              </DonutChartTitle>
              <DonutChartDescription>
                {activeSegment.label}
              </DonutChartDescription>
            </DonutChartCenter>
          )}
        />,
        { wrapper },
      );

      getByText('3');
      getByTestId('donut-center-resting');
      expect(queryByTestId('donut-center-active')).toBeNull();

      fireEvent.mouseEnter(
        getAllByTestId('donut-segment').find(
          (el) => el.getAttribute('data-segment-id') === 'bitcoin',
        )!,
      );

      getByText('50%');
      getByText('Bitcoin');
      getByTestId('donut-center-active');
    });

    it('shows resting content again after mouse leave', () => {
      const { getAllByTestId, getByTestId, getByText } = render(
        <DonutChart
          series={sampleSeries}
          defaultActiveId={null}
          renderCenter={({ series }) => (
            <DonutChartCenter>
              <DonutChartTitle>{series.length}</DonutChartTitle>
            </DonutChartCenter>
          )}
          renderCenterActive={({ activeSegment }) => (
            <DonutChartCenter>
              <DonutChartTitle>{activeSegment.percentLabel}</DonutChartTitle>
              <DonutChartDescription>
                {activeSegment.label}
              </DonutChartDescription>
            </DonutChartCenter>
          )}
        />,
        { wrapper },
      );

      fireEvent.mouseEnter(
        getAllByTestId('donut-segment').find(
          (el) => el.getAttribute('data-segment-id') === 'bitcoin',
        )!,
      );
      fireEvent.mouseLeave(getByTestId('donut-chart'));

      getByText('3');
    });
  });

  describe('reveal animation', () => {
    it('wraps the ring in the reveal container', () => {
      const { container } = render(<DonutChart series={sampleSeries} />, {
        wrapper,
      });
      expect(container.querySelector('.donut-ring-reveal')).not.toBeNull();
    });

    it('injects the conic-gradient keyframe CSS', () => {
      const { container } = render(<DonutChart series={sampleSeries} />, {
        wrapper,
      });
      expect(container.querySelector('style')?.textContent).toContain(
        'donut-reveal',
      );
    });

    it('renders the ring inside the reveal wrapper', () => {
      const { container, getByTestId } = render(
        <DonutChart series={sampleSeries} />,
        { wrapper },
      );
      const revealWrapper = container.querySelector('.donut-ring-reveal');
      expect(revealWrapper?.contains(getByTestId('donut-ring'))).toBe(true);
    });
  });
});

describe('DonutChart prop forwarding', () => {
  it('forwards ref and className, and keeps its own size over style', () => {
    const ref = createRef<HTMLDivElement>();
    const { getByTestId } = render(
      <DonutChart
        ref={ref}
        series={sampleSeries}
        className='mt-8'
        style={{ width: 10, margin: 4 }}
      />,
      { wrapper },
    );

    const root = getByTestId('donut-chart');
    expect(ref.current).toBe(root);
    expect(root.classList.contains('mt-8')).toBe(true);
    expect(root.style.margin).toBe('4px');
    expect(root.style.width).not.toBe('10px');
  });

  it('calls consumer handlers alongside its own', () => {
    const onMouseLeave = vi.fn();
    const onBlur = vi.fn();
    const { getByTestId } = render(
      <DonutChart
        series={sampleSeries}
        onMouseLeave={onMouseLeave}
        onBlur={onBlur}
      />,
      { wrapper },
    );

    const root = getByTestId('donut-chart');
    fireEvent.mouseLeave(root);
    fireEvent.blur(root);

    expect(onMouseLeave).toHaveBeenCalledTimes(1);
    expect(onBlur).toHaveBeenCalledTimes(1);
  });
});

describe('DonutChart test id', () => {
  it('keeps a consumer data-testid over its default one', () => {
    const { getByTestId, queryByTestId } = render(
      <DonutChart series={sampleSeries} data-testid='portfolio-donut' />,
      { wrapper },
    );

    expect(getByTestId('portfolio-donut')).toBeTruthy();
    expect(queryByTestId('donut-chart')).toBeNull();
  });
});
