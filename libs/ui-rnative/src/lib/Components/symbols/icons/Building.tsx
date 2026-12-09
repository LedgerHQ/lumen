import Svg, { Path } from 'react-native-svg';
import createIcon from '../Icon/createIcon';

/**
 * Building icon component for React Native.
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
 * import { Building } from '@ledgerhq/lumen-ui-rnative/symbols';
 *
 * <Building />
 *
 * @example
 * // With custom size and style
 * <Building size={40} color="warning" lx={{ marginTop: 's4' }} />
 *
 * @example
 * // Used within a Button component
 * import { Button } from '@ledgerhq/lumen-ui-rnative';
 *
 * <Button icon={Building} size="md">
 *   Click me
 * </Button>
 */
export const Building = createIcon(
  'Building',
  <Svg width={24} height={24} fill='currentColor' viewBox='0 0 16 16'>
    <Path
      stroke='currentColor'
      strokeLinecap='round'
      strokeLinejoin='round'
      d='M1.333 14h13.334M14 14V2.667A.667.667 0 0 0 13.333 2H6.667A.667.667 0 0 0 6 2.667V14m2-9.333h4m-4 2h4m-4 2h4M2 14V5.333a.667.667 0 0 1 .667-.666H6M11.333 14v-2.667m-2.666 0V14M12 11.333H8'
    />
  </Svg>,
);
