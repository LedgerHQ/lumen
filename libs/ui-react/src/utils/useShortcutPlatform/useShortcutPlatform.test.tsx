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

  it('should return the platform of the browser', () => {
    vi.stubGlobal('navigator', { platform: 'MacIntel' });
    const { result } = renderHook(() => useShortcutPlatform());
    expect(result.current).toBe('mac');
  });

  it('should render other on the server', () => {
    vi.stubGlobal('navigator', { platform: 'MacIntel' });
    expect(renderToString(<Platform />)).toBe('other');
  });
});
