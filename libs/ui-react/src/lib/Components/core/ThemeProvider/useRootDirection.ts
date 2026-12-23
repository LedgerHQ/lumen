import { useLayoutEffect, useSyncExternalStore } from 'react';
import type { TextDirection } from './ThemeProvider.types';

const readRootDirection = (): TextDirection =>
  document.documentElement.dir === 'rtl' ? 'rtl' : 'ltr';

// The app or an i18n library may set `dir` outside React.
const subscribeToRootDirection = (callback: () => void): (() => void) => {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['dir'],
  });
  return () => observer.disconnect();
};

// eslint-disable-next-line @typescript-eslint/no-empty-function
const noopSubscribe = (): (() => void) => () => {};

/**
 * Returns the given direction, or follows the root element's `dir` attribute
 * when none is given.
 */
export const useResolvedDirection = (
  direction: TextDirection | undefined,
): TextDirection =>
  useSyncExternalStore(
    direction ? noopSubscribe : subscribeToRootDirection,
    direction ? () => direction : readRootDirection,
    () => direction ?? 'ltr',
  );

/**
 * Sets the root element's `dir` so the browser, CSS logical properties and
 * `rtl:` variants follow the same direction as the components.
 */
export const useRootDirectionSideEffect = (
  direction: TextDirection | undefined,
): void => {
  useLayoutEffect(() => {
    if (direction) document.documentElement.dir = direction;
  }, [direction]);
};
