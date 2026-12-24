import type { FC } from 'react';
import { useSyncExternalStore } from 'react';
import {
  LumenStyleSheetContextProvider,
  type LumenStyleSheetInternalContextValue,
} from '../../../../styles/provider';

/**
 * Carries the theme from where a sheet is declared (inside a
 * `ScopedColorScheme`, say) to the parts gorhom renders through
 * `@gorhom/portal`, which sit under the app's portal host instead.
 */
export type StyleSheetBridge = {
  get: () => LumenStyleSheetInternalContextValue;
  set: (value: LumenStyleSheetInternalContextValue) => void;
  subscribe: (listener: () => void) => () => void;
};

export const createStyleSheetBridge = (
  initial: LumenStyleSheetInternalContextValue,
): StyleSheetBridge => {
  let value = initial;
  const listeners = new Set<() => void>();

  return {
    get: () => value,
    set: (next) => {
      if (next === value) {
        return;
      }
      value = next;
      listeners.forEach((listener) => listener());
    },
    subscribe: (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
};

/**
 * Wraps a component gorhom renders by type (handle, background) so it reads
 * the bridged theme. Create it once per sheet: a new component on each render
 * would remount it.
 */
export const withStyleSheetBridge = <P extends object>(
  bridge: StyleSheetBridge,
  Component: FC<P>,
): FC<P> => {
  function Bridged(props: P) {
    const value = useSyncExternalStore(bridge.subscribe, bridge.get);
    return (
      <LumenStyleSheetContextProvider value={value}>
        <Component {...props} />
      </LumenStyleSheetContextProvider>
    );
  }
  return Bridged;
};
