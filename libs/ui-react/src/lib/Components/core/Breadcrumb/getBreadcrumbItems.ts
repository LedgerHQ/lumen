import type { BreadcrumbItemData, GetBreadcrumbItemsOptions } from './types';

const toSegments = (path: string): string[] =>
  path.split(/[?#]/, 1)[0].split('/').filter(Boolean);

/**
 * Turns a pathname into the cumulative items of a breadcrumb trail:
 * `/a/b/c` gives `/a`, `/a/b` and `/a/b/c`.
 *
 * Ignores the query string, the hash, and trailing or doubled slashes. Labels
 * default to the URL-decoded segment; pass `labels` to translate slugs and
 * IDs, or to skip a segment. There is no default root item, so nothing ships
 * untranslated: pass `rootLabel` to add one.
 *
 * @example
 * getBreadcrumbItems('/app/accounts/42', {
 *   basePath: '/app',
 *   rootLabel: t('home'),
 *   labels: { accounts: t('accounts'), 42: accountName },
 * });
 * // [
 * //   { href: '/app', segment: '', label: 'Home' },
 * //   { href: '/app/accounts', segment: 'accounts', label: 'Accounts' },
 * //   { href: '/app/accounts/42', segment: '42', label: 'Main account' },
 * // ]
 */
export function getBreadcrumbItems(
  pathname: string,
  {
    rootLabel,
    basePath = '',
    labels = {},
    getLabel = (segment) => segment,
  }: GetBreadcrumbItemsOptions = {},
): BreadcrumbItemData[] {
  const segments = toSegments(pathname);
  const baseSegments = toSegments(basePath);
  const hasBase =
    baseSegments.length > 0 &&
    baseSegments.every((segment, index) => segments[index] === segment);

  let href = hasBase ? `/${baseSegments.join('/')}` : '';
  const items: BreadcrumbItemData[] =
    rootLabel === undefined
      ? []
      : [{ href: href || '/', segment: '', label: rootLabel }];

  for (const rawSegment of segments.slice(hasBase ? baseSegments.length : 0)) {
    // The href keeps the raw (still encoded) segment so it stays a valid URL.
    href = `${href}/${rawSegment}`;
    let segment = rawSegment;
    try {
      segment = decodeURIComponent(rawSegment);
    } catch {
      /* show malformed escape */
    }
    const label = Object.hasOwn(labels, segment)
      ? labels[segment]
      : getLabel(segment, href);
    if (label !== null) {
      items.push({ href, segment, label });
    }
  }

  return items;
}
