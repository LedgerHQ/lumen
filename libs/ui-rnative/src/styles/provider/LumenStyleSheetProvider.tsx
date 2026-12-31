import {
  type ColorScheme,
  createSafeContext,
} from '@ledgerhq/lumen-utils-shared';
import { useMemo } from 'react';
import type { ColorSchemeName } from 'react-native';
import { useColorScheme as useReactNativeColorScheme } from 'react-native';
import { createStylesheetTheme } from '../theme/createStylesheetTheme';
import {
  type LumenStyleSheetTheme,
  type LumenTheme,
  type LumenThemes,
} from '../types';
import { COLOR_SCHEMES, type LumenStyleSheetProviderProps } from './types';

const DEFAULT_COLOR_SCHEME = COLOR_SCHEMES.dark;

const isColorScheme = (
  scheme: ColorSchemeName | null | undefined,
): scheme is ColorScheme =>
  scheme === COLOR_SCHEMES.light || scheme === COLOR_SCHEMES.dark;

/**
 * The prop wins, then the device setting; React Native can report
 * `unspecified` (or nothing), which falls back to dark.
 */
const resolveColorScheme = (
  colorScheme: ColorSchemeName | undefined,
  nativeColorScheme: ColorSchemeName | null | undefined,
): ColorScheme => {
  if (isColorScheme(colorScheme)) return colorScheme;
  if (isColorScheme(nativeColorScheme)) return nativeColorScheme;
  return DEFAULT_COLOR_SCHEME;
};

// Every ScopedColorScheme mounts its own provider: share one resolved theme
// per theme object instead of rebuilding it for each scope.
const stylesheetThemeCache = new WeakMap<LumenTheme, LumenStyleSheetTheme>();

export const getStylesheetTheme = (theme: LumenTheme): LumenStyleSheetTheme => {
  let stylesheetTheme = stylesheetThemeCache.get(theme);
  if (!stylesheetTheme) {
    stylesheetTheme = createStylesheetTheme(theme);
    stylesheetThemeCache.set(theme, stylesheetTheme);
  }
  return stylesheetTheme;
};

export type LumenStyleSheetContextValue = {
  theme: LumenStyleSheetTheme;
  colorScheme: ColorScheme;
};

/**
 * Also carries both color schemes, so a nested `ScopedColorScheme` can switch
 * without being given them again. Kept off the public `useTheme` type.
 */
export type LumenStyleSheetInternalContextValue =
  LumenStyleSheetContextValue & {
    themes: LumenThemes;
  };

const [LumenStyleSheetContextProvider, _useLumenStyleSheetContext] =
  createSafeContext<LumenStyleSheetInternalContextValue>(
    'LumenStyleSheetProvider',
  );

export const useLumenStyleSheetContext = _useLumenStyleSheetContext;

/** Provides an existing context value again, under a portal that loses it. */
export { LumenStyleSheetContextProvider };

export function LumenStyleSheetProvider({
  themes,
  colorScheme,
  children,
}: LumenStyleSheetProviderProps) {
  const nativeColorScheme = useReactNativeColorScheme();
  const currentColorScheme = resolveColorScheme(colorScheme, nativeColorScheme);

  const contextValue = useMemo(
    () => ({
      theme: getStylesheetTheme(themes[currentColorScheme]),
      colorScheme: currentColorScheme,
      themes,
    }),
    [themes, currentColorScheme],
  );

  return (
    <LumenStyleSheetContextProvider value={contextValue}>
      {children}
    </LumenStyleSheetContextProvider>
  );
}
