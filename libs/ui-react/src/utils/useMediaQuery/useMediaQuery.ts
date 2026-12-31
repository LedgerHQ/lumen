import { useCallback, useSyncExternalStore } from 'react';

const getServerMatch = (): boolean => false;

/**
 * Whether the media query currently matches. Returns `false` on the server and
 * during hydration. For widths, use `useBreakpoint`.
 */
export const useMediaQuery = (query: string): boolean => {
  // Stable per query, otherwise React resubscribes on every render.
  const subscribe = useCallback(
    (onChange: () => void): (() => void) => {
      const list = window.matchMedia(query);
      list.addEventListener('change', onChange);
      return () => list.removeEventListener('change', onChange);
    },
    [query],
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    getServerMatch,
  );
};
