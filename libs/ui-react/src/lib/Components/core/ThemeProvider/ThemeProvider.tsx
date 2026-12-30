import type {
  LedgerLiveDarkTheme,
  LedgerLiveLightTheme,
} from '@ledgerhq/lumen-design-core';
import {
  type ColorScheme,
  createSafeContext,
} from '@ledgerhq/lumen-utils-shared';
import { useMemo } from 'react';
import { TranslationsProvider } from '../../../../translations';
import type { ThemeProviderProps } from './ThemeProvider.types';
import { COLOR_SCHEMES } from './ThemeProvider.types';
import {
  useResolvedColorScheme,
  useRootColorModeSideEffect,
} from './useRootColorModeSideEffect';

type ThemeProviderState = {
  theme: LedgerLiveDarkTheme | LedgerLiveLightTheme;
  colorScheme: ColorScheme;
};

const [ThemeProviderContext, useThemeContext] =
  createSafeContext<ThemeProviderState>('ThemeProvider');

export function ThemeProvider({
  children,
  colorScheme = COLOR_SCHEMES.system,
  locale,
}: ThemeProviderProps) {
  const resolvedColorScheme = useResolvedColorScheme(colorScheme);
  useRootColorModeSideEffect(resolvedColorScheme);

  const value = useMemo(
    () => ({
      colorScheme: resolvedColorScheme,
    }),
    [resolvedColorScheme],
  );

  return (
    <ThemeProviderContext value={value as ThemeProviderState}>
      <TranslationsProvider locale={locale}>{children}</TranslationsProvider>
    </ThemeProviderContext>
  );
}

export const useTheme = () => {
  const theme = useThemeContext({
    consumerName: 'useTheme',
    contextRequired: true,
  });

  return theme;
};
