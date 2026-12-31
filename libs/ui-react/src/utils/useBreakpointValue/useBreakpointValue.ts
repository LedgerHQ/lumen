import { useCallback, useSyncExternalStore } from 'react';
import { type BreakpointName, getBreakpointWidth } from '../getBreakpointWidth';

/**
 * A value per breakpoint. Mobile-first: each one applies from its min width
 * upward, and `base` below the first one.
 */
export type BreakpointValues<T> = { base: T } & Partial<
  Record<BreakpointName, T>
>;

type Step = { name: BreakpointName; width: string };

const SEPARATOR = '|';

// Only orders the steps. Media queries resolve `rem` from the browser's font
// size, 16px by default, not from the page's.
const toPx = (width: string): number =>
  Number.parseFloat(width) * (width.endsWith('em') ? 16 : 1);

/** Widest first, so the first match wins whatever the key order. */
const getSteps = <T>(values: BreakpointValues<T>): Step[] =>
  (Object.keys(values) as (keyof BreakpointValues<T>)[])
    .flatMap((name) => {
      if (name === 'base' || values[name] === undefined) return [];
      const width = getBreakpointWidth(name);
      return width ? [{ name, width }] : [];
    })
    .sort((a, b) => toPx(b.width) - toPx(a.width));

const matchWidth = (width: string): MediaQueryList =>
  window.matchMedia(`(min-width: ${width})`);

const getServerName = (): 'base' => 'base';

/**
 * The value for the current viewport width, among one per breakpoint. Returns
 * `base` on the server and during hydration. For a single threshold, use
 * `useBreakpoint`.
 */
// `const` keeps literals, so the result fits a union-typed prop.
export const useBreakpointValue = <const T>(values: BreakpointValues<T>): T => {
  const steps = getSteps(values);
  const widths = steps.map(({ width }) => width).join(SEPARATOR);

  // Stable per widths, otherwise React resubscribes on every render.
  const subscribe = useCallback(
    (onChange: () => void): (() => void) => {
      const lists = widths.split(SEPARATOR).filter(Boolean).map(matchWidth);
      lists.forEach((list) => list.addEventListener('change', onChange));
      return () =>
        lists.forEach((list) => list.removeEventListener('change', onChange));
    },
    [widths],
  );

  // The name, not the value: an inline object would be new on every render.
  const name = useSyncExternalStore(
    subscribe,
    () => steps.find(({ width }) => matchWidth(width).matches)?.name ?? 'base',
    getServerName,
  );

  return values[name] as T;
};
