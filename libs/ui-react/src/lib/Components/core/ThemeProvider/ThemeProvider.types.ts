import type { PropsWithChildren } from 'react';
import { type SupportedLocale } from '../../../../translations';

export const COLOR_SCHEMES = {
  light: 'light',
  dark: 'dark',
  system: 'system',
} as const;

export type ColorSchemeName = keyof typeof COLOR_SCHEMES;

export type TextDirection = 'ltr' | 'rtl';

export type ThemeProviderProps = PropsWithChildren & {
  /**
   * The color scheme of the theme.
   * system will follow the user's OS preference via `prefers-color-scheme`.
   * @default 'system'
   */
  colorScheme?: ColorSchemeName;
  /**
   * The text direction, read with `useTheme().direction`.
   * When set, it is written to the root element's `dir` attribute.
   * Without it, the provider follows that attribute.
   */
  direction?: TextDirection;
  /**
   * The locale to use for translations.
   * When changed, translations will be lazy-loaded automatically.
   * @default 'en'
   */
  locale?: SupportedLocale;
};
