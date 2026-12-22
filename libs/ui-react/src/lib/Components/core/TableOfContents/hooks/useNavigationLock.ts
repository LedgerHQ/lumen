import { useCallback, useEffect, useRef } from 'react';
import { watchNavigation } from '../utils/navigation';

type NavigationLock = {
  lock: (scrollTarget: HTMLElement | Window) => void;
  release: () => void;
  isLocked: () => boolean;
};

/**
 * Pauses tracking while a click's scroll runs, so the sections it passes
 * aren't reported and the clicked one wins even at the bottom. Releases a
 * frame after the scroll ends, so an update it queued still sees the lock.
 *
 * @internal
 */
export const useNavigationLock = (): NavigationLock => {
  const stopRef = useRef<(() => void) | null>(null);

  const release = useCallback((): void => {
    stopRef.current?.();
    stopRef.current = null;
  }, []);

  const lock = useCallback((scrollTarget: HTMLElement | Window): void => {
    const stop = watchNavigation(scrollTarget, () => {
      requestAnimationFrame(() => {
        if (stopRef.current === stop) stopRef.current = null;
      });
    });
    stopRef.current = stop;
  }, []);

  const isLocked = useCallback((): boolean => stopRef.current !== null, []);

  useEffect(() => release, [release]);

  return { lock, release, isLocked };
};
