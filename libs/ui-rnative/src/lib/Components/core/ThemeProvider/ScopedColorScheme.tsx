import { useMemo } from 'react';
import {
  getStylesheetTheme,
  LumenStyleSheetContextProvider,
  useLumenStyleSheetContext,
} from '../../../../styles/provider';
import type { ScopedColorSchemeProps } from './types';

/**
 * Forces a color scheme on part of the screen: a light card on a dark screen,
 * or the reverse. Everything inside follows, `useStyleSheet` and `useTheme`
 * alike, with the brand of the enclosing `ThemeProvider`. Scopes nest. It adds
 * no view, unlike the web version, which needs an element to carry its class.
 *
 * @example
 * <ScopedColorScheme colorScheme='light'>
 *   <Card>…</Card>
 * </ScopedColorScheme>
 */
export function ScopedColorScheme({
  colorScheme,
  children,
}: ScopedColorSchemeProps) {
  const { themes } = useLumenStyleSheetContext({
    consumerName: 'ScopedColorScheme',
    contextRequired: true,
  });

  // Provides the context directly rather than nesting a LumenStyleSheetProvider,
  // which would also listen to OS scheme changes a forced scope never uses.
  const value = useMemo(
    () => ({
      theme: getStylesheetTheme(themes[colorScheme]),
      colorScheme,
      themes,
    }),
    [themes, colorScheme],
  );

  return (
    <LumenStyleSheetContextProvider value={value}>
      {children}
    </LumenStyleSheetContextProvider>
  );
}
