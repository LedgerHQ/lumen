import type { ComponentPropsWithRef, ReactNode, Ref } from 'react';
import type { WithRenderProp } from '../../../../utils/useRender';

export type BreadcrumbProps = {
  /**
   * The breadcrumb items, as `BreadcrumbItem` elements in path order. Pass them
   * as direct children or as an array (`items.map(…)`).
   */
  children: ReactNode;
  /**
   * The maximum number of items shown. Past it, the middle items collapse into
   * a menu, keeping the first item and the last `maxItems - 1` items visible.
   * Values below 2 are treated as 2. When unset, every item is shown and the
   * trail wraps onto several lines.
   */
  maxItems?: number;
} & ComponentPropsWithRef<'nav'>;

export type BreadcrumbItemState = {
  /**
   * Whether the item is the current page.
   */
  active: boolean;
};

export type BreadcrumbItemProps = {
  /**
   * The label of the item.
   */
  children: ReactNode;
  /**
   * The URL the item links to. Ignored on the active item.
   */
  href?: string;
  /**
   * Whether the item is the current page. The active item renders as plain
   * text with `aria-current="page"` instead of a link.
   * @default true on the last item, false otherwise
   */
  active?: boolean;
  /**
   * The entries of a menu opened from the item, as `MenuLinkItem` elements (or
   * any other menu item). Use it to jump to a sibling page without leaving the
   * trail. The menu opens on hover; a click still follows `href`.
   */
  subItems?: ReactNode;
  /**
   * The rendered element: the link, or the `<span>` of the active item.
   */
  ref?: Ref<HTMLElement>;
} & WithRenderProp<BreadcrumbItemState> &
  Omit<ComponentPropsWithRef<'a'>, 'children' | 'ref'>;

export type BreadcrumbItemData = {
  /**
   * The cumulative path up to and including this segment.
   */
  href: string;
  /**
   * The URL-decoded path segment. Empty for the root item.
   */
  segment: string;
  /**
   * The label to display.
   */
  label: string;
};

export type GetBreadcrumbItemsOptions = {
  /**
   * The label of a leading item that links to the root (or to `basePath`).
   * No root item is added when unset.
   */
  rootLabel?: string;
  /**
   * A path prefix the app is mounted under. When the pathname starts with it
   * (matched on whole segments), it is kept in every `href` but produces no item.
   */
  basePath?: string;
  /**
   * The label of each decoded segment, for example
   * `{ accounts: t('accounts'), [accountId]: accountName }`. Map a segment to
   * `null` to leave it out of the trail. Segments not listed go to `getLabel`.
   */
  labels?: Record<string, string | null>;
  /**
   * Maps a decoded segment missing from `labels` to its label, for segments
   * a static map can't cover. Return `null` to leave the segment out of the
   * trail. Defaults to the decoded segment itself.
   */
  getLabel?: (segment: string, href: string) => string | null;
};
