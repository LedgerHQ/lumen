import type { ComponentPropsWithRef } from 'react';

export type ScopedColorSchemeProps = {
  /**
   * The color scheme forced on everything inside, whatever the page's scheme.
   */
  colorScheme: 'light' | 'dark';
  /**
   * Put the scope on the single child element instead of a wrapping `div`,
   * so it adds no element to the layout.
   * @default false
   */
  asChild?: boolean;
} & ComponentPropsWithRef<'div'>;
