import type {
  ComponentPropsWithRef,
  ComponentType,
  MouseEventHandler,
  ReactNode,
} from 'react';
import type { WithRenderProp } from '../../../../utils/useRender';
import type { IconSize } from '../../symbols/Icon';

export type SideBarValue = string;

/**
 * Context value for passing state to SideBar sub-components
 */
export type SideBarContextValue = {
  /**
   * Whether the sidebar is collapsed.
   */
  collapsed: boolean;
  /**
   * Function to update the collapsed state.
   */
  setCollapsed: (value: boolean) => void;
  /**
   * The value of the currently active item.
   */
  active: string;
  /**
   * Function to update the active item.
   */
  onActiveChange: (value: string) => void;
};

/**
 * Props for the SideBar root component
 */
export type SideBarProps<T extends SideBarValue = SideBarValue> = {
  /**
   * Controlled collapsed state. When provided, the component becomes controlled.
   */
  collapsed?: boolean;
  /**
   * Default collapsed state for uncontrolled mode.
   * @default false
   */
  defaultCollapsed?: boolean;
  /**
   * Callback fired when the collapsed state changes.
   */
  onCollapsedChange?: (collapsed: boolean) => void;
  /**
   * The value of the currently active item.
   * When provided, the component becomes controlled for selection.
   */
  active?: T;
  /**
   * Default active item value for uncontrolled mode.
   */
  defaultActive?: T;
  /**
   * Callback fired when the active item changes.
   */
  onActiveChange?: (value: T) => void;
  /**
   * The children of the sidebar (SideBarLeading, SideBarTrailing).
   */
  children: ReactNode;
  /**
   * Additional CSS classes for the sidebar container.
   */
  className?: string;
} & Omit<ComponentPropsWithRef<'aside'>, 'children'>;

/**
 * Props for the SideBarLeading component (top section)
 */
export type SideBarLeadingProps = {
  /**
   * The content of the leading section (typically SideBarItem components).
   */
  children: ReactNode;
  /**
   * Additional CSS classes for the leading container.
   */
  className?: string;
} & ComponentPropsWithRef<'div'>;

/**
 * Props for the SideBarTrailing component (bottom section)
 */
export type SideBarTrailingProps = {
  /**
   * The content of the trailing section (typically SideBarItem components).
   */
  children?: ReactNode;
  /**
   * Additional CSS classes for the trailing container.
   */
  className?: string;
} & ComponentPropsWithRef<'div'>;

/**
 * Props for the SideBarItem component
 */
export type SideBarItemProps<T extends SideBarValue = SideBarValue> = {
  /**
   * Unique identifier for this item. Used to determine which item is active.
   */
  value: T;
  /**
   * The icon component to display when inactive.
   */
  icon: ComponentType<{ size?: IconSize; className?: string }>;
  /**
   * The icon component to display when the item is active.
   */
  activeIcon: ComponentType<{ size?: IconSize; className?: string }>;
  /**
   * Optional label next to the icon when expanded. Can be a string or a ReactNode (e.g., with Tag).
   * When omitted, only the icon is shown. When collapsed, use `tooltipContent` for tooltip content.
   */
  label?: ReactNode;
  /**
   * Content shown in the tooltip when collapsed. Can be a string or ReactNode.
   * If not provided and `label` is set, `label` is used.
   */
  tooltipContent?: ReactNode;
  /**
   * Whether the item is disabled.
   * @default false
   */
  disabled?: boolean;
  /**
   * Optional click handler. Called before `onActiveChange`.
   * Use this for analytics tracking, custom navigation, or side effects.
   */
  onClick?: MouseEventHandler<HTMLButtonElement>;
  /**
   * Additional CSS classes for the item.
   */
  className?: string;
} & WithRenderProp &
  Omit<ComponentPropsWithRef<'button'>, 'children' | 'onClick'>;

/**
 * Internal props for the collapse toggle component
 */
export type SideBarCollapseToggleProps = {
  /**
   * Content shown in the tooltip when collapsed. Can be a string or ReactNode.
   * If not provided, defaults to the `components.sideBar.collapseAriaLabel` translation key.
   */
  tooltipContent?: ReactNode;
  /**
   * Additional CSS classes for the toggle.
   */
  className?: string;
} & Omit<ComponentPropsWithRef<'button'>, 'onClick' | 'children'>;
