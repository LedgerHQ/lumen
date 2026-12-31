import {
  type ColorScheme,
  createSafeContext,
} from '@ledgerhq/lumen-utils-shared';

const [ScopedColorSchemeContext, useScopedColorSchemeContext] =
  createSafeContext<{ colorScheme: ColorScheme }>('ScopedColorScheme');

export { ScopedColorSchemeContext };

/**
 * The color scheme of the nearest `ScopedColorScheme`, or `undefined` outside
 * one. Content portaled out of the scope (overlays, popups) adds it as a class
 * to keep the scope's scheme.
 */
export const useScopedColorScheme = (): ColorScheme | undefined =>
  useScopedColorSchemeContext({
    consumerName: 'useScopedColorScheme',
    contextRequired: false,
  }).colorScheme;
