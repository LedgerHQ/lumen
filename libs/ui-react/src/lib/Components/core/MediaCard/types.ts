import type {
  ComponentPropsWithRef,
  MouseEventHandler,
  ReactNode,
} from 'react';
import type { RenderProp } from '../../../../utils/useRender';

// A close button can't sit inside a `render` root such as a link: nested
// interactive content is invalid and its click would navigate.
type MediaCardRootProps =
  | {
      /**
       * Callback fired when the close button is pressed.
       */
      onClose?: () => void;
      /**
       * Aria label for the close button.
       */
      closeAriaLabel?: string;
      render?: never;
    }
  | {
      onClose?: never;
      closeAriaLabel?: never;
      /**
       * Replaces the rendered element, e.g. a router link. Not available with
       * `onClose`.
       * @example render={<RouterLink to='/earn' />}
       */
      render?: RenderProp;
    };

export type MediaCardProps = {
  /**
   * The source URL for the background image.
   */
  imageUrl: string;
  /**
   * The card content — typically a `MediaCardTitle` and optional
   * leading content such as tags or icons.
   */
  children: ReactNode;
  /**
   * Callback fired when the card is pressed.
   */
  onClick?: MouseEventHandler<HTMLDivElement>;
  /**
   * Additional CSS classes for the card.
   */
  className?: string;
} & MediaCardRootProps &
  Omit<ComponentPropsWithRef<'div'>, 'onClick'>;

export type MediaCardTitleProps = ComponentPropsWithRef<'div'>;
