import { createSafeContext } from '@ledgerhq/lumen-utils-shared';
import { useMemo } from 'react';
import type { ColorSchemeName } from 'react-native';
import {
  I18nManager,
  useColorScheme as useReactNativeColorScheme,
} from 'react-native';
import { createStylesheetTheme } from '../theme/createStylesheetTheme';
import { type LumenStyleSheetTheme } from '../types';
import {
  COLOR_SCHEMES,
  type LumenStyleSheetProviderProps,
  type TextDirection,
  type ThemeDirection,
} from './types';

const DEFAULT_COLOR_SCHEME = COLOR_SCHEMES.dark;

export type LumenStyleSheetContextValue = {
  theme: LumenStyleSheetTheme;
  colorScheme: ColorSchemeName;
  direction: ThemeDirection;
};

const [LumenStyleSheetContextProvider, _useLumenStyleSheetContext] =
  createSafeContext<LumenStyleSheetContextValue>('LumenStyleSheetProvider');

export const useLumenStyleSheetContext = _useLumenStyleSheetContext;

export function LumenStyleSheetProvider({
  themes,
  colorScheme,
  direction,
  children,
}: LumenStyleSheetProviderProps) {
  const nativeColorScheme = useReactNativeColorScheme();
  const currentColorScheme =
    colorScheme ?? nativeColorScheme ?? DEFAULT_COLOR_SCHEME;
  // React Native mirrors `start`/`end` styles from I18nManager.
  const currentDirection: TextDirection =
    direction ?? (I18nManager.isRTL ? 'rtl' : 'ltr');

  const contextValue = useMemo(() => {
    const currentTheme =
      themes[currentColorScheme as keyof typeof COLOR_SCHEMES];
    return {
      theme: createStylesheetTheme(currentTheme),
      colorScheme: currentColorScheme,
      direction: {
        value: currentDirection,
        isRTL: currentDirection === 'rtl',
      },
    };
  }, [themes, currentColorScheme, currentDirection]);

  return (
    <LumenStyleSheetContextProvider value={contextValue}>
      {children}
    </LumenStyleSheetContextProvider>
  );
}
