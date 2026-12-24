import { describe, expect, it, vi } from 'vitest';
import { getBreadcrumbItems } from './getBreadcrumbItems';

describe('getBreadcrumbItems', () => {
  it('should build cumulative items from a static pattern', () => {
    expect(getBreadcrumbItems('/a/b/c')).toEqual([
      { href: '/a', label: 'a' },
      { href: '/a/b', label: 'b' },
      { href: '/a/b/c', label: 'c' },
    ]);
  });

  it('should fill params into the hrefs', () => {
    expect(
      getBreadcrumbItems('/accounts/:accountId', {
        params: { accountId: '42' },
      }),
    ).toEqual([
      { href: '/accounts', label: 'accounts' },
      { href: '/accounts/42', label: '42' },
    ]);
  });

  it('should return no items for the root pattern', () => {
    expect(getBreadcrumbItems('/')).toEqual([]);
    expect(getBreadcrumbItems('')).toEqual([]);
  });

  it('should ignore trailing and doubled slashes in the pattern', () => {
    expect(getBreadcrumbItems('//a///b/').map(({ href }) => href)).toEqual([
      '/a',
      '/a/b',
    ]);
  });

  it('should encode param values in hrefs and show them decoded', () => {
    expect(
      getBreadcrumbItems('/wallets/:name', { params: { name: 'my café' } }),
    ).toEqual([
      { href: '/wallets', label: 'wallets' },
      { href: '/wallets/my%20caf%C3%A9', label: 'my café' },
    ]);
  });

  it('should stop the trail before the first missing param', () => {
    expect(
      getBreadcrumbItems('/accounts/:accountId/transactions/:transactionId', {
        params: { accountId: '42', transactionId: undefined },
      }).map(({ href }) => href),
    ).toEqual(['/accounts', '/accounts/42', '/accounts/42/transactions']);
  });

  describe('labels', () => {
    it('should label static segments by text and params by name', () => {
      expect(
        getBreadcrumbItems('/accounts/:accountId', {
          params: { accountId: '42' },
          labels: { accounts: 'Accounts', accountId: 'Main account' },
        }),
      ).toEqual([
        { href: '/accounts', label: 'Accounts' },
        { href: '/accounts/42', label: 'Main account' },
      ]);
    });

    it('should tell apart two params holding the same value', () => {
      expect(
        getBreadcrumbItems('/accounts/:accountId/transactions/:transactionId', {
          params: { accountId: '7', transactionId: '7' },
          labels: {
            accountId: ({ accountId }) => `Account ${accountId}`,
            transactionId: ({ transactionId }) => `Tx ${transactionId}`,
          },
        }).map(({ label }) => label),
      ).toEqual(['accounts', 'Account 7', 'transactions', 'Tx 7']);
    });

    it('should call label functions with the params', () => {
      const getLabel = vi.fn(() => 'Account');
      const params = { accountId: '42', tab: 'history' };

      getBreadcrumbItems('/accounts/:accountId/:tab', {
        params,
        labels: { accountId: getLabel },
      });

      expect(getLabel).toHaveBeenCalledTimes(1);
      expect(getLabel).toHaveBeenCalledWith(params);
    });

    it('should skip a segment labeled null, keeping later hrefs cumulative', () => {
      expect(
        getBreadcrumbItems('/app/accounts/:accountId', {
          params: { accountId: '42' },
          labels: { app: null, accountId: () => null },
        }),
      ).toEqual([{ href: '/app/accounts', label: 'accounts' }]);
    });

    it('should accept param labels for a pattern typed as a plain string', () => {
      const routes: Record<string, string> = { account: '/accounts/:id' };

      expect(
        getBreadcrumbItems(routes.account, {
          params: { id: '42' },
          labels: { id: ({ id }) => `Account ${id}` },
        }).map(({ label }) => label),
      ).toEqual(['accounts', 'Account 42']);
    });

    it('should not match keys inherited from Object.prototype', () => {
      expect(
        getBreadcrumbItems('/constructor', {
          labels: { accounts: 'Accounts' },
        }),
      ).toEqual([{ href: '/constructor', label: 'constructor' }]);
    });
  });
});
