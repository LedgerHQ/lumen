import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef, useState } from 'react';
import { describe, it, expect, vi } from 'vitest';
import '@testing-library/jest-dom';
import { Slider } from './Slider';

// The value label is a Radix Tooltip, which measures its trigger.
vi.stubGlobal(
  'ResizeObserver',
  class {
    observe(): void {}
    unobserve(): void {}
    disconnect(): void {}
  },
);

// jsdom has no PointerEvent, so fireEvent would drop clientX and pointerId.
vi.stubGlobal(
  'PointerEvent',
  class extends MouseEvent {
    pointerId: number;
    constructor(type: string, init: PointerEventInit = {}) {
      super(type, init);
      this.pointerId = init.pointerId ?? 0;
    }
  },
);

const marks = [
  { value: 0.1, label: '0.1%' },
  { value: 0.5, label: '0.5%' },
  { value: 1, label: '1%' },
  { value: 3, label: '3%' },
];

describe('Slider', () => {
  describe('Rendering', () => {
    it('should render a slider with min, max and default value', () => {
      render(<Slider aria-label='Volume' />);
      const slider = screen.getByRole('slider', { name: 'Volume' });
      expect(slider).toHaveAttribute('min', '0');
      expect(slider).toHaveAttribute('max', '100');
      expect(slider).toHaveValue('0');
    });

    it('should render the default value', () => {
      render(<Slider aria-label='Volume' defaultValue={40} />);
      expect(screen.getByRole('slider')).toHaveValue('40');
    });

    it('should be labelled by aria-labelledby', () => {
      render(
        <>
          <span id='title'>Slippage</span>
          <Slider aria-labelledby='title' />
        </>,
      );
      expect(
        screen.getByRole('slider', { name: 'Slippage' }),
      ).toBeInTheDocument();
    });

    it('should forward the ref and native props to the input', () => {
      const ref = createRef<HTMLInputElement>();
      render(
        <>
          <label htmlFor='volume'>Volume</label>
          <Slider ref={ref} id='volume' aria-invalid />
        </>,
      );
      const slider = screen.getByRole('slider', { name: 'Volume' });
      expect(ref.current).toBe(slider);
      expect(slider).toHaveAttribute('aria-invalid', 'true');
    });

    it('should render mark labels', () => {
      render(<Slider aria-label='Slippage' min={0.1} max={3} marks={marks} />);
      marks.forEach((mark) => {
        expect(screen.getByText(mark.label)).toBeInTheDocument();
      });
      expect(screen.getAllByTestId('slider-mark')).toHaveLength(4);
    });

    it('should render a mark on every step when marks is true', () => {
      render(<Slider aria-label='Level' max={4} marks />);
      expect(screen.getAllByTestId('slider-mark')).toHaveLength(5);
    });

    it('should use valueLabelFormat for aria-valuetext and the value label', () => {
      render(
        <Slider
          aria-label='Fee'
          defaultValue={20}
          valueLabelDisplay='auto'
          valueLabelFormat={(value) => `${value}%`}
        />,
      );
      expect(screen.getByRole('slider')).toHaveAttribute(
        'aria-valuetext',
        '20%',
      );
      expect(screen.queryByText('20%')).not.toBeInTheDocument();
      fireEvent.pointerEnter(screen.getByRole('slider').parentElement!);
      expect(screen.getAllByText('20%').length).toBeGreaterThan(0);
    });

    it('should show the value label on keyboard focus', async () => {
      render(
        <Slider aria-label='Fee' defaultValue={20} valueLabelDisplay='auto' />,
      );
      await userEvent.tab();
      expect(screen.getAllByText('20').length).toBeGreaterThan(0);

      await userEvent.tab();
      expect(screen.queryByText('20')).not.toBeInTheDocument();
    });

    it('should not render the value label when valueLabelDisplay is off', () => {
      render(
        <Slider
          aria-label='Fee'
          defaultValue={20}
          valueLabelFormat={(value) => `${value}%`}
        />,
      );
      expect(screen.queryByText('20%')).not.toBeInTheDocument();
    });
  });

  describe('Interactions', () => {
    it('should call onLiveChange and onValueChange on key press', async () => {
      const onLiveChange = vi.fn();
      const onValueChange = vi.fn();
      render(
        <Slider
          aria-label='Volume'
          defaultValue={10}
          step={5}
          onLiveChange={onLiveChange}
          onValueChange={onValueChange}
        />,
      );
      screen.getByRole('slider').focus();
      await userEvent.keyboard('{ArrowRight}');

      expect(onLiveChange).toHaveBeenCalledWith(15);
      expect(onValueChange).toHaveBeenCalledWith(15);
      expect(screen.getByRole('slider')).toHaveValue('15');
    });

    it('should move by 10 with Shift + arrow and Page keys', async () => {
      const onValueChange = vi.fn();
      render(
        <Slider
          aria-label='Fee'
          defaultValue={20}
          onValueChange={onValueChange}
        />,
      );
      screen.getByRole('slider').focus();

      await userEvent.keyboard('{Shift>}{ArrowRight}{/Shift}');
      expect(onValueChange).toHaveBeenLastCalledWith(30);

      await userEvent.keyboard('{PageDown}');
      expect(onValueChange).toHaveBeenLastCalledWith(20);
    });

    it('should not call onValueChange for a key that keeps the value', async () => {
      const onValueChange = vi.fn();
      render(
        <Slider
          aria-label='Volume'
          defaultValue={100}
          onValueChange={onValueChange}
        />,
      );
      screen.getByRole('slider').focus();
      await userEvent.keyboard('{End}{ArrowRight}');

      expect(onValueChange).not.toHaveBeenCalled();
    });

    it('should stay on the controlled value until the parent updates it', async () => {
      const onLiveChange = vi.fn();
      const { rerender } = render(
        <Slider aria-label='Volume' value={10} onLiveChange={onLiveChange} />,
      );
      screen.getByRole('slider').focus();
      await userEvent.keyboard('{ArrowRight}');

      expect(onLiveChange).toHaveBeenCalledWith(11);
      expect(screen.getByRole('slider')).toHaveValue('10');

      rerender(
        <Slider aria-label='Volume' value={11} onLiveChange={onLiveChange} />,
      );
      expect(screen.getByRole('slider')).toHaveValue('11');
    });

    it('should not run ahead of a controlled parent that caps the value', async () => {
      const Capped = () => {
        const [value, setValue] = useState(50);
        return (
          <Slider
            aria-label='Volume'
            value={value}
            onLiveChange={(next) => setValue(Math.min(next, 50))}
          />
        );
      };
      render(<Capped />);
      const slider = screen.getByRole('slider');
      slider.focus();
      await userEvent.keyboard('{ArrowRight}{ArrowRight}{ArrowRight}');
      expect(slider).toHaveValue('50');

      await userEvent.keyboard('{ArrowLeft}');
      expect(slider).toHaveValue('49');
    });

    it('should move between marks with the keyboard when step is null', async () => {
      const onLiveChange = vi.fn();
      const onValueChange = vi.fn();
      render(
        <Slider
          aria-label='Slippage'
          min={0.1}
          max={3}
          step={null}
          marks={marks}
          onLiveChange={onLiveChange}
          onValueChange={onValueChange}
        />,
      );
      const slider = screen.getByRole('slider');
      slider.focus();

      await userEvent.keyboard('{ArrowRight}');
      expect(onLiveChange).toHaveBeenLastCalledWith(0.5);
      expect(onValueChange).toHaveBeenLastCalledWith(0.5);

      await userEvent.keyboard('{End}');
      expect(onValueChange).toHaveBeenLastCalledWith(3);

      await userEvent.keyboard('{ArrowLeft}');
      expect(onValueChange).toHaveBeenLastCalledWith(1);

      await userEvent.keyboard('{Home}');
      expect(onValueChange).toHaveBeenLastCalledWith(0.1);
    });

    describe('Pointer', () => {
      const renderPointerSlider = (
        props: Partial<Parameters<typeof Slider>[0]> = {},
      ): {
        control: HTMLElement;
        onValueChange: ReturnType<typeof vi.fn>;
        rerender: (next: Partial<Parameters<typeof Slider>[0]>) => void;
      } => {
        const onValueChange = vi.fn();
        const ui = (next: Partial<Parameters<typeof Slider>[0]>) => (
          <Slider aria-label='Volume' onValueChange={onValueChange} {...next} />
        );
        const { rerender } = render(ui(props));
        const control = screen
          .getByRole('slider')
          .closest('.group\\/control') as HTMLElement;
        // jsdom has no layout: a 100px rail 4px inside the control, so clientX is the value.
        control.getBoundingClientRect = () =>
          ({ left: -4, width: 108 }) as DOMRect;
        return {
          control,
          onValueChange,
          rerender: (next) => rerender(ui({ ...props, ...next })),
        };
      };

      it('should commit the value on pointer up', () => {
        const { control, onValueChange } = renderPointerSlider();
        fireEvent.pointerDown(control, { pointerId: 1, clientX: 20 });
        fireEvent.pointerMove(control, { pointerId: 1, clientX: 40 });
        fireEvent.pointerUp(control, { pointerId: 1, clientX: 40 });

        expect(screen.getByRole('slider')).toHaveValue('40');
        expect(onValueChange).toHaveBeenCalledOnce();
        expect(onValueChange).toHaveBeenCalledWith(40);
      });

      it('should stop dragging when the pointer capture is lost', () => {
        const { control, onValueChange } = renderPointerSlider();
        fireEvent.pointerDown(control, { pointerId: 1, clientX: 20 });
        fireEvent.lostPointerCapture(control, { pointerId: 1 });
        fireEvent.pointerMove(control, { pointerId: 1, clientX: 80 });

        expect(screen.getByRole('slider')).toHaveValue('20');
        expect(onValueChange).toHaveBeenCalledWith(20);
      });

      it('should not call onValueChange when a tap keeps the value', () => {
        const { control, onValueChange } = renderPointerSlider({
          defaultValue: 30,
        });
        fireEvent.pointerDown(control, { pointerId: 1, clientX: 30 });
        fireEvent.pointerUp(control, { pointerId: 1, clientX: 30 });

        expect(onValueChange).not.toHaveBeenCalled();
      });

      it('should focus the input on release', () => {
        const { control } = renderPointerSlider();
        fireEvent.pointerDown(control, { pointerId: 1, clientX: 30 });
        fireEvent.pointerUp(control, { pointerId: 1, clientX: 30 });
        expect(screen.getByRole('slider')).toHaveFocus();
      });

      it('should hide the value label on hover out after a click', () => {
        const { control } = renderPointerSlider({
          defaultValue: 30,
          valueLabelDisplay: 'auto',
        });
        fireEvent.pointerEnter(control);
        fireEvent.pointerDown(control, { pointerId: 1, clientX: 30 });
        fireEvent.pointerUp(control, { pointerId: 1, clientX: 30 });
        fireEvent.pointerLeave(control);

        expect(screen.getByRole('slider')).toHaveFocus();
        expect(screen.queryByText('30')).not.toBeInTheDocument();
      });

      it('should keep the value label open while hovering it', () => {
        const { control } = renderPointerSlider({
          defaultValue: 30,
          valueLabelDisplay: 'auto',
        });
        fireEvent.pointerEnter(control);
        const label = screen.getAllByText('30')[0];
        fireEvent.pointerOut(control, { relatedTarget: label });
        fireEvent.pointerOver(label, { relatedTarget: control });

        expect(screen.getAllByText('30').length).toBeGreaterThan(0);
      });

      it('should show the value label when the keyboard is used after a click', async () => {
        const { control } = renderPointerSlider({
          defaultValue: 30,
          valueLabelDisplay: 'auto',
        });
        fireEvent.pointerDown(control, { pointerId: 1, clientX: 30 });
        fireEvent.pointerUp(control, { pointerId: 1, clientX: 30 });
        await userEvent.keyboard('{ArrowRight}');

        expect(screen.getAllByText('31').length).toBeGreaterThan(0);
      });

      it('should stop dragging when disabled mid-drag', () => {
        const { control, rerender } = renderPointerSlider();
        fireEvent.pointerDown(control, { pointerId: 1, clientX: 20 });
        rerender({ disabled: true });
        fireEvent.pointerMove(control, { pointerId: 1, clientX: 40 });
        rerender({ disabled: false });
        fireEvent.pointerMove(control, { pointerId: 1, clientX: 60 });

        expect(screen.getByRole('slider')).toHaveValue('20');
      });

      it('should ignore a second pointer during a drag', () => {
        const { control } = renderPointerSlider();
        fireEvent.pointerDown(control, { pointerId: 1, clientX: 20 });
        fireEvent.pointerDown(control, { pointerId: 2, clientX: 80 });
        fireEvent.pointerMove(control, { pointerId: 2, clientX: 90 });

        expect(screen.getByRole('slider')).toHaveValue('20');
      });
    });

    it('should start on the first mark when step is null', () => {
      render(
        <Slider
          aria-label='Slippage'
          min={0}
          max={3}
          step={null}
          marks={marks}
        />,
      );
      expect(screen.getByRole('slider')).toHaveValue('0.1');
    });

    it('should move to the next mark when assistive technology nudges the value', () => {
      const onValueChange = vi.fn();
      render(
        <Slider
          aria-label='Slippage'
          min={0.1}
          max={3}
          step={null}
          marks={marks}
          onValueChange={onValueChange}
        />,
      );
      const slider = screen.getByRole('slider');
      fireEvent.change(slider, { target: { value: '0.13' } });
      expect(onValueChange).toHaveBeenLastCalledWith(0.5);

      fireEvent.change(slider, { target: { value: '0.47' } });
      expect(onValueChange).toHaveBeenLastCalledWith(0.1);
    });

    it('should snap the value when the range changes', () => {
      const { rerender } = render(
        <Slider aria-label='Volume' defaultValue={80} />,
      );
      rerender(<Slider aria-label='Volume' defaultValue={80} max={50} />);
      expect(screen.getByRole('slider')).toHaveValue('50');
    });
  });

  describe('Accessibility', () => {
    it('should describe the input with aria-describedby', () => {
      render(
        <>
          <Slider aria-label='Volume' aria-describedby='help' />
          <p id='help'>Applies to all devices</p>
        </>,
      );
      expect(screen.getByRole('slider')).toHaveAccessibleDescription(
        'Applies to all devices',
      );
    });
  });

  describe('States', () => {
    it('should be disabled and ignore the keyboard', async () => {
      const onLiveChange = vi.fn();
      render(
        <Slider aria-label='Volume' disabled onLiveChange={onLiveChange} />,
      );
      const slider = screen.getByRole('slider');
      expect(slider).toBeDisabled();

      slider.focus();
      await userEvent.keyboard('{ArrowRight}');
      expect(onLiveChange).not.toHaveBeenCalled();
    });

    it('should submit its value under name', () => {
      render(
        <form data-testid='form'>
          <Slider aria-label='Volume' name='volume' defaultValue={30} />
        </form>,
      );
      const data = new FormData(screen.getByTestId('form') as HTMLFormElement);
      expect(data.get('volume')).toBe('30');
    });

    it('should ignore the pointer inside a disabled fieldset', () => {
      const onLiveChange = vi.fn();
      render(
        <fieldset disabled>
          <Slider aria-label='Volume' onLiveChange={onLiveChange} />
        </fieldset>,
      );
      const control = screen
        .getByRole('slider')
        .closest('.group\\/control') as HTMLElement;
      control.getBoundingClientRect = () =>
        ({ left: -4, width: 108 }) as DOMRect;
      fireEvent.pointerDown(control, { pointerId: 1, clientX: 60 });

      expect(onLiveChange).not.toHaveBeenCalled();
    });

    it('should not show the value label on hover inside a disabled fieldset', () => {
      render(
        <fieldset disabled>
          <Slider
            aria-label='Volume'
            defaultValue={20}
            valueLabelDisplay='auto'
            valueLabelFormat={(value) => `${value}%`}
          />
        </fieldset>,
      );
      const control = screen
        .getByRole('slider')
        .closest('.group\\/control') as HTMLElement;
      fireEvent.pointerEnter(control);

      expect(screen.queryByText('20%')).not.toBeInTheDocument();
    });
  });
});
