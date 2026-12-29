import { act, renderHook } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useMediaQuery } from './useMediaQuery';

const stubMatchMedia = (initial: string[] = []) => {
  const matching = new Set(initial);
  const listeners = new Map<() => void, string>();
  vi.stubGlobal('matchMedia', (query: string) => ({
    get matches() {
      return matching.has(query);
    },
    addEventListener: (_: string, listener: () => void) =>
      listeners.set(listener, query),
    removeEventListener: (_: string, listener: () => void) =>
      listeners.delete(listener),
  }));

  return {
    listeners,
    match: (query: string): void => {
      matching.add(query);
      listeners.forEach((_, listener) => listener());
    },
  };
};

function Match() {
  return String(useMediaQuery('print'));
}

describe('useMediaQuery', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('should return whether the query matches', () => {
    stubMatchMedia(['print']);
    const { result } = renderHook(() => useMediaQuery('print'));
    expect(result.current).toBe(true);
  });

  it('should update when the match changes', () => {
    const media = stubMatchMedia();
    const { result } = renderHook(() => useMediaQuery('print'));
    act(() => media.match('print'));
    expect(result.current).toBe(true);
  });

  it('should follow a new query and drop the old listener', () => {
    const media = stubMatchMedia(['screen']);
    const { result, rerender } = renderHook(
      ({ query }) => useMediaQuery(query),
      { initialProps: { query: 'print' } },
    );
    rerender({ query: 'screen' });
    expect(result.current).toBe(true);
    expect([...media.listeners.values()]).toEqual(['screen']);
  });

  it('should remove its listener on unmount', () => {
    const media = stubMatchMedia();
    const { unmount } = renderHook(() => useMediaQuery('print'));
    unmount();
    expect(media.listeners.size).toBe(0);
  });

  it('should return false on the server', () => {
    stubMatchMedia(['print']);
    expect(renderToString(<Match />)).toBe('false');
  });
});
