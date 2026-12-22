import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useRegisteredIds } from './useRegisteredIds';

describe('useRegisteredIds', () => {
  it('should keep ids in registration order', () => {
    const { result } = renderHook(() => useRegisteredIds());

    act(() => {
      result.current[1]('intro');
      result.current[1]('setup');
    });

    expect(result.current[0]).toEqual(['intro', 'setup']);
  });

  it('should remove an id when it unregisters', () => {
    const { result } = renderHook(() => useRegisteredIds());

    act(() => {
      result.current[1]('intro');
      const unregister = result.current[1]('setup');
      unregister();
    });

    expect(result.current[0]).toEqual(['intro']);
  });

  it('should keep an id registered twice when one copy unregisters', () => {
    const { result } = renderHook(() => useRegisteredIds());

    act(() => {
      result.current[1]('faq');
      const unregister = result.current[1]('faq');
      unregister();
    });

    expect(result.current[0]).toEqual(['faq']);
  });
});
