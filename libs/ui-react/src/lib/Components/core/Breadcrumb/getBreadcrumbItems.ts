import type {
  BreadcrumbItemData,
  BreadcrumbLabel,
  GetBreadcrumbItemsOptions,
} from './types';

const toSegments = (path: string): string[] =>
  path.split(/[?#]/, 1)[0].split('/').filter(Boolean);

const decode = (segment: string): string => {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
};

/**
 * Turns the current pathname into the cumulative items of a breadcrumb trail,
 * using the route pattern it matches: `/accounts/:accountId` on
 * `/accounts/42` gives `/accounts` and `/accounts/42`.
 *
 * Labels are keyed by the pattern, not by the URL: a static segment by its
 * text, a dynamic one by its param name. Two params holding the same value
 * never collide, and the label map doesn't depend on the current IDs.
 *
 * Ignores the query string, the hash, and trailing or doubled slashes. Returns
 * no item when the pathname doesn't match the pattern. There is no default
 * root item, so nothing ships untranslated: pass `rootLabel` to add one.
 *
 * @example
 * getBreadcrumbItems({
 *   pattern: '/accounts/:accountId/transactions/:transactionId',
 *   pathname: location.pathname,
 *   rootLabel: t('home'),
 *   labels: {
 *     accounts: t('accounts'),
 *     accountId: ({ accountId }) => getAccountName(accountId),
 *     transactions: t('transactions'),
 *     transactionId: ({ transactionId }) => getTransactionId(transactionId),
 *   },
 * });
 */
export function getBreadcrumbItems<TPattern extends string>({
  pattern,
  pathname,
  rootLabel,
  basePath = '',
  labels = {},
}: GetBreadcrumbItemsOptions<TPattern>): BreadcrumbItemData[] {
  const segments = toSegments(pathname);
  const baseSegments = toSegments(basePath);
  const hasBase =
    baseSegments.length > 0 &&
    baseSegments.every((segment, index) => segments[index] === segment);
  const routeSegments = segments.slice(hasBase ? baseSegments.length : 0);
  const patternSegments = toSegments(pattern);

  // Match the whole route first: a label function may read any param, even
  // one that comes after its own segment.
  const params: Record<string, string> = {};
  if (routeSegments.length !== patternSegments.length) return [];
  for (const [index, patternSegment] of patternSegments.entries()) {
    const segment = decode(routeSegments[index]);
    if (patternSegment.startsWith(':')) {
      params[patternSegment.slice(1)] = segment;
    } else if (patternSegment !== segment) {
      return [];
    }
  }

  let href = hasBase ? `/${baseSegments.join('/')}` : '';
  const items: BreadcrumbItemData[] =
    rootLabel === undefined
      ? []
      : [{ href: href || '/', segment: '', label: rootLabel }];

  for (const [index, patternSegment] of patternSegments.entries()) {
    // The href keeps the raw (still encoded) segment so it stays a valid URL.
    href = `${href}/${routeSegments[index]}`;
    const segment = decode(routeSegments[index]);
    const key = patternSegment.startsWith(':')
      ? patternSegment.slice(1)
      : patternSegment;
    const labelEntry: BreadcrumbLabel | undefined = Object.hasOwn(labels, key)
      ? labels[key]
      : undefined;
    let label: string | null = segment;
    if (typeof labelEntry === 'function') label = labelEntry(params);
    else if (labelEntry !== undefined) label = labelEntry;
    if (label !== null) {
      items.push({ href, segment, label });
    }
  }

  return items;
}
