import { fireEvent, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import '@testing-library/jest-dom';

import type { WithRenderProp } from './types';
import { useRender } from './useRender';

type State = { disabled: boolean };

type TestButtonProps = ComponentPropsWithRef<'button'> &
  WithRenderProp<State> & { disabled?: boolean };

const TestButton = ({
  render,
  ref,
  className,
  disabled = false,
  ...props
}: TestButtonProps) =>
  useRender<State, HTMLButtonElement>({
    render,
    defaultTagName: 'button',
    ref,
    state: { disabled },
    props: { ...props, className: `p-12 text-base ${className ?? ''}`.trim() },
  });

describe('useRender', () => {
  describe('Rendering', () => {
    it('should render the default tag without render', () => {
      render(<TestButton>Label</TestButton>);
      expect(screen.getByRole('button', { name: 'Label' })).toBeInTheDocument();
    });

    it('should default to a div when no tag is given', () => {
      const Plain = () => useRender({ props: { children: 'Plain' } });
      render(<Plain />);
      expect(screen.getByText('Plain').tagName).toBe('DIV');
    });

    it('should render the given element and keep the component children', () => {
      render(<TestButton render={<a href='/swap' />}>Swap</TestButton>);
      const link = screen.getByRole('link', { name: 'Swap' });
      expect(link).toHaveAttribute('href', '/swap');
    });

    it('should keep the component children over the element children', () => {
      render(<TestButton render={<a href='/x'>Own</a>}>Label</TestButton>);
      const link = screen.getByRole('link');
      expect(link).toHaveTextContent('Label');
      expect(link).not.toHaveTextContent('Own');
    });

    it('should keep the element children when the component has none', () => {
      const Plain = () =>
        useRender({ render: <a href='/x'>Own</a>, props: {} });
      render(<Plain />);
      expect(screen.getByRole('link')).toHaveTextContent('Own');
    });

    it('should call a render function with props and state', () => {
      const spy = vi.fn();
      const renderLink = (props: object, state: State) => {
        spy(state);
        return (
          <a {...props} href='/x' data-was-disabled={String(state.disabled)} />
        );
      };
      render(
        <TestButton disabled render={renderLink}>
          Go
        </TestButton>,
      );

      expect(spy).toHaveBeenCalledWith({ disabled: true });
      expect(screen.getByRole('link', { name: 'Go' })).toHaveAttribute(
        'data-was-disabled',
        'true',
      );
    });

    it('should expose state as data attributes', () => {
      render(<TestButton disabled>Label</TestButton>);
      expect(screen.getByRole('button')).toHaveAttribute('data-disabled');
    });
  });

  describe('Styling', () => {
    it('should let the render element className override conflicting utilities', () => {
      render(
        <TestButton render={<a href='/x' className='p-8 underline' />}>
          Go
        </TestButton>,
      );
      const link = screen.getByRole('link');
      expect(link).toHaveClass('p-8', 'underline', 'text-base');
      expect(link).not.toHaveClass('p-12');
    });

    it('should not render an empty class attribute without a className', () => {
      const Plain = () =>
        useRender({ defaultTagName: 'button', props: { children: 'Go' } });
      render(<Plain />);
      expect(screen.getByRole('button')).not.toHaveAttribute('class');
    });

    it('should keep the component className when the element has none', () => {
      render(<TestButton render={<a href='/x' />}>Go</TestButton>);
      expect(screen.getByRole('link')).toHaveClass('p-12', 'text-base');
    });
  });

  describe('Interactions', () => {
    it('should run both the component and the element click handlers', () => {
      const onComponentClick = vi.fn();
      const onElementClick = vi.fn();
      render(
        <TestButton
          onClick={onComponentClick}
          render={<a href='#target' onClick={onElementClick} />}
        >
          Go
        </TestButton>,
      );

      fireEvent.click(screen.getByRole('link'));

      expect(onComponentClick).toHaveBeenCalledTimes(1);
      expect(onElementClick).toHaveBeenCalledTimes(1);
    });
  });

  describe('Refs', () => {
    it('should set both the component and the element refs', () => {
      const componentRef = createRef<HTMLButtonElement>();
      const elementRef = createRef<HTMLAnchorElement>();
      render(
        <TestButton
          ref={componentRef}
          render={<a href='/x' ref={elementRef} />}
        >
          Go
        </TestButton>,
      );

      const link = screen.getByRole('link');
      expect(componentRef.current).toBe(link);
      expect(elementRef.current).toBe(link);
    });
  });
});
