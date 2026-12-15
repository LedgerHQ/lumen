import Svg, { Path } from 'react-native-svg';
import createIcon from '../Icon/createIcon';

/**
 * QrCodeScannerLock icon component for React Native.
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
 * import { QrCodeScannerLock } from '@ledgerhq/lumen-ui-rnative/symbols';
 *
 * <QrCodeScannerLock />
 *
 * @example
 * // With custom size and style
 * <QrCodeScannerLock size={40} color="warning" lx={{ marginTop: 's4' }} />
 *
 * @example
 * // Used within a Button component
 * import { Button } from '@ledgerhq/lumen-ui-rnative';
 *
 * <Button icon={QrCodeScannerLock} size="md">
 *   Click me
 * </Button>
 */
export const QrCodeScannerLock = createIcon(
  'QrCodeScannerLock',
  <Svg width={24} height={24} fill='currentColor' viewBox='0 0 16 16'>
    <Path
      stroke='currentColor'
      strokeLinecap='round'
      strokeLinejoin='round'
      d='M14 5.333v-2C14 2.597 13.4 2 12.667 2h-2M5.333 2h-2C2.597 2 2 2.597 2 3.333v2m0 5.334v2C2 13.4 2.597 14 3.333 14h2m5.334 0h2C13.4 14 14 13.4 14 12.667v-2M6.516 7.258V6.146a1.483 1.483 0 1 1 2.967 0v1.112m.371 4.08H6.146a.74.74 0 0 1-.742-.742V8a.74.74 0 0 1 .742-.742h3.708c.408 0 .742.33.742.742v2.596a.744.744 0 0 1-.742.742'
    />
  </Svg>,
);
