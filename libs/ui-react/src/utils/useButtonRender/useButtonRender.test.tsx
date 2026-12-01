import { fireEvent, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import '@testing-library/jest-dom';

import type { WithRenderProp } from '../useRender';
import type { ButtonKind } from './useButton';
import { useButtonRender } from './useButtonRender';

type TestButtonProps = Omit<ComponentPropsWithRef<'button'>, 'ref'> &
  WithRenderProp<{ disabled: boolean }> & {
    ref?: React.Ref<HTMLElement>;
    defaultKind?: ButtonKind;
    defaultTagName?: 'button' | 'div';
    focusableWhenDisabled?: boolean;
  };

const TestButton = ({
  render: renderProp,
  defaultKind,
  defaultTagName = 'button',
  focusableWhenDisabled,
  disabled,
  ref,
  className,
  ...props
}: TestButtonProps) =>
  useButtonRender<{ disabled: boolean }, HTMLElement>({
    render: renderProp,
    defaultTagName,
    defaultKind,
    focusableWhenDisabled,
    disabled,
    ref,
    props: { ...props, className: `p-12 ${className ?? ''}`.trim() },
  });

describe('useButtonRender', () => {
  it('should render a native button by default', () => {
    render(<TestButton>Go</TestButton>);
    expect(screen.getByRole('button', { name: 'Go' })).toHaveAttribute(
      'type',
      'button',
    );
  });

  it('should disable a native button and block clicks', () => {
    const onClick = vi.fn();
    render(
      <TestButton disabled onClick={onClick}>
        Go
      </TestButton>,
    );
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('should keep the link role and cancel the click when a rendered anchor is disabled', () => {
    const onClick = vi.fn();
    render(
      <TestButton disabled render={<a href='#t' />} onClick={onClick}>
        Go
      </TestButton>,
    );
    const link = screen.getByRole('link', { name: 'Go' });
    expect(link).toHaveAttribute('aria-disabled', 'true');
    expect(link).toHaveAttribute('tabindex', '-1');
    expect(link).not.toHaveAttribute('type');
    expect(fireEvent.click(link)).toBe(false);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('should give a rendered div the button role and keyboard activation', () => {
    const onClick = vi.fn();
    render(
      <TestButton render={<div />} onClick={onClick}>
        Go
      </TestButton>,
    );
    const el = screen.getByRole('button');
    fireEvent.keyDown(el, { key: 'Enter' });
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('should treat a div root as a custom element with defaultKind', () => {
    const onClick = vi.fn();
    render(
      <TestButton defaultTagName='div' defaultKind='custom' onClick={onClick}>
        Go
      </TestButton>,
    );
    const el = screen.getByRole('button');
    expect(el.tagName).toBe('DIV');
    expect(el).toHaveAttribute('tabindex', '0');
    fireEvent.keyDown(el, { key: 'Enter' });
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('should add disabled to the state', () => {
    render(
      <TestButton
        disabled
        render={(props, state) => (
          <a
            {...props}
            href='#t'
            data-state-disabled={String(state.disabled)}
          />
        )}
      >
        Go
      </TestButton>,
    );
    expect(screen.getByRole('link')).toHaveAttribute(
      'data-state-disabled',
      'true',
    );
  });

  it('should keep the useRender behavior: merged class, component children and refs', () => {
    const ref = createRef<HTMLElement>();
    const elementRef = createRef<HTMLAnchorElement>();
    render(
      <TestButton
        ref={ref}
        render={
          <a href='#t' className='p-8' ref={elementRef}>
            Own
          </a>
        }
      >
        Label
      </TestButton>,
    );
    const link = screen.getByRole('link');
    expect(link).toHaveTextContent('Label');
    expect(link).toHaveClass('p-8');
    expect(link).not.toHaveClass('p-12');
    expect(ref.current).toBe(link);
    expect(elementRef.current).toBe(link);
  });
});
