import type { Density, Priority } from '@ledgerhq/lumen-utils-shared';
import type {
  ComponentPropsWithRef,
  MouseEventHandler,
  ReactNode,
} from 'react';
import type { WithRenderProp } from '../../../../utils/useRender';

/**
 * Props for the ListItem root component
 */
export type ListItemProps = {
  /**
   * The content of the list item (ListItemLeading, ListItemTrailing)
   */
  children: ReactNode;
  /**
   * The density of the list item.
   * @default 'expanded'
   */
  density?: Density;
  /**
   * The parts which are protected from shrinking and truncation when horizontal space is limited.
   * @default 'end'
   */
  priority?: Priority;
  /**
   * custom classname
   */
  className?: string;
  /**
   * Whether the list item is disabled.
   */
  disabled?: boolean;
  /**
   * Whether the list item is in an active/selected state.
   * @default false
   */
  active?: boolean;
  /**
   * Callback function when the list item is pressed.
   */
  onClick?: MouseEventHandler<HTMLDivElement>;
} & WithRenderProp<{ disabled: boolean; active: boolean }> &
  Omit<ComponentPropsWithRef<'div'>, 'children'>;

/**
 * Props for the ListItemLeading component
 */
export type ListItemLeadingProps = {
  /**
   * The content of the leading area (visual element + ListItemContent)
   */
  children: ReactNode;
  /**
   * custom classname
   */
  className?: string;
} & ComponentPropsWithRef<'div'>;

/**
 * Props for the ListItemContent component
 */
export type ListItemContentProps = {
  /**
   * The content (ListItemTitle, ListItemDescription)
   */
  children: ReactNode;
  /**
   * custom classname
   */
  className?: string;
} & ComponentPropsWithRef<'div'>;

/**
 * Props for the ListItemContentRow component
 */
export type ListItemContentRowProps = {
  /**
   * The row content (ListItemTitle or ListItemDescription alongside inline elements like Tag)
   */
  children: ReactNode;
  /**
   * custom classname
   */
  className?: string;
} & ComponentPropsWithRef<'div'>;

/**
 * Props for the ListItemTitle component
 */
export type ListItemTitleProps = {
  /**
   * The title text or custom content
   */
  children: ReactNode;
  /**
   * custom classname
   */
  className?: string;
} & ComponentPropsWithRef<'div'>;

/**
 * Props for the ListItemDescription component
 */
export type ListItemDescriptionProps = {
  /**
   * The description text or custom content
   */
  children: ReactNode;
  /**
   * custom classname
   */
  className?: string;
} & ComponentPropsWithRef<'div'>;

/**
 * Props for the ListItemTrailing component
 */
export type ListItemTrailingProps = {
  /**
   * The trailing content (icons, switches, values, etc.)
   */
  children: ReactNode;
  /**
   * custom classname
   */
  className?: string;
} & ComponentPropsWithRef<'div'>;
