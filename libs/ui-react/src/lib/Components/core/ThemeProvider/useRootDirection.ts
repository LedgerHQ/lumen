import { useLayoutEffect, useSyncExternalStore } from 'react';
import type { TextDirection } from './ThemeProvider.types';

const readRootDirection = (): TextDirection =>
  document.documentElement.dir === 'rtl' ? 'rtl' : 'ltr';

// The app or an i18n library may change `dir` outside React.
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

export const useResolvedDirection = (
  direction: TextDirection | undefined,
): TextDirection =>
  useSyncExternalStore(
    direction ? noopSubscribe : subscribeToRootDirection,
    direction ? () => direction : readRootDirection,
    () => direction ?? 'ltr',
  );

export const useRootDirectionSideEffect = (
  direction: TextDirection | undefined,
): void => {
  useLayoutEffect(() => {
    if (direction) document.documentElement.dir = direction;
  }, [direction]);
};
