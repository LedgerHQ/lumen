import type { ComponentPropsWithRef, ComponentType, ReactNode } from 'react';
import type { NumberOfLines } from '../../../../utils/getNumberOfLinesClass/getNumberOfLinesClass';
import type { WithRenderProp } from '../../../../utils/useRender';
import type { IconSize } from '../../symbols/Icon';

export type BannerAppearance = 'gray' | 'accent' | 'red' | 'green' | 'yellow';

export type BannerLayout = 'inline' | 'global';

type BannerSharedProps = {
  /**
   * The color of the banner. It sets the fill and the color of the icon. A color doesn't
   * convey a status on its own: on red, green and yellow, pass an icon and say the status in the text.
   * @default gray
   */
  appearance?: BannerAppearance;
  /**
   * An icon shown at the start of `BannerContent`, colored to match the appearance. No icon when unset.
   */
  icon?: ComponentType<{ size?: IconSize; className?: string }>;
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
} & Omit<ComponentPropsWithRef<'section'>, 'children' | 'title'>;

type BannerInlineProps = {
  /**
   * `inline` sits in the content; `global` spans the page with its content centered.
   * @default inline
   */
  layout?: 'inline';
};

type BannerGlobalProps = {
  layout: 'global';
  /**
   * Names the global banner, which renders a region landmark.
   * @required
   */
  'aria-label': string;
};

export type BannerProps = BannerSharedProps &
  (BannerInlineProps | BannerGlobalProps);

export type BannerContentProps = {
  /**
   * `BannerTitle`, `BannerDescription` and `BannerActions`.
   * @required
   */
  children: ReactNode;
} & Omit<ComponentPropsWithRef<'div'>, 'children'>;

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
  numberOfLines?: NumberOfLines;
} & WithRenderProp &
  Omit<ComponentPropsWithRef<'h3'>, 'children'>;

export type BannerDescriptionProps = {
  /**
   * The message.
   * @required
   */
  children: ReactNode;
  /**
   * Maximum number of lines before the text is cut with an ellipsis.
   * `0` means no limit: the text wraps fully.
   * @default 5 on `inline`, 2 on `global`
   */
  numberOfLines?: NumberOfLines;
} & Omit<ComponentPropsWithRef<'div'>, 'children'>;

export type BannerActionsProps = {
  /**
   * Up to two actions, buttons or links, primary first.
   * @required
   */
  children: ReactNode;
} & Omit<ComponentPropsWithRef<'div'>, 'children'>;

export type BannerTrailingProps = {
  /**
   * Content placed before the close button, such as a link or the carousel controls.
   * @required
   */
  children: ReactNode;
} & Omit<ComponentPropsWithRef<'div'>, 'children'>;

export type BannerContextValue = {
  layout: BannerLayout;
  appearance: BannerAppearance;
  icon?: BannerProps['icon'];
};
