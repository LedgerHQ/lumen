/**
 * The CSS custom property a token builds to. Figma names are normalized here,
 * once, for every output: lowercase, spaces to dashes, and the trailing `%` of
 * opacity steps and the `default` leaf dropped — `color.dark.crypto.Zcash-0%`
 * → `--color-dark-crypto-zcash-0`, `border-width.default` → `--border-width`.
 */
/**
 * Each text style, read from its `font-style.<group>.<step>.size` token, with
 * the weights it comes in: the responsive display has one, the other groups a
 * medium and a semi-bold. The JS and Tailwind outputs both name a style from it.
 */
export const typographyStyles = (
  tokens: readonly { path: readonly string[] }[],
): {
  group: string;
  step: string;
  weights: { weight: string; semiBold: boolean }[];
}[] =>
  tokens.flatMap(({ path: [root, group, step, property] }) =>
    root === 'font-style' && property === 'size'
      ? [
          {
            group,
            step,
            weights:
              group === 'responsive-display'
                ? [{ weight: 'weight', semiBold: false }]
                : [
                    { weight: 'weight-medium', semiBold: false },
                    { weight: 'weight-semi-bold', semiBold: true },
                  ],
          },
        ]
      : [],
  );

export const cssVariableName = (path: readonly string[]): string => {
  let name = path.join('-').toLowerCase().replace(/ /g, '-');
  if (name.endsWith('%')) name = name.slice(0, -1);
  if (name.endsWith('-default')) name = name.slice(0, -'-default'.length);
  return `--${name}`;
};

/** `{font.size.64}` → `var(--font-size-64)`. */
export const cssReference = (reference: string): string =>
  `var(${cssVariableName(reference.split('.'))})`;

/** `bitcoin-cash` → `bitcoinCash`, `celo-2` → `celo2`; numeric steps such as `050-10` stay as they are. */
export const camelKey = (key: string): string => {
  const lower = key.toLowerCase();
  if (/^\d/.test(lower)) return lower;
  return lower.replace(/-([a-z0-9])/g, (_, char: string) => char.toUpperCase());
};

/** One Figma path segment as outputs write it, like `cssVariableName` does: `Zcash-0%` → `zcash-0`. */
export const outputSegment = (segment: string): string =>
  segment.toLowerCase().replace(/ /g, '-').replace(/%$/, '');

/** `16` → `s16`, `05` → `s05`; named steps (`md`, `2xl`, `full`) stay as they are. */
export const stepKey = (key: string): string =>
  /^\d+$/.test(key) ? `s${key}` : key;

const TSHIRT_SIZE = /^(\d*x[sl]|sm|md|lg)$/;

/** `16` → `s16`, `md` → `sMd`, `3xs` → `s3Xs`; words such as `full` stay as they are. */
export const prefixedStepKey = (key: string): string => {
  if (!TSHIRT_SIZE.test(key)) return stepKey(key);
  return `s${key.replace(/[a-z]+/, (word) => word[0].toUpperCase() + word.slice(1))}`;
};

/** `canvas-muted` → `canvasMuted`, `aion-0` → `aion0`: digits join the previous word. */
export const semanticKey = (rest: string): string =>
  rest
    .split('-')
    .reduce(
      (key, part, index) =>
        index === 0
          ? part
          : /^\d+$/.test(part)
            ? `${key}${part}`
            : `${key}${part[0].toUpperCase()}${part.slice(1)}`,
      '',
    );
