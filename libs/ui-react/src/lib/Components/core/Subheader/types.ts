import type {
  ComponentPropsWithRef,
  HTMLAttributes,
  ReactNode,
  Ref,
} from 'react';
import type { InteractiveIconProps } from '../InteractiveIcon';

export type SubheaderProps = {
  /**
   * The children of the subheader, which should include SubheaderRow, SubheaderTitle, SubheaderDescription, etc.
   */
  children?: ReactNode;
} & Omit<ComponentPropsWithRef<'div'>, 'children'>;

export type SubheaderRowProps = {
  /**
   * The children of the subheader row.
   */
  children: ReactNode;
  /**
   * Optional click handler to make the row interactive.
   */
  onClick?: () => void;
} & Omit<HTMLAttributes<HTMLElement>, 'children' | 'onClick'> & {
    ref?: Ref<HTMLElement>;
  };

export type SubheaderTitleProps = {
  /**
   * The title text of the subheader.
   */
  children: string;
  /**
   * The HTML element to render as.
   * Use this to control heading semantics and avoid multiple h2s on a page.
   * @default 'h2'
   */
  as?: keyof Pick<
    HTMLElementTagNameMap,
    'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'div' | 'span'
  >;
} & Omit<HTMLAttributes<HTMLElement>, 'children'> & {
    ref?: Ref<HTMLElement>;
  };

export type SubheaderCountProps = {
  /**
   * The count value to display.
   */
  value: number;
  /**
   * Optional formatter function to customize the display.
   * Defaults to (n) => `(${n})`
   */
  format?: (value: number) => string;
} & Omit<ComponentPropsWithRef<'span'>, 'children'>;

export type SubheaderInfoProps = Omit<
  InteractiveIconProps,
  'icon' | 'size' | 'iconType'
> & {
  /**
   * The visual style of the icon button.
   * Defaults to 'stroked'.
   */
  iconType?: 'filled' | 'stroked';
};

export type SubheaderDescriptionProps = {
  /**
   * The description text to display below the title row.
   */
  children: ReactNode;
} & Omit<ComponentPropsWithRef<'p'>, 'children'>;

export type SubheaderShowMoreProps = Omit<
  ComponentPropsWithRef<'span'>,
  'children'
>;
