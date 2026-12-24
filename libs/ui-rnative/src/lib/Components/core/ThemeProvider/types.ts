import type { PropsWithChildren } from 'react';
import type { ColorSchemeName } from 'react-native';
import type {
  LumenThemes,
  TextDirection,
  ThemeDirection,
} from '../../../../styles';
import type { SupportedLocale } from '../../../../translations/languages';

export type ThemeProviderProps = PropsWithChildren & {
  /**
   * The colors scheme of the theme.
   */
  colorScheme?: ColorSchemeName;
  /**
   * The text direction. Defaults to `I18nManager.isRTL`, which decides the
   * actual layout: set it only to test or preview a direction.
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

export type { TextDirection, ThemeDirection };
