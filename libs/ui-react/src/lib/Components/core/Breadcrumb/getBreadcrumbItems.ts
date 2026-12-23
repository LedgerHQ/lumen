import type {
  BreadcrumbItemData,
  BreadcrumbLabel,
  GetBreadcrumbItemsOptions,
} from './types';

/**
 * Turns a route pattern and its params into the cumulative items of a
 * breadcrumb trail: `/accounts/:accountId` with `{ accountId: '42' }` gives
 * `/accounts` and `/accounts/42`.
 *
 * Labels are keyed by the pattern, not by the URL: a static segment by its
 * text, a dynamic one by its param name. Two params holding the same value
 * never collide, and the label map doesn't depend on the current IDs.
 *
 * @example
 * const { accountId, transactionId } = useParams();
 * getBreadcrumbItems('/accounts/:accountId/transactions/:transactionId', {
 *   params: { accountId, transactionId },
 *   labels: {
 *     accounts: t('accounts'),
 *     accountId: ({ accountId }) => getAccountName(accountId),
 *     transactions: t('transactions'),
 *     transactionId: ({ transactionId }) => getTransactionId(transactionId),
 *   },
 * });
 */
export function getBreadcrumbItems<TPattern extends string>(
  pattern: TPattern,
  { params, labels = {} }: GetBreadcrumbItemsOptions<TPattern> = {},
): BreadcrumbItemData[] {
  const values: Record<string, string | undefined> = params ?? {};
  // Label functions see every param as defined: their own segment's param
  // always is, since the trail stops at the first missing one.
  const resolvedParams = values as Record<string, string>;
  const items: BreadcrumbItemData[] = [];
  let href = '';

  for (const segment of pattern.split('/').filter(Boolean)) {
    const isParam = segment.startsWith(':');
    const key = isParam ? segment.slice(1) : segment;
    const value = isParam ? values[key] : segment;
    if (value === undefined) break;
    href = `${href}/${encodeURIComponent(value)}`;

    const entry: BreadcrumbLabel | undefined = Object.hasOwn(labels, key)
      ? labels[key]
      : undefined;
    const label = typeof entry === 'function' ? entry(resolvedParams) : entry;
    if (label !== null) {
      items.push({ href, label: label ?? value });
    }
  }

  return items;
}
