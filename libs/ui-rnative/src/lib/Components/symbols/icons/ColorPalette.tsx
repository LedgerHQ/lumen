import Svg, { Path } from 'react-native-svg';
import createIcon from '../Icon/createIcon';

/**
 * ColorPalette icon component for React Native.
 *
 * This icon component is automatically generated from SVG files and uses the createIcon utility
 * to create a consistent icon interface. It supports all standard SVG props (from react-native-svg)
 * and additional size variants defined in the Icon component.
 *
 * @component
 * @param {16 | 20 | 24 | 40 | 48 | 56} [size=24] - The size of the icon in pixels.
 * @param {string} [color] - The color of the icon.
 * @param {SVGProps} [...props] - All standard SVG element props (from react-native-svg).
 *
 * @example
 * // Basic usage with default size (24px)
 * import { ColorPalette } from '@ledgerhq/lumen-ui-rnative/symbols';
 *
 * <ColorPalette />
 *
 * @example
 * // With custom size and style
 * <ColorPalette size={40} color="warning" lx={{ marginTop: 's4' }} />
 *
 * @example
 * // Used within a Button component
 * import { Button } from '@ledgerhq/lumen-ui-rnative';
 *
 * <Button icon={ColorPalette} size="md">
 *   Click me
 * </Button>
 */
export const ColorPalette = createIcon(
  'ColorPalette',
  <Svg width={24} height={24} fill='currentColor' viewBox='0 0 16 16'>
    <Path
      stroke='currentColor'
      strokeLinecap='round'
      strokeLinejoin='round'
      d='M8 4.25a.18.18 0 0 0-.187.18c0 .1.08.18.18.18s.18-.087.18-.187c-.007-.106-.087-.186-.187-.186m-3.37 3.762a.186.186 0 0 0-.183-.186.18.18 0 0 0-.186.18c0 .1.08.18.18.18s.182-.087.182-.187m6.042-2.64a.18.18 0 0 0-.26 0 .173.173 0 0 0 0 .254.186.186 0 0 0 .254 0c.066-.073.066-.193-.007-.26m-5.031 5.053a.18.18 0 0 0-.26 0 .173.173 0 0 0 0 .253.185.185 0 0 0 .253 0c.067-.073.067-.193-.007-.26m.014-4.78c.066-.073.066-.193-.007-.26a.18.18 0 0 0-.26 0 .173.173 0 0 0 0 .254.18.18 0 0 0 .253-.007M8 14a6.003 6.003 0 0 1-6-6.17c.087-3.13 2.697-5.747 5.827-5.833 3.391-.1 6.166 2.627 6.166 5.997v.667c0 .733-.6 1.333-1.333 1.333h-1.38a1.33 1.33 0 0 0-1.282 1.693l.167.6c.24.847-.4 1.7-1.287 1.7h-.9z'
    />
  </Svg>,
);
