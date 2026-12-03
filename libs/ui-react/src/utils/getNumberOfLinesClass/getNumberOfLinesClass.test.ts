import { describe, it, expect } from 'vitest';
import { getNumberOfLinesClass } from './getNumberOfLinesClass';

describe('getNumberOfLinesClass', () => {
  it('truncates on a single line', () => {
    expect(getNumberOfLinesClass(1)).toBe('truncate');
  });

  it('wraps without a limit for 0', () => {
    expect(getNumberOfLinesClass(0)).toBe('wrap-anywhere');
  });

  it.each([2, 3, 4, 5, 6, 7, 8, 9] as const)('clamps to %i lines', (lines) => {
    expect(getNumberOfLinesClass(lines)).toBe(
      `wrap-anywhere line-clamp-${lines}`,
    );
  });
});
