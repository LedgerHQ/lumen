import { cn } from '@ledgerhq/lumen-design-core/cn';
import { Slot } from '@radix-ui/react-slot';
import { useMemo } from 'react';
import type { ScopedColorSchemeProps } from './ScopedColorScheme.types';
import type { ThemeProviderState } from './ThemeProviderContext';
import { ThemeProviderContext } from './ThemeProviderContext';

/**
 * Forces a color scheme on part of the page: a light card on a dark page, or
 * the reverse. Lumen's theme CSS redeclares every token under the `light` or
 * `dark` class, and `useTheme` inside reports this scheme, so components that
 * read it (charts, Lottie) follow too. Scopes nest.
 *
 * @example
 * <ScopedColorScheme colorScheme='light'>
 *   <Card>…</Card>
 * </ScopedColorScheme>
 */
export const ScopedColorScheme = ({
  colorScheme,
  asChild = false,
  className,
  children,
  ...props
}: ScopedColorSchemeProps) => {
  const Comp = asChild ? Slot : 'div';
  const value = useMemo(() => ({ colorScheme }), [colorScheme]);

  return (
    <ThemeProviderContext value={value as ThemeProviderState}>
      <Comp className={cn(colorScheme, className)} {...props}>
        {children}
      </Comp>
    </ThemeProviderContext>
  );
};
