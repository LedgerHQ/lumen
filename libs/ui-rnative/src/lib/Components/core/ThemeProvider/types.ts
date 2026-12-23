import type { PropsWithChildren } from 'react';
import type { ColorSchemeName } from 'react-native';
import type { LumenThemes, TextDirection } from '../../../../styles';
import type { SupportedLocale } from '../../../../translations/languages';

export type ThemeProviderProps = PropsWithChildren & {
  /**
   * The colors scheme of the theme.
   */
  colorScheme?: ColorSchemeName;
  /**
   * The text direction, read with `useTheme().direction`.
   * Defaults to `I18nManager.isRTL`, which also decides how React Native lays
   * out `start`/`end` styles: set it only to test or preview a direction.
   */
  direction?: TextDirection;
  /**
   * The locale to use for translations.
   * When changed, translations will be lazy-loaded automatically.
   * @default 'en'
   */
  locale?: SupportedLocale;
  /**
   * Themes containing design-tokens for the app.
   */
  themes: LumenThemes;
};

export type { TextDirection };
