export type NumberOfLines = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

// Tailwind only generates classes it can read literally, so no string building.
const LINE_CLAMP_CLASSES = {
  2: 'wrap-anywhere line-clamp-2',
  3: 'wrap-anywhere line-clamp-3',
  4: 'wrap-anywhere line-clamp-4',
  5: 'wrap-anywhere line-clamp-5',
  6: 'wrap-anywhere line-clamp-6',
  7: 'wrap-anywhere line-clamp-7',
  8: 'wrap-anywhere line-clamp-8',
  9: 'wrap-anywhere line-clamp-9',
} as const;

/**
 * Classes that limit a block of text to `numberOfLines`. A single line uses
 * `truncate` so unbroken text stays on one line, and `0` removes the limit,
 * like React Native.
 */
export const getNumberOfLinesClass = (numberOfLines: NumberOfLines): string => {
  if (numberOfLines === 1) return 'truncate';
  if (numberOfLines === 0) return 'wrap-anywhere';
  return LINE_CLAMP_CLASSES[numberOfLines];
};
