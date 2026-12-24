import createIcon from '../Icon/createIcon';

/**
 * Shapes icon component.
 *
 * This icon component is automatically generated from SVG files and uses the createIcon utility
 * to create a consistent icon interface. It supports all standard SVG props and additional
 * size variants defined in the Icon component.
 *
 * @see {@link https://lumen-storybook-react.ledger.com/?path=/story/react-icon--base&args=name:Shapes Storybook}
 *
 * @component
 * @param {16 | 20 | 24 | 40 | 48 | 56} [size=24] - The size of the icon in pixels.
 * @param {string} [className] - Additional CSS classes to apply to the icon.
 * @param {React.SVGProps<SVGSVGElement>} [...props] - All standard SVG element props.
 *
 * @example
 * // Basic usage with default size (24px)
 * import { Shapes } from '@ledgerhq/lumen-ui-react/symbols';
 *
 * <Shapes />
 *
 * @example
 * // With custom size and className
 * <Shapes size={40} className="text-warning" />
 */
export const Shapes = createIcon(
  'Shapes',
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
      d='M5.15 11.384h.988a.773.773 0 0 0 .773-.773v-.988a.773.773 0 0 0-.773-.773H5.15a.773.773 0 0 0-.773.773v.988c0 .427.346.773.773.773m6.563-1.266a1.417 1.417 0 1 1-2.833 0 1.417 1.417 0 0 1 2.833 0M7.737 4.562l-1.085 1.88a.367.367 0 0 0 .317.55h2.17a.367.367 0 0 0 .318-.55l-1.085-1.88a.367.367 0 0 0-.635 0m-2.406 9.44h5.338a3.333 3.333 0 0 0 3.334-3.333V5.331a3.333 3.333 0 0 0-3.334-3.333H5.331A3.333 3.333 0 0 0 1.998 5.33v5.338a3.333 3.333 0 0 0 3.333 3.334'
    />
  </svg>,
);
