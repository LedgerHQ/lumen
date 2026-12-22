import { cn } from '@ledgerhq/lumen-design-core/cn';
import { useMemo } from 'react';
import { useRender } from '../../../../utils/useRender';
import type { ScopedColorSchemeProps } from './ScopedColorScheme.types';
import { ScopedColorSchemeContext } from './ScopedColorSchemeContext';
import type { ThemeProviderState } from './ThemeProviderContext';
import { ThemeProviderContext } from './ThemeProviderContext';

/**
 * Forces a color scheme on part of the page: a light card on a dark page, or
 * the reverse. Everything inside follows: the tokens, `useTheme`, and Lumen
 * overlays opened from inside (Dialog, Menu, Popover, Select, Tooltip). Scopes
 * nest. Use `render` to put the scope on your own element instead of a `div`.
 *
 * @example
 * <ScopedColorScheme colorScheme='light'>
 *   <Card>…</Card>
 * </ScopedColorScheme>
 */
export function ScopedColorScheme({
  colorScheme,
  render,
  className,
  ref,
  ...props
}: ScopedColorSchemeProps) {
  const element = useRender({
    render,
    props: { ...props, className: cn(colorScheme, className) },
    ref,
  });

  // Stable values, so `useTheme` readers re-render only when the scheme changes.
  const themeValue = useMemo(
    () => ({ colorScheme }) as ThemeProviderState,
    [colorScheme],
  );
  const scopeValue = useMemo(() => ({ colorScheme }), [colorScheme]);

  return (
    <ThemeProviderContext value={themeValue}>
      <ScopedColorSchemeContext value={scopeValue}>
        {element}
      </ScopedColorSchemeContext>
    </ThemeProviderContext>
  );
}
