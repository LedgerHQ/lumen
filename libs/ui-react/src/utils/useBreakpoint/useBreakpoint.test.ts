import { renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useBreakpoint } from './useBreakpoint';

describe('useBreakpoint', () => {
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

  it('should match nothing for an unknown breakpoint', () => {
    const matchMedia = stubMatchMedia();
    renderHook(() => useBreakpoint('tablet' as 'md'));
    expect(matchMedia).toHaveBeenCalledWith('not all');
  });
});
