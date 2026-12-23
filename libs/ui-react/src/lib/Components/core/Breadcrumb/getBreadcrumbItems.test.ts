import { describe, expect, it, vi } from 'vitest';
import { getBreadcrumbItems } from './getBreadcrumbItems';

describe('getBreadcrumbItems', () => {
  it('should build cumulative items from a pathname', () => {
    expect(
      getBreadcrumbItems({ pattern: '/a/b/c', pathname: '/a/b/c' }),
    ).toEqual([
      { href: '/a', segment: 'a', label: 'a' },
      { href: '/a/b', segment: 'b', label: 'b' },
      { href: '/a/b/c', segment: 'c', label: 'c' },
    ]);
  });

  it('should fill dynamic segments from the pathname', () => {
    expect(
      getBreadcrumbItems({
        pattern: '/accounts/:accountId',
        pathname: '/accounts/42',
      }),
    ).toEqual([
      { href: '/accounts', segment: 'accounts', label: 'accounts' },
      { href: '/accounts/42', segment: '42', label: '42' },
    ]);
  });

  it('should return no items for the root path', () => {
    expect(getBreadcrumbItems({ pattern: '/', pathname: '/' })).toEqual([]);
    expect(getBreadcrumbItems({ pattern: '', pathname: '' })).toEqual([]);
  });

  it.each([
    ['trailing slash', '/a/b/'],
    ['doubled slashes', '//a///b'],
    ['query string', '/a/b?tab=1&x=/y'],
    ['hash', '/a/b#section/2'],
    ['query string and hash', '/a/b?tab=1#top'],
  ])('should ignore a %s', (_, pathname) => {
    expect(
      getBreadcrumbItems({ pattern: '/a/:id', pathname }).map(
        ({ href }) => href,
      ),
    ).toEqual(['/a', '/a/b']);
  });

  describe('pattern matching', () => {
    it.each([
      ['a shorter pathname', '/accounts'],
      ['a longer pathname', '/accounts/42/history'],
      ['a different static segment', '/wallets/42'],
    ])('should return no items for %s', (_, pathname) => {
      expect(
        getBreadcrumbItems({
          pattern: '/accounts/:accountId',
          pathname,
          rootLabel: 'Home',
        }),
      ).toEqual([]);
    });
  });

  it('should prepend a root item when rootLabel is set', () => {
    expect(
      getBreadcrumbItems({ pattern: '/a', pathname: '/a', rootLabel: 'Home' }),
    ).toEqual([
      { href: '/', segment: '', label: 'Home' },
      { href: '/a', segment: 'a', label: 'a' },
    ]);
  });

  describe('basePath', () => {
    it('should keep the base path in hrefs without an item for it', () => {
      expect(
        getBreadcrumbItems({
          pattern: '/a/:id',
          pathname: '/app/a/b',
          basePath: '/app',
          rootLabel: 'Home',
        }),
      ).toEqual([
        { href: '/app', segment: '', label: 'Home' },
        { href: '/app/a', segment: 'a', label: 'a' },
        { href: '/app/a/b', segment: 'b', label: 'b' },
      ]);
    });

    it('should match the base path on whole segments only', () => {
      expect(
        getBreadcrumbItems({
          pattern: '/application/a',
          pathname: '/application/a',
          basePath: '/app',
        }).map(({ href }) => href),
      ).toEqual(['/application', '/application/a']);
    });

    it('should ignore a base path the pathname does not start with', () => {
      expect(
        getBreadcrumbItems({
          pattern: '/a',
          pathname: '/a',
          basePath: '/app',
          rootLabel: 'Home',
        }),
      ).toEqual([
        { href: '/', segment: '', label: 'Home' },
        { href: '/a', segment: 'a', label: 'a' },
      ]);
    });
  });

  describe('decoding', () => {
    it('should decode segments while keeping hrefs encoded', () => {
      expect(
        getBreadcrumbItems({
          pattern: '/:wallet/:name',
          pathname: '/my%20wallet/caf%C3%A9',
        }),
      ).toEqual([
        { href: '/my%20wallet', segment: 'my wallet', label: 'my wallet' },
        { href: '/my%20wallet/caf%C3%A9', segment: 'café', label: 'café' },
      ]);
    });

    it('should match static segments against the decoded pathname', () => {
      expect(
        getBreadcrumbItems({ pattern: '/my wallet', pathname: '/my%20wallet' }),
      ).toEqual([
        { href: '/my%20wallet', segment: 'my wallet', label: 'my wallet' },
      ]);
    });

    it('should keep a malformed escape as typed', () => {
      expect(
        getBreadcrumbItems({ pattern: '/a/:id', pathname: '/a/%E0%A4%A' }),
      ).toEqual([
        { href: '/a', segment: 'a', label: 'a' },
        { href: '/a/%E0%A4%A', segment: '%E0%A4%A', label: '%E0%A4%A' },
      ]);
    });
  });

  describe('labels', () => {
    it('should label static segments by text and dynamic ones by param name', () => {
      expect(
        getBreadcrumbItems({
          pattern: '/accounts/:accountId',
          pathname: '/accounts/42',
          labels: { accounts: 'Accounts', accountId: 'Main account' },
        }),
      ).toEqual([
        { href: '/accounts', segment: 'accounts', label: 'Accounts' },
        { href: '/accounts/42', segment: '42', label: 'Main account' },
      ]);
    });

    it('should tell apart two params holding the same value', () => {
      expect(
        getBreadcrumbItems({
          pattern: '/accounts/:accountId/transactions/:transactionId',
          pathname: '/accounts/7/transactions/7',
          labels: {
            accountId: ({ accountId }) => `Account ${accountId}`,
            transactionId: ({ transactionId }) => `Tx ${transactionId}`,
          },
        }).map(({ label }) => label),
      ).toEqual(['accounts', 'Account 7', 'transactions', 'Tx 7']);
    });

    it('should call label functions with every decoded param', () => {
      const getLabel = vi.fn(() => 'Account');

      getBreadcrumbItems({
        pattern: '/accounts/:accountId/:tab',
        pathname: '/accounts/my%20account/history',
        labels: { accountId: getLabel },
      });

      expect(getLabel).toHaveBeenCalledTimes(1);
      expect(getLabel).toHaveBeenCalledWith({
        accountId: 'my account',
        tab: 'history',
      });
    });

    it('should skip a segment labeled null, keeping later hrefs cumulative', () => {
      expect(
        getBreadcrumbItems({
          pattern: '/accounts/:accountId/history',
          pathname: '/accounts/42/history',
          labels: { accountId: () => null },
        }),
      ).toEqual([
        { href: '/accounts', segment: 'accounts', label: 'accounts' },
        { href: '/accounts/42/history', segment: 'history', label: 'history' },
      ]);
    });

    it('should not match keys inherited from Object.prototype', () => {
      expect(
        getBreadcrumbItems({
          pattern: '/constructor',
          pathname: '/constructor',
          labels: { accounts: 'Accounts' },
        }),
      ).toEqual([
        { href: '/constructor', segment: 'constructor', label: 'constructor' },
      ]);
    });
  });
});
