import type { PropsWithChildren } from 'react';
import type { ColorSchemeName } from 'react-native';
import type { LumenThemes } from '../types';

export const COLOR_SCHEMES = {
  light: 'light',
  dark: 'dark',
} as const;

export type TextDirection = 'ltr' | 'rtl';

export type ThemeDirection = {
  value: TextDirection;
  isRTL: boolean;
};

export type LumenStyleSheetProviderProps = PropsWithChildren & {
  themes: LumenThemes;
  colorScheme?: ColorSchemeName;
  direction?: TextDirection;
  onColorSchemeChange?: (scheme: ColorSchemeName) => void;
};
