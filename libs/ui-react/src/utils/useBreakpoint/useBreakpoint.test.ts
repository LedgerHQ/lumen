import { renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { useBreakpoint as UseBreakpoint } from './useBreakpoint';

describe('useBreakpoint', () => {
  let useBreakpoint: typeof UseBreakpoint;

  // A fresh module per test, so widths cached by one do not leak into another.
  beforeEach(async () => {
    vi.resetModules();
    ({ useBreakpoint } = await import('./useBreakpoint'));
  });

  const stubMatchMedia = () => {
    const matchMedia = vi.fn().mockReturnValue({
      matches: true,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    });
    vi.stubGlobal('matchMedia', matchMedia);
    return matchMedia;
  };

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    document.documentElement.removeAttribute('style');
  });

  it.each([
    ['sm', '(min-width: 640px)'],
    ['md', '(min-width: 768px)'],
    ['2xl', '(min-width: 1536px)'],
  ] as const)('should query the %s min width', (breakpoint, query) => {
    const matchMedia = stubMatchMedia();
    const { result } = renderHook(() => useBreakpoint(breakpoint));
    expect(result.current).toBe(true);
    expect(matchMedia).toHaveBeenCalledWith(query);
  });

  it("should use the app's CSS value over Lumen's", () => {
    const matchMedia = stubMatchMedia();
    document.documentElement.style.setProperty('--breakpoint-md', '716px');
    renderHook(() => useBreakpoint('md'));
    expect(matchMedia).toHaveBeenCalledWith('(min-width: 716px)');
  });

  it('should read a breakpoint the app added', () => {
    const matchMedia = stubMatchMedia();
    document.documentElement.style.setProperty('--breakpoint-tablet', '56rem');
    renderHook(() => useBreakpoint('tablet' as 'md'));
    expect(matchMedia).toHaveBeenCalledWith('(min-width: 56rem)');
  });

  it("should read the app's CSS value once", () => {
    stubMatchMedia();
    document.documentElement.style.setProperty('--breakpoint-md', '716px');
    const getComputedStyle = vi.spyOn(window, 'getComputedStyle');
    const { rerender } = renderHook(() => useBreakpoint('md'));
    rerender();
    renderHook(() => useBreakpoint('md'));
    expect(getComputedStyle).toHaveBeenCalledTimes(1);
  });

  it("should pick up the app's CSS value when it loads after the first render", () => {
    const matchMedia = stubMatchMedia();
    const { rerender } = renderHook(() => useBreakpoint('md'));
    expect(matchMedia).toHaveBeenLastCalledWith('(min-width: 768px)');
    document.documentElement.style.setProperty('--breakpoint-md', '716px');
    rerender();
    expect(matchMedia).toHaveBeenLastCalledWith('(min-width: 716px)');
  });

  it('should match nothing for an unknown breakpoint', () => {
    const matchMedia = stubMatchMedia();
    renderHook(() => useBreakpoint('tablet' as 'md'));
    expect(matchMedia).toHaveBeenCalledWith('not all');
  });
});
