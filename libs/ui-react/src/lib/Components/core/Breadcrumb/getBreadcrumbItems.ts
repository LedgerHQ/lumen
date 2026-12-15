import type { BreadcrumbItemData, GetBreadcrumbItemsOptions } from './types';

const toSegments = (path: string): string[] =>
  path.split(/[?#]/, 1)[0].split('/').filter(Boolean);

const decodeSegment = (segment: string): string => {
  try {
    return decodeURIComponent(segment);
  } catch {
    // A malformed escape (`%E0%A4%A`) is shown as typed rather than throwing.
    return segment;
  }
};

const startsWithSegments = (segments: string[], prefix: string[]): boolean =>
  prefix.length <= segments.length &&
  prefix.every((segment, index) => segments[index] === segment);

/**
 * Turns a pathname into the cumulative items of a breadcrumb trail:
 * `/a/b/c` gives `/a`, `/a/b` and `/a/b/c`.
 *
 * Ignores the query string, the hash, and trailing or doubled slashes. Labels
 * default to the URL-decoded segment; pass `getLabel` to translate slugs and
 * IDs, or to skip a segment. There is no default root item, so nothing ships
 * untranslated: pass `rootLabel` to add one.
 *
 * @example
 * getBreadcrumbItems('/app/accounts/42', {
 *   basePath: '/app',
 *   rootLabel: t('home'),
 *   getLabel: (segment) => (segment === 'accounts' ? t('accounts') : accountName),
 * });
 * // [
 * //   { href: '/app', segment: '', label: 'Home' },
 * //   { href: '/app/accounts', segment: 'accounts', label: 'Accounts' },
 * //   { href: '/app/accounts/42', segment: '42', label: 'Main account' },
 * // ]
 */
export function getBreadcrumbItems(
  pathname: string,
  { rootLabel, basePath = '', getLabel }: GetBreadcrumbItemsOptions = {},
): BreadcrumbItemData[] {
  const segments = toSegments(pathname);
  const baseSegments = toSegments(basePath);
  const hasBase =
    baseSegments.length > 0 && startsWithSegments(segments, baseSegments);
  const prefix = hasBase ? `/${baseSegments.join('/')}` : '';

  const items: BreadcrumbItemData[] = [];

  if (rootLabel !== undefined) {
    items.push({ href: prefix || '/', segment: '', label: rootLabel });
  }

  let href = prefix;
  for (const rawSegment of segments.slice(hasBase ? baseSegments.length : 0)) {
    // The href keeps the raw (still encoded) segment so it stays a valid URL.
    href = `${href}/${rawSegment}`;
    const segment = decodeSegment(rawSegment);
    const label = getLabel ? getLabel(segment, href) : segment;
    if (label !== null) {
      items.push({ href, segment, label });
    }
  }

  return items;
}
