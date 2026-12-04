import { fireEvent, render, screen } from '@testing-library/react';
import type { ComponentPropsWithRef } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import '@testing-library/jest-dom';

import type { WithRenderProp } from '../useRender';
import type { ButtonKind } from './useButton';
import { useButtonRender } from './useButtonRender';

type TestButtonProps = ComponentPropsWithRef<'button'> &
  WithRenderProp & {
    kind?: ButtonKind;
    defaultTagName?: 'button' | 'a' | 'div';
    focusableWhenDisabled?: boolean;
  };

const TestButton = ({
  render: renderProp,
  kind,
  defaultTagName,
  focusableWhenDisabled,
  disabled,
  ref,
  ...props
}: TestButtonProps) =>
  useButtonRender({
    render: renderProp,
    kind,
    defaultTagName,
    focusableWhenDisabled,
    disabled,
    ref,
    props,
  });

// Stands in for a router link: a component that renders an anchor.
const FakeRouterLink = (props: ComponentPropsWithRef<'a'>) => (
  <a href='#route' {...props} />
);

describe('useButton', () => {
  describe('Native button', () => {
    it('should render a button of type button', () => {
      render(<TestButton>Go</TestButton>);
      expect(screen.getByRole('button', { name: 'Go' })).toHaveAttribute(
        'type',
        'button',
      );
    });

    it('should keep a given type', () => {
      render(<TestButton type='submit'>Go</TestButton>);
      expect(screen.getByRole('button')).toHaveAttribute('type', 'submit');
    });

    it('should call onClick when enabled', () => {
      const onClick = vi.fn();
      render(<TestButton onClick={onClick}>Go</TestButton>);
      fireEvent.click(screen.getByRole('button'));
      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('should set the disabled attribute and block clicks when disabled', () => {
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

    it('should stay focusable with aria-disabled when focusableWhenDisabled', () => {
      const onClick = vi.fn();
      render(
        <TestButton disabled focusableWhenDisabled onClick={onClick}>
          Go
        </TestButton>,
      );
      const button = screen.getByRole('button');
      expect(button).not.toBeDisabled();
      expect(button).toHaveAttribute('aria-disabled', 'true');
      button.focus();
      expect(button).toHaveFocus();
      fireEvent.click(button);
      expect(onClick).not.toHaveBeenCalled();
    });

    it('should treat a render element that is a button as native', () => {
      render(<TestButton render={<button />}>Go</TestButton>);
      expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
    });
  });

  describe('Link', () => {
    it('should keep the link role and the href, without a type', () => {
      render(<TestButton render={<a href='#target' />}>Go</TestButton>);
      const link = screen.getByRole('link', { name: 'Go' });
      expect(link).toHaveAttribute('href', '#target');
      expect(link).not.toHaveAttribute('type');
      expect(link).not.toHaveAttribute('role');
      expect(link).not.toHaveAttribute('aria-disabled');
    });

    it('should call onClick when enabled', () => {
      const onClick = vi.fn();
      render(
        <TestButton render={<a href='#target' />} onClick={onClick}>
          Go
        </TestButton>,
      );
      fireEvent.click(screen.getByRole('link'));
      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('should block the click, leave the tab order and expose aria-disabled when disabled', () => {
      const onClick = vi.fn();
      render(
        <TestButton disabled render={<a href='#target' />} onClick={onClick}>
          Go
        </TestButton>,
      );
      const link = screen.getByRole('link', { name: 'Go' });
      expect(link).toHaveAttribute('aria-disabled', 'true');
      expect(link).toHaveAttribute('tabindex', '-1');
      expect(link).not.toHaveAttribute('disabled');

      const notPrevented = fireEvent.click(link);
      expect(onClick).not.toHaveBeenCalled();
      // The default action, following the href, is canceled.
      expect(notPrevented).toBe(false);
    });

    it('should cancel a middle click when disabled', () => {
      render(
        <TestButton disabled render={<a href='#target' />}>
          Go
        </TestButton>,
      );
      expect(
        fireEvent(
          screen.getByRole('link'),
          new MouseEvent('auxclick', {
            bubbles: true,
            cancelable: true,
            button: 1,
          }),
        ),
      ).toBe(false);
    });

    it('should treat a component render element as a link', () => {
      const onClick = vi.fn();
      render(
        <TestButton disabled render={<FakeRouterLink />} onClick={onClick}>
          Go
        </TestButton>,
      );
      const link = screen.getByRole('link');
      expect(link).toHaveAttribute('aria-disabled', 'true');
      expect(fireEvent.click(link)).toBe(false);
      expect(onClick).not.toHaveBeenCalled();
    });

    it('should treat a render function as a link', () => {
      render(
        <TestButton disabled render={(props) => <a {...props} href='#fn' />}>
          Go
        </TestButton>,
      );
      expect(screen.getByRole('link')).toHaveAttribute('aria-disabled', 'true');
    });
  });

  describe('Custom element', () => {
    it('should get role and tabIndex', () => {
      render(<TestButton render={<div />}>Go</TestButton>);
      const el = screen.getByRole('button', { name: 'Go' });
      expect(el.tagName).toBe('DIV');
      expect(el).toHaveAttribute('tabindex', '0');
    });

    it('should activate on Enter and Space', () => {
      const onClick = vi.fn();
      render(
        <TestButton render={<div />} onClick={onClick}>
          Go
        </TestButton>,
      );
      const el = screen.getByRole('button');

      fireEvent.keyDown(el, { key: 'Enter' });
      expect(onClick).toHaveBeenCalledTimes(1);

      fireEvent.keyDown(el, { key: ' ' });
      expect(onClick).toHaveBeenCalledTimes(1);
      fireEvent.keyUp(el, { key: ' ' });
      expect(onClick).toHaveBeenCalledTimes(2);
    });

    it('should not activate and leave the tab order when disabled', () => {
      const onClick = vi.fn();
      render(
        <TestButton disabled render={<div />} onClick={onClick}>
          Go
        </TestButton>,
      );
      const el = screen.getByRole('button');
      fireEvent.keyDown(el, { key: 'Enter' });
      fireEvent.keyUp(el, { key: ' ' });
      fireEvent.click(el);
      expect(onClick).not.toHaveBeenCalled();
      expect(el).toHaveAttribute('aria-disabled', 'true');
      expect(el).toHaveAttribute('tabindex', '-1');
    });
  });

  describe('Kind of root', () => {
    // Server HTML stays as rendered until hydration, before the mounted root
    // is read, so it must already be safe for a button and for a link.
    it('should server-render a custom button component with type="button" and disabled', () => {
      const MyButton = (props: ComponentPropsWithRef<'button'>) => (
        <button {...props} />
      );
      const html = renderToString(
        <TestButton disabled render={<MyButton />}>
          Go
        </TestButton>,
      );
      expect(html).toContain('type="button"');
      expect(html).toMatch(/ disabled=""/);
      expect(html).toContain('aria-disabled="true"');
    });

    it('should server-render a disabled router link out of the tab order', () => {
      const html = renderToString(
        <TestButton disabled render={<FakeRouterLink />}>
          Go
        </TestButton>,
      );
      expect(html).toContain('aria-disabled="true"');
      expect(html).toContain('tabindex="-1"');
      expect(html).not.toContain('role=');
    });

    it('should give a custom button component type="button", so it does not submit a form', () => {
      const onSubmit = vi.fn((event: { preventDefault: () => void }) =>
        event.preventDefault(),
      );
      const MyButton = (props: ComponentPropsWithRef<'button'>) => (
        <button {...props} />
      );
      render(
        <form onSubmit={onSubmit}>
          <TestButton render={<MyButton />}>Go</TestButton>
        </form>,
      );
      const button = screen.getByRole('button', { name: 'Go' });
      expect(button).toHaveAttribute('type', 'button');
      fireEvent.click(button);
      expect(onSubmit).not.toHaveBeenCalled();
    });

    it('should disable a custom button component with the disabled attribute', () => {
      const MyButton = (props: ComponentPropsWithRef<'button'>) => (
        <button {...props} />
      );
      render(
        <TestButton disabled render={<MyButton />}>
          Go
        </TestButton>,
      );
      expect(screen.getByRole('button')).toBeDisabled();
    });

    it('should give a render function that mounts a div the button role', () => {
      render(
        <TestButton render={(props) => <div {...props} />}>Go</TestButton>,
      );
      const el = screen.getByRole('button', { name: 'Go' });
      expect(el.tagName).toBe('DIV');
      expect(el).toHaveAttribute('tabindex', '0');
    });

    it('should treat a div default root as a custom element', () => {
      render(
        <TestButton defaultTagName='div' disabled>
          Go
        </TestButton>,
      );
      const el = screen.getByRole('button', { name: 'Go' });
      expect(el.tagName).toBe('DIV');
      expect(el).toHaveAttribute('aria-disabled', 'true');
      expect(el).not.toHaveAttribute('type');
      expect(el).not.toHaveAttribute('disabled');
    });

    it('should treat an anchor default root as a link', () => {
      render(
        <TestButton defaultTagName='a' disabled>
          Go
        </TestButton>,
      );
      const el = screen.getByText('Go');
      expect(el.tagName).toBe('A');
      expect(el).not.toHaveAttribute('role');
      expect(el).toHaveAttribute('aria-disabled', 'true');
    });

    it('should let kind force the kind of root', () => {
      render(
        <TestButton kind='custom' render={<a href='#t' />}>
          Go
        </TestButton>,
      );
      expect(screen.getByRole('button')).toHaveAttribute('href', '#t');
    });
  });

  describe('With useRender', () => {
    it('should run both the component and the element click handlers', () => {
      const onComponentClick = vi.fn();
      const onElementClick = vi.fn();
      render(
        <TestButton
          render={<a href='#t' onClick={onElementClick} />}
          onClick={onComponentClick}
        >
          Go
        </TestButton>,
      );
      fireEvent.click(screen.getByRole('link'));
      expect(onComponentClick).toHaveBeenCalledTimes(1);
      expect(onElementClick).toHaveBeenCalledTimes(1);
    });

    it('should cancel the click before a router link handler sees it when disabled', () => {
      const routerOnClick = vi.fn((event: { defaultPrevented: boolean }) => {
        // What a router link does: navigate unless the click was canceled.
        return !event.defaultPrevented;
      });
      const Router = (props: ComponentPropsWithRef<'a'>) => (
        <a
          {...props}
          href='#route'
          onClick={(event) => {
            props.onClick?.(event);
            routerOnClick(event);
          }}
        />
      );
      render(
        <TestButton disabled render={<Router />}>
          Go
        </TestButton>,
      );
      fireEvent.click(screen.getByRole('link'));
      expect(routerOnClick).toHaveReturnedWith(false);
    });
  });
});
