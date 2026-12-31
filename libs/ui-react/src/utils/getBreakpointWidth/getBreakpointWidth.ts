import { type Breakpoint, breakpoints } from '@ledgerhq/lumen-design-core';

/**
 * Breakpoints an app adds in its CSS. Augment it so the breakpoint hooks accept them.
 */
// Module augmentation only merges interfaces.
// eslint-disable-next-line @typescript-eslint/no-empty-object-type, @typescript-eslint/consistent-type-definitions, @typescript-eslint/no-empty-interface
export interface CustomBreakpoints {}

/** A Lumen breakpoint, or one the app declares in `CustomBreakpoints`. */
export type BreakpointName = keyof (Record<Breakpoint, true> &
  CustomBreakpoints);

// `getComputedStyle` is too costly to call on every render of every consumer.
const appWidths = new Map<BreakpointName, string>();

/** The app's `--breakpoint-*` value, read once. */
const getAppWidth = (name: BreakpointName): string | undefined => {
  const cached = appWidths.get(name);
  if (cached || typeof document === 'undefined') return cached;
  const width = getComputedStyle(document.documentElement)
    .getPropertyValue(`--breakpoint-${name}`)
    .trim();
  // A missing value is not cached: the app's CSS may still be loading.
  if (width) appWidths.set(name, width);
  return width || undefined;
};

/** The breakpoint's min width: the app's value, else Lumen's. */
export const getBreakpointWidth = (
  name: BreakpointName,
): string | undefined => {
  const lumenWidth = (breakpoints as Partial<Record<string, number>>)[name];
  const fallback = lumenWidth === undefined ? undefined : `${lumenWidth}px`;
  return getAppWidth(name) ?? fallback;
};
