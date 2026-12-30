import {
  type ColorScheme,
  createSafeContext,
} from '@ledgerhq/lumen-utils-shared';
import { useMemo } from 'react';
import type { ColorSchemeName } from 'react-native';
import { useColorScheme as useReactNativeColorScheme } from 'react-native';
import { createStylesheetTheme } from '../theme/createStylesheetTheme';
import { type LumenStyleSheetTheme } from '../types';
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

export type LumenStyleSheetContextValue = {
  theme: LumenStyleSheetTheme;
  colorScheme: ColorScheme;
};

const [LumenStyleSheetContextProvider, _useLumenStyleSheetContext] =
  createSafeContext<LumenStyleSheetContextValue>('LumenStyleSheetProvider');

export const useLumenStyleSheetContext = _useLumenStyleSheetContext;

export function LumenStyleSheetProvider({
  themes,
  colorScheme,
  children,
}: LumenStyleSheetProviderProps) {
  const nativeColorScheme = useReactNativeColorScheme();
  const currentColorScheme = resolveColorScheme(colorScheme, nativeColorScheme);

  const contextValue = useMemo(
    () => ({
      theme: createStylesheetTheme(themes[currentColorScheme]),
      colorScheme: currentColorScheme,
    }),
    [themes, currentColorScheme],
  );

  return (
    <LumenStyleSheetContextProvider value={contextValue}>
      {children}
    </LumenStyleSheetContextProvider>
  );
}
