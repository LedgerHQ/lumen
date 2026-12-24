import createIcon from '../Icon/createIcon';

/**
 * CompassFill icon component.
 *
 * This icon component is automatically generated from SVG files and uses the createIcon utility
 * to create a consistent icon interface. It supports all standard SVG props and additional
 * size variants defined in the Icon component.
 *
 * @see {@link https://lumen-storybook-react.ledger.com/?path=/story/react-icon--base&args=name:CompassFill Storybook}
 *
 * @component
 * @param {16 | 20 | 24 | 40 | 48 | 56} [size=24] - The size of the icon in pixels.
 * @param {string} [className] - Additional CSS classes to apply to the icon.
 * @param {React.SVGProps<SVGSVGElement>} [...props] - All standard SVG element props.
 *
 * @example
 * // Basic usage with default size (24px)
 * import { CompassFill } from '@ledgerhq/lumen-ui-react/symbols';
 *
 * <CompassFill />
 *
 * @example
 * // With custom size and className
 * <CompassFill size={40} className="text-warning" />
 */
export const CompassFill = createIcon(
  'CompassFill',
  <svg
    xmlns='http://www.w3.org/2000/svg'
    width='1em'
    height='1em'
    fill='currentColor'
    viewBox='0 0 16 16'
  >
    <path
      fill='currentColor'
      d='m8.283 9.187-2.03.546.54-2.017zM9.207 8.272 7.715 6.8l2.032-.55z'
    />
    <path
      fill='currentColor'
      fillRule='evenodd'
      d='M7.997 1.338a6.65 6.65 0 1 1-.001 13.3 6.65 6.65 0 0 1 .001-13.3m2.67 3.338a.7.7 0 0 0-.17.025v-.002L6.281 5.84v.002a.65.65 0 0 0-.456.457h-.002l-1.119 4.185h.002a.65.65 0 0 0 .626.818.7.7 0 0 0 .167-.025l.001.003 4.215-1.134-.001-.003a.65.65 0 0 0 .457-.458l.003.001 1.12-4.193-.003-.001a.7.7 0 0 0 .024-.166.65.65 0 0 0-.65-.65'
      clipRule='evenodd'
    />
  </svg>,
);
