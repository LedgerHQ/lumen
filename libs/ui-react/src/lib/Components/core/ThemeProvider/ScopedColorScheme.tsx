import { cn } from '@ledgerhq/lumen-design-core/cn';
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
export const ScopedColorScheme = ({
  colorScheme,
  render,
  className,
  ref,
  ...props
}: ScopedColorSchemeProps) => {
  const element = useRender({
    render,
    props: { ...props, className: cn(colorScheme, className) },
    ref,
  });

  return (
    <ThemeProviderContext value={{ colorScheme } as ThemeProviderState}>
      <ScopedColorSchemeContext value={{ colorScheme }}>
        {element}
      </ScopedColorSchemeContext>
    </ThemeProviderContext>
  );
};
