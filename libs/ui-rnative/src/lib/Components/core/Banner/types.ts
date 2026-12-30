import type { ComponentType, ReactNode } from 'react';
import type { TextProps, ViewProps } from 'react-native';
import type { StyledViewProps } from '../../../../styles';
import type { IconProps } from '../../symbols/Icon';

export type BannerAppearance = 'gray' | 'accent' | 'red' | 'green' | 'yellow';

export type BannerLayout = 'card' | 'bar';

export type BannerProps = {
  /**
   * The color of the banner. It sets the fill and the color of the icon. A color doesn't
   * convey a status on its own: on red, green and yellow, pass an icon and say the status in the text.
   * @default gray
   */
  appearance?: BannerAppearance;
  /**
   * A card sits in the content; a bar spans the screen with its content centered.
   * @default card
   */
  layout?: BannerLayout;
  /**
   * An icon shown at the start of `BannerContent`, colored to match the appearance. No icon when unset.
   */
  icon?: ComponentType<IconProps>;
  /**
   * Shows a close button that calls this function. The app hides the banner.
   */
  onClose?: () => void;
  /**
   * Accessible label of the close button.
   * @default "Close"
   */
  closeAriaLabel?: string;
  /**
   * `BannerContent`, then an optional `BannerTrailing`.
   * @required
   */
  children: ReactNode;
} & Omit<StyledViewProps, 'children'>;

export type BannerContentProps = {
  /**
   * `BannerTitle`, `BannerDescription` and `BannerActions`.
   * @required
   */
  children: ReactNode;
} & Omit<ViewProps, 'children'>;

export type BannerTitleProps = {
  /**
   * The title text.
   * @required
   */
  children: ReactNode;
  /**
   * Maximum number of lines before the text is cut with an ellipsis.
   * `0` means no limit: the text wraps fully.
   * @default 2
   */
  numberOfLines?: number;
} & Omit<TextProps, 'children' | 'numberOfLines'>;

export type BannerDescriptionProps = {
  /**
   * The message. Text is styled for you; other nodes render as they are.
   * @required
   */
  children: ReactNode;
  /**
   * Maximum number of lines before the text is cut with an ellipsis.
   * `0` means no limit: the text wraps fully. Only applies to text children.
   * @default 5 on the card, 2 on the bar
   */
  numberOfLines?: number;
} & Omit<ViewProps, 'children'>;

export type BannerActionsProps = {
  /**
   * Up to two buttons, primary first.
   * @required
   */
  children: ReactNode;
} & Omit<ViewProps, 'children'>;

export type BannerTrailingProps = {
  /**
   * Content placed before the close button, such as a link or the carousel controls.
   * @required
   */
  children: ReactNode;
} & Omit<ViewProps, 'children'>;

export type BannerContextValue = {
  layout: BannerLayout;
  appearance: BannerAppearance;
  icon?: BannerProps['icon'];
};
