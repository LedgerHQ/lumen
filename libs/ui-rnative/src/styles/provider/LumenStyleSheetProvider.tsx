import { createSafeContext } from '@ledgerhq/lumen-utils-shared';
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
  colorScheme: ColorSchemeName;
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
  const currentColorScheme =
    colorScheme ?? nativeColorScheme ?? DEFAULT_COLOR_SCHEME;

  const contextValue = useMemo(() => {
    const currentTheme =
      themes[currentColorScheme as keyof typeof COLOR_SCHEMES];
    return {
      theme: getStylesheetTheme(currentTheme),
      colorScheme: currentColorScheme,
      themes,
    };
  }, [themes, currentColorScheme]);

  return (
    <LumenStyleSheetContextProvider value={contextValue}>
      {children}
    </LumenStyleSheetContextProvider>
  );
}
