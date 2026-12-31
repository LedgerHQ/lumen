import type {
  LedgerLiveDarkTheme,
  LedgerLiveLightTheme,
} from '@ledgerhq/lumen-design-core';
import {
  type ColorScheme,
  createSafeContext,
} from '@ledgerhq/lumen-utils-shared';

export type ThemeProviderState = {
  theme: LedgerLiveDarkTheme | LedgerLiveLightTheme;
  colorScheme: ColorScheme;
};

/** Shared by `ThemeProvider` and `ScopedColorScheme`, so `useTheme` reads the nearest one. */
export const [ThemeProviderContext, useThemeContext] =
  createSafeContext<ThemeProviderState>('ThemeProvider');
