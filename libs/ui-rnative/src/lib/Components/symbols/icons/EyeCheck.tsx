import Svg, { Path } from 'react-native-svg';
import createIcon from '../Icon/createIcon';

/**
 * EyeCheck icon component for React Native.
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
 * import { EyeCheck } from '@ledgerhq/lumen-ui-rnative/symbols';
 *
 * <EyeCheck />
 *
 * @example
 * // With custom size and style
 * <EyeCheck size={40} color="warning" lx={{ marginTop: 's4' }} />
 *
 * @example
 * // Used within a Button component
 * import { Button } from '@ledgerhq/lumen-ui-rnative';
 *
 * <Button icon={EyeCheck} size="md">
 *   Click me
 * </Button>
 */
export const EyeCheck = createIcon(
  'EyeCheck',
  <Svg width={24} height={24} fill='currentColor' viewBox='0 0 16 16'>
    <Path
      stroke='currentColor'
      strokeLinecap='round'
      strokeLinejoin='round'
      d='M9.415 6.587A2 2 0 1 1 6.58 9.413a1.996 1.996 0 0 1 0-2.833 1.996 1.996 0 0 1 2.827 0M14 10.667l-2 2-1.333-1.334M8 12.667c-2.467 0-4.693-1.334-5.703-3.394-.2-.406-.3-.84-.3-1.28s.1-.874.294-1.28C3.297 4.647 5.53 3.32 7.993 3.32c2.46 0 4.687 1.327 5.7 3.387.194.4.294.833.294 1.273'
    />
  </Svg>,
);
