import type { ComponentPropsWithRef, ReactNode, Ref } from 'react';
import type { WithRenderProp } from '../../../../utils/useRender';
import type { MenuLinkItemProps } from '../Menu/types';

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
   * The entries of a menu opened from the item, to jump to a sibling page
   * without leaving the trail. The menu opens on hover; a click still follows
   * `href`.
   */
  subItems?: BreadcrumbSubItem[];
  /**
   * The rendered element: the link, or the `<span>` of the active item.
   */
  ref?: Ref<HTMLElement>;
} & WithRenderProp<BreadcrumbItemState> &
  Omit<ComponentPropsWithRef<'a'>, 'children' | 'ref'>;

export type BreadcrumbSubItem = {
  /**
   * The label of the menu entry.
   */
  label: ReactNode;
  /**
   * The URL the entry links to.
   */
  href?: string;
  /**
   * Replaces the rendered `<a>`, for example with a router link.
   *
   * @example render={<RouterLink to='/accounts/eth' />}
   */
  render?: MenuLinkItemProps['render'];
};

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

/**
 * The names of the `:param` segments of a route pattern.
 */
export type BreadcrumbPatternParams<TPattern extends string> =
  TPattern extends `${string}:${infer Param}/${infer Rest}`
    ? Param | BreadcrumbPatternParams<`/${Rest}`>
    : TPattern extends `${string}:${infer Param}`
      ? Param
      : never;

/**
 * A segment's label, or a function of the decoded route params that returns
 * it. `null` leaves the segment out of the trail.
 */
export type BreadcrumbLabel<TParam extends string = string> =
  | string
  | null
  | ((params: Record<TParam, string>) => string | null);

export type GetBreadcrumbItemsOptions<TPattern extends string = string> = {
  /**
   * The route pattern the pathname matches, with `:name` for each dynamic
   * segment, for example `/accounts/:accountId`. Relative to `basePath`.
   */
  pattern: TPattern;
  /**
   * The current pathname. It must match `pattern` segment by segment;
   * otherwise no item is returned.
   */
  pathname: string;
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
   * The label of each segment, keyed by the static segment (`accounts`) or by
   * the param name (`accountId`). Segments not listed show their decoded value.
   *
   * @example
   * { accounts: t('accounts'), accountId: ({ accountId }) => getAccountName(accountId) }
   */
  labels?: Partial<
    Record<string, BreadcrumbLabel<BreadcrumbPatternParams<TPattern>>>
  >;
};
