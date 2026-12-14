import type { Density } from '@ledgerhq/lumen-utils-shared';
import type {
  ComponentPropsWithRef,
  ComponentType,
  HTMLAttributes,
  MouseEventHandler,
  ReactNode,
  Ref,
} from 'react';
import type { RenderProp } from '../../../../utils/useRender';
import type { IconSize } from '../../symbols/Icon';

export type SideBarValue = string;

export type SideBarAppearance = 'surface' | 'transparent';

export type SideBarCollapseMode = 'rail' | 'hidden';

export type SideBarWidth = 208 | 256 | (number & {});

/**
 * Context value for passing state to SideBar sub-components
 */
export type SideBarContextValue = {
  /**
   * Whether the sidebar is collapsed.
   */
  collapsed: boolean;
  /**
   * Whether the sidebar is collapsed to its icon rail. False when collapsed in `hidden` mode.
   */
  rail: boolean;
  /**
   * What the sidebar becomes when collapsed.
   */
  collapseMode: SideBarCollapseMode;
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
  /**
   * Row height and spacing of the sidebar content.
   */
  density: Density;
  /**
   * Whether a group (sub-menu or section) is open.
   */
  isExpanded: (value: string) => boolean;
  /**
   * Opens or closes a group.
   */
  setGroupExpanded: (value: string, open: boolean) => void;
  /**
   * Records the parent of a group, for one-open-at-a-time levels.
   */
  registerGroup: (value: string, parent: string | null) => void;
};

/**
 * Props for the SideBar root component
 */
export type SideBarProps<T extends SideBarValue = SideBarValue> = {
  /**
   * Background of the sidebar.
   * @default surface
   */
  appearance?: SideBarAppearance;
  /**
   * Width of the expanded sidebar, in pixels. 208 suits app navigation, 256 documentation. The collapsed rail keeps its own width.
   * @default 208
   */
  width?: SideBarWidth;
  /**
   * Row height, padding and space between rows. Use `compact` for dense navigation such as documentation.
   * @default expanded
   */
  density?: Density;
  /**
   * What the sidebar becomes when collapsed: an icon rail, or nothing. When hidden, reopen it from a button outside the sidebar.
   * @default rail
   */
  collapseMode?: SideBarCollapseMode;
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
   * Values of the open groups (items with a `SideBarSubMenu`, and sections).
   * When provided, the open groups are controlled.
   */
  expanded?: T[];
  /**
   * Groups open on first render, for uncontrolled mode.
   */
  defaultExpanded?: T[];
  /**
   * Callback fired when a group opens or closes.
   */
  onExpandedChange?: (expanded: T[]) => void;
  /**
   * Whether several groups of the same level can be open at once. When `false`, opening a group closes its siblings.
   * @default true
   */
  multiple?: boolean;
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
 * Props for the SideBarHeader component
 */
export type SideBarHeaderProps = {
  /**
   * Tools pinned above the items, such as a SearchInput, a SideBarCollapseToggle or a Divider.
   */
  children: ReactNode;
} & ComponentPropsWithRef<'div'>;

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
  icon?: ComponentType<{ size?: IconSize; className?: string }>;
  /**
   * The icon component to display when the item is active. Falls back to `icon`.
   */
  activeIcon?: ComponentType<{ size?: IconSize; className?: string }>;
  /**
   * Content rendered in the icon slot, such as a `DotIndicator`. Takes precedence over `icon`.
   */
  leadingContent?: ReactNode;
  /**
   * Optional label next to the icon when expanded. Can be a string or a ReactNode (e.g., with Tag).
   * When omitted, only the icon is shown. When collapsed, use `tooltipContent` for tooltip content.
   */
  label?: ReactNode;
  /**
   * Content at the end of the row, such as a Tag, a count or a keyboard shortcut. Hidden when the sidebar is collapsed.
   */
  trailingContent?: ReactNode;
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
   * Optional click handler, attached to the interactive element. Called before `onActiveChange`.
   * Use this for analytics tracking, custom navigation, or side effects.
   */
  onClick?: MouseEventHandler<HTMLElement>;
  /**
   * Replaces the interactive element (a `<button>` by default), for example with a router link.
   * The item keeps rendering its own icon, label and trailing content inside it.
   *
   * @example
   * <SideBarItem value='install' label='Install' render={<NextLink href='/docs/install' />} />
   */
  render?: RenderProp;
  /**
   * A `SideBarSubMenu` with nested items. Makes the item a group with an open/close chevron.
   * Clicking the label also opens the group.
   */
  children?: ReactNode;
  /**
   * Additional CSS classes for the item root.
   */
  className?: string;
} & Omit<ComponentPropsWithRef<'div'>, 'children' | 'onClick'>;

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

/**
 * Props for the SideBarSubMenu component
 */
export type SideBarSubMenuProps = {
  /**
   * The nested items (SideBarItem components).
   */
  children: ReactNode;
  /**
   * Additional CSS classes for the list of nested items.
   */
  className?: string;
} & ComponentPropsWithRef<'div'>;

/**
 * Props for the SideBarSection component
 */
export type SideBarSectionProps<T extends SideBarValue = SideBarValue> = {
  /**
   * Unique identifier of the section, used in the root `expanded` list.
   */
  value: T;
  /**
   * Whether the title opens and closes the section. When `false`, the section is always open.
   * @default true
   */
  collapsible?: boolean;
  /**
   * The section parts: SideBarSectionHeader and SideBarSectionContent.
   */
  children: ReactNode;
  /**
   * Additional CSS classes for the section.
   */
  className?: string;
} & ComponentPropsWithRef<'div'>;

/**
 * Props for the SideBarSectionHeader component
 */
export type SideBarSectionHeaderProps = {
  /**
   * SideBarSectionTitle, and optionally SideBarSectionTrailing.
   */
  children: ReactNode;
  /**
   * Additional CSS classes for the header row.
   */
  className?: string;
} & ComponentPropsWithRef<'div'>;

/**
 * Props for the SideBarSectionTitle component
 */
export type SideBarSectionTitleProps = {
  /**
   * The section title.
   */
  children: ReactNode;
  /**
   * Additional CSS classes for the title.
   */
  className?: string;
  ref?: Ref<HTMLElement>;
} & Omit<HTMLAttributes<HTMLElement>, 'children'>;

/**
 * Props for the SideBarSectionTrailing component
 */
export type SideBarSectionTrailingProps = {
  /**
   * An action shown at the end of the header, such as an InteractiveIcon.
   */
  children: ReactNode;
  /**
   * Additional CSS classes for the trailing container.
   */
  className?: string;
} & ComponentPropsWithRef<'div'>;

/**
 * Props for the SideBarSectionContent component
 */
export type SideBarSectionContentProps = {
  /**
   * The items of the section (SideBarItem components).
   */
  children: ReactNode;
  /**
   * Additional CSS classes for the list of items.
   */
  className?: string;
} & ComponentPropsWithRef<'div'>;
