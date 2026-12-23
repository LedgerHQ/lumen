import { renderHook } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useShortcutPlatform } from './useShortcutPlatform';

function Platform() {
  return useShortcutPlatform();
}

describe('useShortcutPlatform', () => {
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
    const { result } = renderHook(() => useShortcutPlatform());
    expect(result.current).toBe(expected);
  });

  it('should prefer userAgentData when the browser has it', () => {
    vi.stubGlobal('navigator', {
      platform: 'Win32',
      userAgentData: { platform: 'macOS' },
    });
    const { result } = renderHook(() => useShortcutPlatform());
    expect(result.current).toBe('mac');
  });

  it('should render other on the server', () => {
    vi.stubGlobal('navigator', { platform: 'MacIntel' });
    expect(renderToString(<Platform />)).toBe('other');
  });
});
