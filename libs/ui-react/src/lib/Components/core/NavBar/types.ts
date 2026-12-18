import type { ComponentPropsWithRef, ReactNode } from 'react';
import type { WithRenderProp } from '../../../../utils/useRender';

export type NavBarProps = {
  /**
   * The children of the NavBar, typically NavBarBackButton, NavBarTitle, NavBarTrailing, or NavBarCoinCapsule components.
   */
  children?: ReactNode;
  /**
   * Additional custom CSS classes to apply. Do not use this prop to modify the component's core appearance.
   */
  className?: string;
} & Omit<ComponentPropsWithRef<'nav'>, 'children' | 'className'>;

export type NavBarBackButtonProps = {
  /**
   * Callback function when the back button is clicked.
   */
  onClick?: () => void;
  /**
   * Accessible label for the back button.
   * @default "Go back"
   */
  'aria-label'?: string;
  /**
   * Additional custom CSS classes to apply.
   */
  className?: string;
} & WithRenderProp &
  ComponentPropsWithRef<'button'>;

export type NavBarDescriptionProps = {
  /**
   * The description text to display.
   */
  children: ReactNode;
  /**
   * Additional custom CSS classes to apply.
   */
  className?: string;
} & ComponentPropsWithRef<'div'>;

export type NavBarTitleProps = {
  /**
   * The title text to display.
   */
  children: ReactNode;
  /**
   * The HTML element to render as.
   * Use this to control heading semantics and avoid multiple h1s on a page.
   * @default 'h1'
   */
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'div' | 'span';
  /**
   * Additional custom CSS classes to apply.
   */
  className?: string;
} & ComponentPropsWithRef<'h1'>;

export type NavBarLeadingProps = {
  /**
   * The leading content, typically NavBarTitle and optionally NavBarDescription.
   */
  children: ReactNode;
  /**
   * Additional custom CSS classes to apply.
   */
  className?: string;
} & ComponentPropsWithRef<'div'>;

export type NavBarTrailingProps = {
  /**
   * The trailing content, typically IconButton components.
   */
  children: ReactNode;
  /**
   * Additional custom CSS classes to apply.
   */
  className?: string;
} & ComponentPropsWithRef<'div'>;

/**
 * @internal
 * Props for the internal CoinCapsule component.
 */
export type CoinCapsuleProps = {
  /**
   * The cryptocurrency ticker symbol to display (e.g., "BTC", "ETH").
   */
  ticker: string;
  /**
   * The leading content, typically a crypto coin icon.
   */
  leadingContent: ReactNode;
  /**
   * Additional custom CSS classes to apply.
   */
  className?: string;
} & ComponentPropsWithRef<'div'>;

/**
 * Props for the NavBarCoinCapsule component.
 */
export type NavBarCoinCapsuleProps = CoinCapsuleProps;
