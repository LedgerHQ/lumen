import { describe, it, expect, jest } from '@jest/globals';
import { ledgerLiveThemes } from '@ledgerhq/lumen-design-core';
import { render, fireEvent, screen } from '@testing-library/react-native';
import type { ReactElement, ReactNode } from 'react';
import { ThemeProvider } from '../ThemeProvider/ThemeProvider';
import { Slider } from './Slider';

const TestWrapper = ({ children }: { children: ReactNode }) => (
  <ThemeProvider themes={ledgerLiveThemes} colorScheme='dark' locale='en'>
    {children}
  </ThemeProvider>
);

const renderSlider = (ui: ReactElement) => render(ui, { wrapper: TestWrapper });

const act = (actionName: 'increment' | 'decrement') =>
  fireEvent(screen.getByTestId('slider-control'), 'accessibilityAction', {
    nativeEvent: { actionName },
  });

const marks = [
  { value: 0.1, label: '0.1%' },
  { value: 0.5, label: '0.5%' },
  { value: 1, label: '1%' },
  { value: 3, label: '3%' },
];

describe('Slider', () => {
  describe('Rendering', () => {
    it('should expose the value range to accessibility', () => {
      renderSlider(<Slider accessibilityLabel='Volume' defaultValue={40} />);
      const slider = screen.getByTestId('slider-control');
      expect(slider.props).toMatchObject({
        'aria-valuemin': 0,
        'aria-valuemax': 100,
        'aria-valuenow': 40,
        'aria-valuetext': '40',
      });
      expect(slider.props.accessibilityLabel).toBe('Volume');
    });

    it('should use valueLabelFormat for the accessibility value text', () => {
      renderSlider(
        <Slider defaultValue={20} valueLabelFormat={(value) => `${value}%`} />,
      );
      expect(screen.getByTestId('slider-control').props['aria-valuetext']).toBe(
        '20%',
      );
    });

    it('should render mark labels and dots', () => {
      renderSlider(<Slider min={0.1} max={3} marks={marks} />);
      marks.forEach((mark) => {
        expect(
          screen.getByText(mark.label, { includeHiddenElements: true }),
        ).toBeTruthy();
      });
      expect(screen.getAllByTestId('slider-mark')).toHaveLength(4);
    });

    it('should render a mark on every step when marks is true', () => {
      renderSlider(<Slider max={4} marks />);
      expect(screen.getAllByTestId('slider-mark')).toHaveLength(5);
    });

    it('should start on the first mark when step is null', () => {
      renderSlider(<Slider min={0} max={3} step={null} marks={marks} />);
      expect(screen.getByTestId('slider-control').props['aria-valuenow']).toBe(
        0.1,
      );
    });
  });

  describe('Interactions', () => {
    it('should call onLiveChange and onValueChange on increment', () => {
      const onLiveChange = jest.fn();
      const onValueChange = jest.fn();
      renderSlider(
        <Slider
          defaultValue={10}
          step={5}
          onLiveChange={onLiveChange}
          onValueChange={onValueChange}
        />,
      );
      act('increment');

      expect(onLiveChange).toHaveBeenCalledWith(15);
      expect(onValueChange).toHaveBeenCalledWith(15);
    });

    it('should not go past max', () => {
      const onLiveChange = jest.fn();
      const onValueChange = jest.fn();
      renderSlider(
        <Slider
          defaultValue={100}
          onLiveChange={onLiveChange}
          onValueChange={onValueChange}
        />,
      );
      act('increment');
      expect(onLiveChange).not.toHaveBeenCalled();
      expect(onValueChange).not.toHaveBeenCalled();
    });

    describe('Gesture', () => {
      // The gesture mock passes the pan handlers to the control as props.
      const renderGestureSlider = () => {
        const onValueChange = jest.fn();
        renderSlider(
          <Slider defaultValue={30} onValueChange={onValueChange} />,
        );
        const control = screen.getByTestId('slider-control');
        fireEvent(control, 'layout', {
          nativeEvent: { layout: { width: 100 } },
        });
        return { control, onValueChange };
      };

      it('should commit the value on release', () => {
        const { control, onValueChange } = renderGestureSlider();
        fireEvent(control, 'begin', { x: 30 });
        fireEvent(control, 'update', { x: 60, translationX: 30 });
        fireEvent(control, 'finalize');

        expect(onValueChange).toHaveBeenCalledTimes(1);
        expect(onValueChange).toHaveBeenCalledWith(60);
      });

      it('should not call onValueChange when a tap keeps the value', () => {
        const { control, onValueChange } = renderGestureSlider();
        fireEvent(control, 'begin', { x: 30 });
        fireEvent(control, 'finalize');

        expect(onValueChange).not.toHaveBeenCalled();
      });
    });

    it('should keep the controlled value until the parent updates it', () => {
      const onLiveChange = jest.fn();
      renderSlider(<Slider value={10} onLiveChange={onLiveChange} />);
      act('decrement');

      expect(onLiveChange).toHaveBeenCalledWith(9);
      expect(screen.getByTestId('slider-control').props['aria-valuenow']).toBe(
        10,
      );
    });

    it('should move between marks when step is null', () => {
      const onValueChange = jest.fn();
      renderSlider(
        <Slider
          min={0.1}
          max={3}
          step={null}
          marks={marks}
          onValueChange={onValueChange}
        />,
      );
      act('increment');
      expect(onValueChange).toHaveBeenLastCalledWith(0.5);
      act('increment');
      expect(onValueChange).toHaveBeenLastCalledWith(1);
      act('decrement');
      expect(onValueChange).toHaveBeenLastCalledWith(0.5);
    });
  });

  describe('States', () => {
    it('should ignore accessibility actions when disabled', () => {
      const onLiveChange = jest.fn();
      renderSlider(<Slider disabled onLiveChange={onLiveChange} />);
      act('increment');

      expect(onLiveChange).not.toHaveBeenCalled();
      expect(
        screen.getByTestId('slider-control').props.accessibilityState,
      ).toEqual({ disabled: true });
    });
  });
});
