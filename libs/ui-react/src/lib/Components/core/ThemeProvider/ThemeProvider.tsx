import { DirectionProvider } from '@base-ui/react/direction-provider';
import type {
  LedgerLiveDarkTheme,
  LedgerLiveLightTheme,
} from '@ledgerhq/lumen-design-core';
import { createSafeContext } from '@ledgerhq/lumen-utils-shared';
import { useMemo } from 'react';
import { TranslationsProvider } from '../../../../translations';
import type { ThemeDirection, ThemeProviderProps } from './ThemeProvider.types';
import { COLOR_SCHEMES } from './ThemeProvider.types';
import {
  useResolvedColorScheme,
  useRootColorModeSideEffect,
} from './useRootColorModeSideEffect';
import {
  useResolvedDirection,
  useRootDirectionSideEffect,
} from './useRootDirection';

type ThemeProviderState = {
  theme: LedgerLiveDarkTheme | LedgerLiveLightTheme;
  colorScheme: 'light' | 'dark';
  direction: ThemeDirection;
};

const [ThemeProviderContext, useThemeContext] =
  createSafeContext<ThemeProviderState>('ThemeProvider');

export function ThemeProvider({
  children,
  colorScheme = COLOR_SCHEMES.system,
  direction,
  locale,
}: ThemeProviderProps) {
  const resolvedColorScheme = useResolvedColorScheme(colorScheme);
  useRootColorModeSideEffect(resolvedColorScheme);
  const resolvedDirection = useResolvedDirection(direction);
  useRootDirectionSideEffect(direction);

  const value = useMemo(
    () => ({
      colorScheme: resolvedColorScheme,
      direction: {
        value: resolvedDirection,
        isRTL: resolvedDirection === 'rtl',
      },
    }),
    [resolvedColorScheme, resolvedDirection],
  );

  return (
    <ThemeProviderContext value={value as ThemeProviderState}>
      {/* Base UI ignores `dir`: its keyboard navigation needs this. */}
      <DirectionProvider direction={resolvedDirection}>
        <TranslationsProvider locale={locale}>{children}</TranslationsProvider>
      </DirectionProvider>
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
