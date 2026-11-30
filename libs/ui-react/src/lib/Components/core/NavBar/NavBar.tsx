import { cn } from '@ledgerhq/lumen-design-core/cn';
import { useCommonTranslation } from '../../../../translations';
import { ArrowLeft } from '../../symbols';
import { IconButton } from '../IconButton';
import { CoinCapsule } from './CoinCapsule';
import type {
  NavBarBackButtonProps,
  NavBarCoinCapsuleProps,
  NavBarDescriptionProps,
  NavBarLeadingProps,
  NavBarProps,
  NavBarTitleProps,
  NavBarTrailingProps,
} from './types';

/**
 * A coin capsule component for displaying cryptocurrency information within the NavBar.
 * Shows leading content (e.g., an icon) and ticker symbol in a pill-shaped container.
 *
 * @example
 * import { NavBar, NavBarBackButton, NavBarCoinCapsule, NavBarTrailing } from '@ledgerhq/lumen-ui-react';
 * import { CryptoIcon } from '@ledgerhq/crypto-icons';
 *
 * <NavBarCoinCapsule ticker="BTC" leadingContent={<CryptoIcon ledgerId="bitcoin" ticker="BTC" size={24} />} />
 */
export const NavBarCoinCapsule = ({
  ref,
  ticker,
  leadingContent,
  className,
}: NavBarCoinCapsuleProps) => (
  <div className='flex flex-1 items-center' data-slot='navbar-coin-capsule'>
    <CoinCapsule
      ref={ref}
      ticker={ticker}
      leadingContent={leadingContent}
      className={className}
    />
  </div>
);

/**
 * Back button component for the NavBar. Displays an arrow left icon button.
 *
 * @example
 * <NavBarBackButton onClick={() => navigate(-1)} />
 *
 * // As a link to the parent page
 * <NavBarBackButton render={<RouterLink to="/accounts" />} />
 */
export const NavBarBackButton = ({
  ref,
  onClick,
  'aria-label': ariaLabel,
  className,
  render,
}: NavBarBackButtonProps) => {
  const { t } = useCommonTranslation();

  return (
    <IconButton
      ref={ref}
      appearance='no-background'
      size='sm'
      icon={ArrowLeft}
      onClick={onClick}
      render={render}
      className={cn('shrink-0', className)}
      aria-label={ariaLabel ?? t('components.navBar.goBackAriaLabel')}
      data-slot='navbar-back-button'
    />
  );
};

/**
 * Title component for the NavBar. Displays the navigation title text.
 * Use the `as` prop to control heading semantics and avoid multiple h1s on a page.
 *
 * @example
 * <NavBarTitle>Page Title</NavBarTitle>
 *
 * @example
 * // With custom heading level
 * <NavBarTitle as="h2">Page Title</NavBarTitle>
 */
export const NavBarTitle = ({
  ref,
  children,
  className,
  as: Component = 'h1',
}: NavBarTitleProps) => {
  return (
    <Component
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      className={cn(
        'min-w-0 truncate heading-4-semi-bold text-base',
        className,
      )}
      data-slot='navbar-title'
    >
      {children}
    </Component>
  );
};

/**
 * Description component for the NavBar. Displays descriptive text below the title row.
 * @example
 * <NavBarDescription>Page Description</NavBarDescription
 */
export const NavBarDescription = ({
  ref,
  children,
  className,
  ...props
}: NavBarDescriptionProps) => {
  return (
    <div
      ref={ref}
      className={cn('min-w-0 flex-1 truncate body-1 text-muted', className)}
      {...props}
    >
      {children}
    </div>
  );
};

/**
 * Leading container for the NavBar. Used to group the title and an optional description
 *
 * @example
 * <NavBarLeading>
 *   <NavBarTitle>Page Title</NavBarTitle>
 *   <NavBarDescription>Subtitle text</NavBarDescription>
 * </NavBarLeading>
 */
export const NavBarLeading = ({
  ref,
  children,
  className,
  ...props
}: NavBarLeadingProps) => {
  return (
    <div
      ref={ref}
      className={cn('flex min-w-0 flex-1 items-center gap-16', className)}
      data-slot='navbar-leading'
      {...props}
    >
      {children}
    </div>
  );
};

/**
 * Trailing container for the NavBar. Used to place elements on the right side of the navbar.
 *
 * @example
 * <NavBarTrailing>
 *   <IconButton icon={Settings} aria-label="Settings" />
 * </NavBarTrailing>
 */
export const NavBarTrailing = ({
  ref,
  children,
  className,
  ...props
}: NavBarTrailingProps & {
  ref?: React.Ref<HTMLDivElement>;
}) => {
  return (
    <div
      ref={ref}
      className={cn('ms-auto flex shrink-0 items-center gap-4', className)}
      data-slot='navbar-trailing'
      {...props}
    >
      {children}
    </div>
  );
};

/**
 * A navigation bar component for displaying page headers with optional back button, title, and trailing elements.
 * Uses a composable compound component API where you explicitly nest sub-components to define the layout.
 *
 * @see {@link https://ldls.vercel.app/?path=/docs/react-navbar--docs Guidelines}
 *
 * @warning The `className` prop should only be used for layout adjustments like margins or positioning.
 * Do not use it to modify the navbar's core appearance (colors, padding, etc).
 *
 * @example
 * // Basic NavBar with title
 * import { NavBar, NavBarBackButton, NavBarTitle, NavBarTrailing } from '@ledgerhq/lumen-ui-react';
 *
 * <NavBar>
 *   <NavBarBackButton onClick={() => navigate(-1)} />
 *   <NavBarTitle>Page Title</NavBarTitle>
 *   <NavBarTrailing>
 *     <IconButton icon={Settings} aria-label="Settings" />
 *   </NavBarTrailing>
 * </NavBar>
 *
 * @example
 * // NavBar with NavBarCoinCapsule for crypto assets
 * import { CryptoIcon } from '@ledgerhq/crypto-icons';
 *
 * <NavBar>
 *   <NavBarBackButton onClick={handleBack} />
 *   <NavBarCoinCapsule ticker="BTC" leadingContent={<CryptoIcon ledgerId="bitcoin" ticker="BTC" size={24} />} />
 *   <NavBarTrailing>
 *     <IconButton icon={MoreHorizontal} aria-label="More options" />
 *   </NavBarTrailing>
 * </NavBar>
 */
export const NavBar = ({ ref, children, className, ...props }: NavBarProps) => {
  return (
    <nav
      ref={ref}
      className={cn('flex items-center gap-4', className)}
      data-slot='navbar'
      {...props}
    >
      {children}
    </nav>
  );
};
