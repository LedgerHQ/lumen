import createIcon from '../Icon/createIcon';

/**
 * WalletFill icon component.
 *
 * This icon component is automatically generated from SVG files and uses the createIcon utility
 * to create a consistent icon interface. It supports all standard SVG props and additional
 * size variants defined in the Icon component.
 *
 * @see {@link https://lumen-storybook-react.ledger.com/?path=/story/react-icon--base&args=name:WalletFill Storybook}
 *
 * @component
 * @param {16 | 20 | 24 | 40 | 48 | 56} [size=24] - The size of the icon in pixels.
 * @param {string} [className] - Additional CSS classes to apply to the icon.
 * @param {React.SVGProps<SVGSVGElement>} [...props] - All standard SVG element props.
 *
 * @example
 * // Basic usage with default size (24px)
 * import { WalletFill } from '@ledgerhq/lumen-ui-react/symbols';
 *
 * <WalletFill />
 *
 * @example
 * // With custom size and className
 * <WalletFill size={40} className="text-warning" />
 */
export const WalletFill = createIcon(
  'WalletFill',
  <svg
    xmlns='http://www.w3.org/2000/svg'
    width='1em'
    height='1em'
    fill='currentColor'
    viewBox='0 0 16 16'
  >
    <path
      fill='currentColor'
      fillRule='evenodd'
      d='M11.333 1.683a.65.65 0 0 1 0 1.3H3a.351.351 0 0 0-.248.598.35.35 0 0 0 .248.102h9.666c1.096 0 1.984.888 1.984 1.984v6.667a1.983 1.983 0 0 1-1.984 1.982H3.333a1.983 1.983 0 0 1-1.983-1.982v-8.35c0-.072.025-.137.066-.188A1.65 1.65 0 0 1 3 1.683zm-.273 6.46a.85.85 0 1 0 0 1.7.85.85 0 0 0 0-1.7'
      clipRule='evenodd'
    />
  </svg>,
);
