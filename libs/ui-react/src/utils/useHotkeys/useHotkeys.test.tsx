import { fireEvent, render, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useHotkeys } from './useHotkeys';

const pressSearch = (target: Element | Document = document): boolean =>
  fireEvent.keyDown(target, { key: 'k', code: 'KeyK', ctrlKey: true });

describe('useHotkeys', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('should run the handler and cancel the browser shortcut', () => {
    const handler = vi.fn();
    renderHook(() => useHotkeys([[['mod', 'k'], handler]]));
    expect(pressSearch()).toBe(false);
    expect(handler).toHaveBeenCalledOnce();
  });

  it('should read mod as Command on Mac', () => {
    vi.stubGlobal('navigator', { platform: 'MacIntel' });
    const handler = vi.fn();
    renderHook(() => useHotkeys([[['mod', 'k'], handler]]));
    fireEvent.keyDown(document, { key: 'k', code: 'KeyK', metaKey: true });
    expect(handler).toHaveBeenCalledOnce();
  });

  it.each([{ isComposing: true }, { keyCode: 229 }])(
    'should skip an event while composing with %o',
    (init) => {
      const handler = vi.fn();
      renderHook(() => useHotkeys([['escape', handler]]));
      fireEvent.keyDown(document, { key: 'Escape', ...init });
      expect(handler).not.toHaveBeenCalled();
    },
  );

  it('should cancel a held key without running the handler again', () => {
    const handler = vi.fn();
    renderHook(() => useHotkeys([['escape', handler]]));
    const repeat = { key: 'Escape', repeat: true };
    expect(fireEvent.keyDown(document, repeat)).toBe(false);
    expect(handler).not.toHaveBeenCalled();
  });

  it('should run the handler on repeats with allowRepeat', () => {
    const handler = vi.fn();
    renderHook(() => useHotkeys([['escape', handler, { allowRepeat: true }]]));
    fireEvent.keyDown(document, { key: 'Escape', repeat: true });
    expect(handler).toHaveBeenCalledOnce();
  });

  it('should ignore a text field inside a shadow root', () => {
    const handler = vi.fn();
    const host = document.body.appendChild(document.createElement('div'));
    const input = host
      .attachShadow({ mode: 'open' })
      .appendChild(document.createElement('input'));
    renderHook(() => useHotkeys([['escape', handler]]));
    fireEvent.keyDown(input, { key: 'Escape', composed: true });
    host.remove();
    expect(handler).not.toHaveBeenCalled();
  });

  it.each(['Enter', ' '])('should leave %j to a focused button', (key) => {
    const handler = vi.fn();
    const { getByRole } = render(<button type='button'>Save</button>);
    renderHook(() =>
      useHotkeys([
        ['enter', handler],
        ['space', handler],
      ]),
    );
    expect(fireEvent.keyDown(getByRole('button'), { key })).toBe(true);
    expect(handler).not.toHaveBeenCalled();
  });

  it.each(['button', 'submit', 'checkbox', 'radio'])(
    'should leave space to a %s input, even with enableInInputs',
    (type) => {
      const handler = vi.fn();
      const { container } = render(<input type={type} />);
      renderHook(() =>
        useHotkeys([['space', handler, { enableInInputs: true }]]),
      );
      const input = container.querySelector('input') as HTMLInputElement;
      expect(fireEvent.keyDown(input, { key: ' ' })).toBe(true);
      expect(handler).not.toHaveBeenCalled();
    },
  );

  it('should keep a modified enter on a focused button', () => {
    const handler = vi.fn();
    const { getByRole } = render(<button type='button'>Save</button>);
    renderHook(() => useHotkeys([[['mod', 'enter'], handler]]));
    fireEvent.keyDown(getByRole('button'), { key: 'Enter', ctrlKey: true });
    expect(handler).toHaveBeenCalledOnce();
  });

  it('should skip an event already handled', () => {
    const handler = vi.fn();
    const { getByRole } = render(
      <button onKeyDown={(event) => event.preventDefault()}>Close</button>,
    );
    renderHook(() => useHotkeys([['escape', handler]]));
    fireEvent.keyDown(getByRole('button'), { key: 'Escape' });
    expect(handler).not.toHaveBeenCalled();
  });

  it('should ignore text fields unless enableInInputs is set', () => {
    const ignored = vi.fn();
    const enabled = vi.fn();
    const { getByRole } = render(<input />);
    renderHook(() => useHotkeys([[['mod', 'k'], ignored]]));
    renderHook(() =>
      useHotkeys([[['mod', 'k'], enabled, { enableInInputs: true }]]),
    );
    pressSearch(getByRole('textbox'));
    expect(ignored).not.toHaveBeenCalled();
    expect(enabled).toHaveBeenCalledOnce();
  });

  it('should respect enabled and preventDefault', () => {
    const disabled = vi.fn();
    const passive = vi.fn();
    renderHook(() =>
      useHotkeys([
        [['mod', 'k'], disabled, { enabled: false }],
        [['mod', 'k'], passive, { preventDefault: false }],
      ]),
    );
    expect(pressSearch()).toBe(true);
    expect(disabled).not.toHaveBeenCalled();
    expect(passive).toHaveBeenCalledOnce();
  });

  it('should use the latest hotkeys and stop on unmount', () => {
    const first = vi.fn();
    const second = vi.fn();
    const { rerender, unmount } = renderHook(
      ({ handler }) => useHotkeys([[['mod', 'k'], handler]]),
      { initialProps: { handler: first } },
    );
    rerender({ handler: second });
    pressSearch();
    unmount();
    pressSearch();
    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledOnce();
  });
});
