import Svg, { Path, Rect } from 'react-native-svg';
import createIcon from '../Icon/createIcon';

/**
 * Chart5 icon component for React Native.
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
 * import { Chart5 } from '@ledgerhq/lumen-ui-rnative/symbols';
 *
 * <Chart5 />
 *
 * @example
 * // With custom size and style
 * <Chart5 size={40} color="warning" lx={{ marginTop: 's4' }} />
 *
 * @example
 * // Used within a Button component
 * import { Button } from '@ledgerhq/lumen-ui-rnative';
 *
 * <Button icon={Chart5} size="md">
 *   Click me
 * </Button>
 */
export const Chart5 = createIcon(
  'Chart5',
  <Svg width={24} height={24} fill='currentColor' viewBox='0 0 16 16'>
    <Path
      stroke='currentColor'
      strokeLinecap='round'
      strokeLinejoin='round'
      d='m3.96 10.313 2.562-2.639a.485.485 0 0 1 .712 0l1.082 1.114a.493.493 0 0 0 .713 0l3.012-3.101m-1.345.005h1.344v1.385'
    />
    <Rect
      width={12.899}
      height={11.356}
      x={1.551}
      y={2.322}
      stroke='currentColor'
      rx={1.35}
    />
  </Svg>,
);
