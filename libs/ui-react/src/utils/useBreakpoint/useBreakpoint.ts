import { type BreakpointName, getBreakpointWidth } from '../getBreakpointWidth';
import { useMediaQuery } from '../useMediaQuery';

const getQuery = (name: BreakpointName): string => {
  const minWidth = getBreakpointWidth(name);
  return minWidth ? `(min-width: ${minWidth})` : 'not all';
};

/**
 * Whether the viewport is at least as wide as the breakpoint, like the matching
 * Tailwind prefix. Returns `false` on the server and during hydration. To pick
 * between several values, use `useBreakpointValue`.
 */
export const useBreakpoint = (breakpoint: BreakpointName): boolean =>
  useMediaQuery(getQuery(breakpoint));
