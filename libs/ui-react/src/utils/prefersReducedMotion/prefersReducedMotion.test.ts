import { afterEach, describe, expect, it, vi } from 'vitest';
import { prefersReducedMotion } from './prefersReducedMotion';

describe('prefersReducedMotion', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it.each([true, false])(
    'should return %s when the query says so',
    (matches) => {
      const matchMedia = vi.fn().mockReturnValue({ matches });
      vi.stubGlobal('matchMedia', matchMedia);

      expect(prefersReducedMotion()).toBe(matches);
      expect(matchMedia).toHaveBeenCalledWith(
        '(prefers-reduced-motion: reduce)',
      );
    },
  );

  it('should return false when matchMedia is not available', () => {
    vi.stubGlobal('matchMedia', undefined);

    expect(prefersReducedMotion()).toBe(false);
  });
});
