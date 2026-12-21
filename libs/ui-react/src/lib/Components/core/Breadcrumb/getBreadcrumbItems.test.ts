import { describe, expect, it, vi } from 'vitest';
import { getBreadcrumbItems } from './getBreadcrumbItems';

describe('getBreadcrumbItems', () => {
  it('should build cumulative items from a pathname', () => {
    expect(getBreadcrumbItems('/a/b/c')).toEqual([
      { href: '/a', segment: 'a', label: 'a' },
      { href: '/a/b', segment: 'b', label: 'b' },
      { href: '/a/b/c', segment: 'c', label: 'c' },
    ]);
  });

  it('should return no items for the root path', () => {
    expect(getBreadcrumbItems('/')).toEqual([]);
    expect(getBreadcrumbItems('')).toEqual([]);
  });

  it.each([
    ['trailing slash', '/a/b/'],
    ['doubled slashes', '//a///b'],
    ['query string', '/a/b?tab=1&x=/y'],
    ['hash', '/a/b#section/2'],
    ['query string and hash', '/a/b?tab=1#top'],
  ])('should ignore a %s', (_, pathname) => {
    expect(getBreadcrumbItems(pathname).map(({ href }) => href)).toEqual([
      '/a',
      '/a/b',
    ]);
  });

  it('should prepend a root item when rootLabel is set', () => {
    expect(getBreadcrumbItems('/a', { rootLabel: 'Home' })).toEqual([
      { href: '/', segment: '', label: 'Home' },
      { href: '/a', segment: 'a', label: 'a' },
    ]);
  });

  describe('basePath', () => {
    it('should keep the base path in hrefs without an item for it', () => {
      expect(
        getBreadcrumbItems('/app/a/b', { basePath: '/app', rootLabel: 'Home' }),
      ).toEqual([
        { href: '/app', segment: '', label: 'Home' },
        { href: '/app/a', segment: 'a', label: 'a' },
        { href: '/app/a/b', segment: 'b', label: 'b' },
      ]);
    });

    it('should match the base path on whole segments only', () => {
      expect(
        getBreadcrumbItems('/application/a', { basePath: '/app' }).map(
          ({ href }) => href,
        ),
      ).toEqual(['/application', '/application/a']);
    });

    it('should ignore a base path the pathname does not start with', () => {
      expect(
        getBreadcrumbItems('/a', { basePath: '/app', rootLabel: 'Home' }),
      ).toEqual([
        { href: '/', segment: '', label: 'Home' },
        { href: '/a', segment: 'a', label: 'a' },
      ]);
    });
  });

  describe('decoding', () => {
    it('should decode segments while keeping hrefs encoded', () => {
      expect(getBreadcrumbItems('/my%20wallet/caf%C3%A9')).toEqual([
        { href: '/my%20wallet', segment: 'my wallet', label: 'my wallet' },
        {
          href: '/my%20wallet/caf%C3%A9',
          segment: 'café',
          label: 'café',
        },
      ]);
    });

    it('should keep a malformed escape as typed', () => {
      expect(getBreadcrumbItems('/a/%E0%A4%A')).toEqual([
        { href: '/a', segment: 'a', label: 'a' },
        { href: '/a/%E0%A4%A', segment: '%E0%A4%A', label: '%E0%A4%A' },
      ]);
    });
  });

  describe('labels', () => {
    it('should label listed segments, matching the decoded segment', () => {
      expect(
        getBreadcrumbItems('/accounts/my%20account', {
          labels: { accounts: 'Accounts', 'my account': 'Main account' },
        }),
      ).toEqual([
        { href: '/accounts', segment: 'accounts', label: 'Accounts' },
        {
          href: '/accounts/my%20account',
          segment: 'my account',
          label: 'Main account',
        },
      ]);
    });

    it('should skip a segment mapped to null', () => {
      expect(
        getBreadcrumbItems('/accounts/42', { labels: { accounts: null } }),
      ).toEqual([{ href: '/accounts/42', segment: '42', label: '42' }]);
    });

    it('should hand unlisted segments to getLabel', () => {
      const getLabel = vi.fn((segment: string) => segment.toUpperCase());

      expect(
        getBreadcrumbItems('/accounts/42', {
          labels: { accounts: 'Accounts' },
          getLabel,
        }),
      ).toEqual([
        { href: '/accounts', segment: 'accounts', label: 'Accounts' },
        { href: '/accounts/42', segment: '42', label: '42' },
      ]);
      expect(getLabel).toHaveBeenCalledTimes(1);
      expect(getLabel).toHaveBeenCalledWith('42', '/accounts/42');
    });

    it('should not match keys inherited from Object.prototype', () => {
      expect(
        getBreadcrumbItems('/constructor', {
          labels: { accounts: 'Accounts' },
        }),
      ).toEqual([
        { href: '/constructor', segment: 'constructor', label: 'constructor' },
      ]);
    });
  });

  describe('getLabel', () => {
    it('should map each decoded segment and its href to a label', () => {
      const getLabel = vi.fn((segment: string) => segment.toUpperCase());

      expect(
        getBreadcrumbItems('/app/my%20a/b', { basePath: '/app', getLabel }),
      ).toEqual([
        { href: '/app/my%20a', segment: 'my a', label: 'MY A' },
        { href: '/app/my%20a/b', segment: 'b', label: 'B' },
      ]);
      expect(getLabel).toHaveBeenCalledTimes(2);
      expect(getLabel).toHaveBeenNthCalledWith(1, 'my a', '/app/my%20a');
      expect(getLabel).toHaveBeenNthCalledWith(2, 'b', '/app/my%20a/b');
    });

    it('should skip a segment when it returns null, keeping later hrefs cumulative', () => {
      expect(
        getBreadcrumbItems('/accounts/42/history', {
          getLabel: (segment) => (segment === '42' ? null : segment),
        }),
      ).toEqual([
        { href: '/accounts', segment: 'accounts', label: 'accounts' },
        {
          href: '/accounts/42/history',
          segment: 'history',
          label: 'history',
        },
      ]);
    });

    it('should not be called for the root item', () => {
      const getLabel = vi.fn((segment: string) => segment);

      getBreadcrumbItems('/a', { rootLabel: 'Home', getLabel });

      expect(getLabel).toHaveBeenCalledTimes(1);
      expect(getLabel).toHaveBeenCalledWith('a', '/a');
    });
  });
});
