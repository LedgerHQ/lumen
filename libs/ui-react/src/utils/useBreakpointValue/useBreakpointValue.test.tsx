import { act, renderHook } from '@testing-library/react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  expectTypeOf,
  it,
  vi,
} from 'vitest';
import type {
  BreakpointValues,
  useBreakpointValue as UseBreakpointValue,
} from './useBreakpointValue';

const toPx = (query: string): number => {
  const [, value, unit] = /\(min-width: ([\d.]+)(px|rem)\)/.exec(query) ?? [];
  return Number(value) * (unit === 'rem' ? 16 : 1);
};

/** A viewport whose `resize` notifies only the queries whose match changed. */
const stubViewport = (initialWidth: number) => {
  let width = initialWidth;
  const listeners = new Map<() => void, number>();
  vi.stubGlobal('matchMedia', (query: string) => {
    // Each list needs its own entry: the hook adds one callback to several.
    const own = new Map<() => void, () => void>();
    return {
      get matches() {
        return width >= toPx(query);
      },
      addEventListener: (_: string, listener: () => void) => {
        const entry = (): void => listener();
        own.set(listener, entry);
        listeners.set(entry, toPx(query));
      },
      removeEventListener: (_: string, listener: () => void) => {
        const entry = own.get(listener);
        if (entry) listeners.delete(entry);
      },
    };
  });

  return {
    listeners,
    resize: (nextWidth: number): void => {
      const previousWidth = width;
      width = nextWidth;
      act(() =>
        listeners.forEach((minWidth, listener) => {
          if (previousWidth >= minWidth !== nextWidth >= minWidth) listener();
        }),
      );
    },
  };
};

const sizes = { base: 'mobile', md: 'tablet', lg: 'desktop' } as const;

describe('useBreakpointValue', () => {
  let useBreakpointValue: typeof UseBreakpointValue;

  // A fresh module per test, so widths cached by one do not leak into another.
  beforeEach(async () => {
    vi.resetModules();
    ({ useBreakpointValue } = await import('./useBreakpointValue'));
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    document.documentElement.removeAttribute('style');
  });

  it.each([
    [320, 'mobile'],
    [767, 'mobile'],
    [768, 'tablet'],
    [1023, 'tablet'],
    [1024, 'desktop'],
  ])('should return the value for a %ipx viewport', (width, expected) => {
    stubViewport(width);
    const { result } = renderHook(() => useBreakpointValue(sizes));
    expect(result.current).toBe(expected);
  });

  it('should ignore the key order', () => {
    stubViewport(800);
    const { result } = renderHook(() =>
      useBreakpointValue({ lg: 56, base: 40, md: 48 }),
    );
    expect(result.current).toBe(48);
  });

  it("should order the app's breakpoints by width, across units", () => {
    document.documentElement.style.setProperty('--breakpoint-md', '716px');
    document.documentElement.style.setProperty('--breakpoint-tablet', '56rem');
    // `tablet` is not declared in `CustomBreakpoints` here.
    const values: BreakpointValues<string> = Object.assign(
      { base: 'base', lg: 'lg', md: 'md' },
      { tablet: 'tablet' },
    );
    const viewport = stubViewport(715);
    const { result } = renderHook(() => useBreakpointValue(values));
    const seen = [715, 716, 895, 896, 1024].map((width) => {
      viewport.resize(width);
      return result.current;
    });
    expect(seen).toEqual(['base', 'md', 'md', 'tablet', 'lg']);
  });

  it('should render again only when the value changes', () => {
    const viewport = stubViewport(320);
    const onRender = vi.fn();
    renderHook(() => {
      onRender();
      return useBreakpointValue({ base: { gap: 4 }, md: { gap: 8 } });
    });
    viewport.resize(700);
    expect(onRender).toHaveBeenCalledTimes(1);
    viewport.resize(1400);
    expect(onRender).toHaveBeenCalledTimes(2);
  });

  it('should return falsy values and skip undefined ones', () => {
    stubViewport(1400);
    const { result } = renderHook(() =>
      useBreakpointValue({ base: 1, md: 0, lg: undefined }),
    );
    expect(result.current).toBe(0);
  });

  it('should skip an unknown breakpoint', () => {
    stubViewport(1400);
    const values: BreakpointValues<string> = Object.assign(
      { base: 'base' },
      { unknown: 'unknown' },
    );
    const { result } = renderHook(() => useBreakpointValue(values));
    expect(result.current).toBe('base');
  });

  it('should follow new breakpoints and drop the old listeners', () => {
    const viewport = stubViewport(800);
    const { rerender, unmount } = renderHook(
      ({ values }) => useBreakpointValue(values),
      {
        initialProps: { values: { base: 1, md: 2, lg: 3 } as { base: number } },
      },
    );
    expect([...viewport.listeners.values()]).toEqual([1024, 768]);
    rerender({ values: { base: 1, sm: 2 } as { base: number } });
    expect([...viewport.listeners.values()]).toEqual([640]);
    unmount();
    expect(viewport.listeners.size).toBe(0);
  });

  it('should return base on the server, then hydrate without a mismatch', async () => {
    stubViewport(1400);
    function Size() {
      return useBreakpointValue(sizes);
    }
    const container = document.createElement('div');
    container.innerHTML = renderToString(<Size />);
    expect(container.textContent).toBe('mobile');

    const onRecoverableError = vi.fn();
    await act(async () => {
      hydrateRoot(container, <Size />, { onRecoverableError });
    });
    expect(container.textContent).toBe('desktop');
    expect(onRecoverableError).not.toHaveBeenCalled();
  });

  it('should accept values of different types', () => {
    stubViewport(800);
    const { result } = renderHook(() =>
      useBreakpointValue({ base: 'auto', md: 3, lg: false }),
    );
    expect(result.current).toBe(3);
    expectTypeOf(result.current).toEqualTypeOf<'auto' | 3 | false>();
  });

  it('should type an undefined base, but not a skipped breakpoint', () => {
    stubViewport(320);
    const { result } = renderHook(() =>
      useBreakpointValue({ base: undefined, md: 'sm', lg: undefined }),
    );
    expect(result.current).toBeUndefined();
    expectTypeOf(result.current).toEqualTypeOf<'sm' | undefined>();
  });

  it('should keep the type when a generic hook wraps it', () => {
    stubViewport(800);
    const useWrapped = <T,>(values: BreakpointValues<T>): T =>
      useBreakpointValue(values);
    const { result } = renderHook(() => useWrapped<number>({ base: 1, md: 2 }));
    expect(result.current).toBe(2);
    expectTypeOf(result.current).toEqualTypeOf<number>();
  });

  it('should infer a union of the values and check the keys', () => {
    stubViewport(320);
    const { result } = renderHook(() =>
      useBreakpointValue({ base: 'compact', md: 'expanded' }),
    );
    expectTypeOf(result.current).toEqualTypeOf<'compact' | 'expanded'>();

    // @ts-expect-error `base` is required
    renderHook(() => useBreakpointValue({ md: 1 }));
    // @ts-expect-error an unknown breakpoint must be declared
    renderHook(() => useBreakpointValue({ base: 1, tablet: 2 }));
  });
});
