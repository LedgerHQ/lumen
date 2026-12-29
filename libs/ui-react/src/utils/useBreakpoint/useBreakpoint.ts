import { type Breakpoint, breakpoints } from '@ledgerhq/lumen-design-core';
import { useMediaQuery } from '../useMediaQuery';

/**
 * Breakpoints an app adds in its CSS. Augment it so `useBreakpoint` accepts them.
 */
// Module augmentation only merges interfaces.
// eslint-disable-next-line @typescript-eslint/no-empty-object-type, @typescript-eslint/consistent-type-definitions, @typescript-eslint/no-empty-interface
export interface CustomBreakpoints {}

type BreakpointName = keyof (Record<Breakpoint, true> & CustomBreakpoints);

/** The app's `--breakpoint-*` value, else Lumen's. */
const getMinWidth = (name: BreakpointName): string | undefined => {
  const lumenWidth = (breakpoints as Partial<Record<string, number>>)[name];
  const fallback = lumenWidth === undefined ? undefined : `${lumenWidth}px`;
  if (typeof document === 'undefined') return fallback;
  const styles = getComputedStyle(document.documentElement);
  return styles.getPropertyValue(`--breakpoint-${name}`).trim() || fallback;
};

const getQuery = (name: BreakpointName): string => {
  const minWidth = getMinWidth(name);
  return minWidth ? `(min-width: ${minWidth})` : 'not all';
};

/**
 * Whether the viewport is at least as wide as the breakpoint, like the matching
 * Tailwind prefix. Returns `false` on the server and during hydration.
 */
export const useBreakpoint = (breakpoint: BreakpointName): boolean =>
  useMediaQuery(getQuery(breakpoint));
