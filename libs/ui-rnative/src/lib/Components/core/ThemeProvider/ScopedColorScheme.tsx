import {
  LumenStyleSheetProvider,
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
export const ScopedColorScheme = ({
  colorScheme,
  children,
}: ScopedColorSchemeProps) => {
  const { themes } = useLumenStyleSheetContext({
    consumerName: 'ScopedColorScheme',
    contextRequired: true,
  });

  return (
    <LumenStyleSheetProvider themes={themes} colorScheme={colorScheme}>
      {children}
    </LumenStyleSheetProvider>
  );
};
