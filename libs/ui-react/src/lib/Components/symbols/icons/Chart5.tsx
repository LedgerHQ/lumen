import createIcon from '../Icon/createIcon';

/**
 * Chart5 icon component.
 *
 * This icon component is automatically generated from SVG files and uses the createIcon utility
 * to create a consistent icon interface. It supports all standard SVG props and additional
 * size variants defined in the Icon component.
 *
 * @see {@link https://lumen-storybook-react.ledger.com/?path=/story/react-icon--base&args=name:Chart5 Storybook}
 *
 * @component
 * @param {16 | 20 | 24 | 40 | 48 | 56} [size=24] - The size of the icon in pixels.
 * @param {string} [className] - Additional CSS classes to apply to the icon.
 * @param {React.SVGProps<SVGSVGElement>} [...props] - All standard SVG element props.
 *
 * @example
 * // Basic usage with default size (24px)
 * import { Chart5 } from '@ledgerhq/lumen-ui-react/symbols';
 *
 * <Chart5 />
 *
 * @example
 * // With custom size and className
 * <Chart5 size={40} className="text-warning" />
 */
export const Chart5 = createIcon(
  'Chart5',
  <svg
    xmlns='http://www.w3.org/2000/svg'
    width='1em'
    height='1em'
    fill='currentColor'
    viewBox='0 0 16 16'
  >
    <path
      stroke='currentColor'
      strokeLinecap='round'
      strokeLinejoin='round'
      d='m3.96 10.313 2.562-2.639a.485.485 0 0 1 .712 0l1.082 1.114a.493.493 0 0 0 .713 0l3.012-3.101m-1.345.005h1.344v1.385'
    />
    <rect
      width={12.899}
      height={11.356}
      x={1.551}
      y={2.322}
      stroke='currentColor'
      rx={1.35}
    />
  </svg>,
);
