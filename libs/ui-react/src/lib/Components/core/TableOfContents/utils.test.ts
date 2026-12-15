import { afterEach, describe, expect, it } from 'vitest';
import {
  findLastPassedIndex,
  focusSection,
  isScrolledToBottom,
  resolveActiveId,
} from './utils';

describe('findLastPassedIndex', () => {
  const positions = [0, 300, 600, 900];

  it.each([
    { line: -10, expected: -1 },
    { line: 0, expected: 0 },
    { line: 299, expected: 0 },
    { line: 300, expected: 1 },
    { line: 750, expected: 2 },
    { line: 5000, expected: 3 },
  ])('should return $expected for a line at $line', ({ line, expected }) => {
    expect(findLastPassedIndex(positions, line)).toBe(expected);
  });

  it('should return -1 for no positions', () => {
    expect(findLastPassedIndex([], 100)).toBe(-1);
  });

  it('should return the last of equal positions', () => {
    expect(findLastPassedIndex([0, 300, 300, 600], 300)).toBe(2);
  });
});

describe('focusSection', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('should focus a section that is not focusable, by script only', () => {
    document.body.innerHTML = '<h2 id="setup">Setup</h2>';

    focusSection('setup');

    const heading = document.getElementById('setup');
    expect(document.activeElement).toBe(heading);
    expect(heading?.getAttribute('tabindex')).toBe('-1');
  });

  it('should keep the tabindex of a focusable section', () => {
    document.body.innerHTML = '<a id="setup" href="/setup">Setup</a>';

    focusSection('setup');

    const link = document.getElementById('setup');
    expect(document.activeElement).toBe(link);
    expect(link?.hasAttribute('tabindex')).toBe(false);
  });

  it('should do nothing when the section does not exist', () => {
    expect(() => focusSection('missing')).not.toThrow();
  });
});

describe('isScrolledToBottom', () => {
  const metrics = { clientHeight: 400, scrollHeight: 1000 };

  it('should be false above the end', () => {
    expect(isScrolledToBottom({ ...metrics, scrollTop: 500 })).toBe(false);
  });

  it('should be true at the end', () => {
    expect(isScrolledToBottom({ ...metrics, scrollTop: 600 })).toBe(true);
  });

  it('should be true within the sub-pixel tolerance', () => {
    expect(isScrolledToBottom({ ...metrics, scrollTop: 598.5 })).toBe(true);
  });

  it('should be false when the content does not scroll', () => {
    expect(
      isScrolledToBottom({
        scrollTop: 0,
        clientHeight: 400,
        scrollHeight: 400,
      }),
    ).toBe(false);
  });
});

describe('resolveActiveId', () => {
  const sections = { ids: ['intro', 'setup', 'faq'], line: 1 };

  it('should return the last section whose top passed the line', () => {
    expect(
      resolveActiveId({
        ...sections,
        positions: [-500, 0, 500],
        atBottom: false,
      }),
    ).toBe('setup');
  });

  it('should return the first section before any has passed', () => {
    expect(
      resolveActiveId({
        ...sections,
        positions: [100, 600, 1100],
        atBottom: false,
      }),
    ).toBe('intro');
  });

  it('should return the last section at the bottom', () => {
    expect(
      resolveActiveId({
        ...sections,
        positions: [-800, -300, 200],
        atBottom: true,
      }),
    ).toBe('faq');
  });

  it('should return undefined with no sections', () => {
    expect(
      resolveActiveId({ ids: [], positions: [], line: 1, atBottom: false }),
    ).toBeUndefined();
  });
});
