import { describe, it, expect, jest } from '@jest/globals';
import { ledgerLiveThemes } from '@ledgerhq/lumen-design-core';
import { render, fireEvent, screen } from '@testing-library/react-native';
import type { ReactElement, ReactNode } from 'react';
import { StyleSheet } from 'react-native';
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
      // The gesture mock merges the drag and tap handlers onto the control's
      // props: `end` runs both, with `success` telling whether the tap won.
      const renderGestureSlider = () => {
        const onValueChange = jest.fn();
        renderSlider(
          <Slider defaultValue={30} onValueChange={onValueChange} />,
        );
        const control = screen.getByTestId('slider-control');
        // The rail sits 4pt inside each end, so x = 4 + value.
        fireEvent(control, 'layout', {
          nativeEvent: { layout: { width: 108 } },
        });
        return { control, onValueChange };
      };

      const valueNow = (): number =>
        screen.getByTestId('slider-control').props['aria-valuenow'];

      it('should commit the value at the end of a drag', () => {
        const { control, onValueChange } = renderGestureSlider();
        fireEvent(control, 'begin', { x: 34 });
        fireEvent(control, 'start', { x: 44 });
        fireEvent(control, 'update', { x: 64 });
        fireEvent(control, 'end', { x: 64 }, false);
        fireEvent(control, 'finalize');

        expect(valueNow()).toBe(60);
        expect(onValueChange).toHaveBeenCalledTimes(1);
        expect(onValueChange).toHaveBeenCalledWith(60);
      });

      it('should move to a tapped position', () => {
        const { control, onValueChange } = renderGestureSlider();
        fireEvent(control, 'begin', { x: 84 });
        fireEvent(control, 'end', { x: 84 }, true);
        fireEvent(control, 'finalize');

        expect(valueNow()).toBe(80);
        expect(onValueChange).toHaveBeenCalledTimes(1);
        expect(onValueChange).toHaveBeenCalledWith(80);
      });

      it('should not change the value when a touch turns into a scroll', () => {
        const { control, onValueChange } = renderGestureSlider();
        fireEvent(control, 'begin', { x: 84 });
        fireEvent(control, 'finalize');

        expect(valueNow()).toBe(30);
        expect(onValueChange).not.toHaveBeenCalled();
      });

      it('should resize the thumb while pressed', () => {
        const { control } = renderGestureSlider();
        const thumbStyle = () =>
          StyleSheet.flatten(screen.getByTestId('slider-thumb').props.style);
        expect(thumbStyle()).toMatchObject({ width: 16, height: 16 });

        fireEvent(control, 'begin', { x: 34 });
        expect(thumbStyle()).toMatchObject({ width: 10, height: 28 });
      });

      it('should not call onValueChange when a tap keeps the value', () => {
        const { control, onValueChange } = renderGestureSlider();
        fireEvent(control, 'begin', { x: 34 });
        fireEvent(control, 'end', { x: 34 }, true);
        fireEvent(control, 'finalize');

        expect(onValueChange).not.toHaveBeenCalled();
      });

      it('should hide the value label after a tap that keeps the value', () => {
        renderSlider(<Slider defaultValue={30} valueLabelDisplay='auto' />);
        const control = screen.getByTestId('slider-control');
        fireEvent(control, 'layout', {
          nativeEvent: { layout: { width: 108 } },
        });
        // The tap wins, so the drag finalizes before the tap ends.
        fireEvent(control, 'begin', { x: 34 });
        fireEvent(control, 'finalize');
        fireEvent(control, 'end', { x: 34 }, true);

        expect(screen.queryByText('30')).toBeNull();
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

    it('should snap the value when the range changes', () => {
      const { rerender } = renderSlider(<Slider defaultValue={80} />);
      rerender(<Slider defaultValue={80} max={50} />);
      expect(screen.getByTestId('slider-control').props['aria-valuenow']).toBe(
        50,
      );
    });
  });

  describe('Accessibility', () => {
    it('should give the hint to the slider control', () => {
      renderSlider(<Slider accessibilityHint='Adjusts the fee' />);
      expect(screen.getByTestId('slider-control').props.accessibilityHint).toBe(
        'Adjusts the fee',
      );
    });

    it('should forward testID to the slider control', () => {
      renderSlider(<Slider testID='volume' />);
      expect(screen.getByTestId('volume').props.role).toBe('slider');
    });

    it('should name the slider control with aria-label', () => {
      renderSlider(<Slider aria-label='Volume' />);
      expect(screen.getByTestId('slider-control').props['aria-label']).toBe(
        'Volume',
      );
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
