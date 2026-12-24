import { afterEach, describe, expect, it, vi } from 'vitest';
import { getPlatform } from './getPlatform';

describe('getPlatform', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it.each([
    ['MacIntel', 'mac'],
    ['iPhone', 'mac'],
    ['Win32', 'other'],
    ['Linux x86_64', 'other'],
  ])('should map navigator.platform %s to %s', (platform, expected) => {
    vi.stubGlobal('navigator', { platform });
    expect(getPlatform()).toBe(expected);
  });

  it('should prefer userAgentData when the browser has it', () => {
    vi.stubGlobal('navigator', {
      platform: 'Win32',
      userAgentData: { platform: 'macOS' },
    });
    expect(getPlatform()).toBe('mac');
  });
});
