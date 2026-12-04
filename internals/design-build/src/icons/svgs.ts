import type { IconModel } from '@lumen/design-sources';
import type { Target } from '../core/target.js';

/** Published file name: `auto-Lock` → `auto-lock`, `ai bubble` → `ai-bubble`, `chart-5` stays. */
export const toKebabCase = (name: string): string =>
  name
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .split(/[-_ ]+/)
    .filter(Boolean)
    .join('-')
    .toLowerCase();

const BLACK = /^(black|#000|#000000)$/i;
/** Masks and clip paths paint to cut shapes, so their colors are structure. */
const MASKS = /<(mask|clipPath)\b[\s\S]*?<\/\1>/g;

/**
 * Figma exports black; a raw SVG must follow the text color like the
 * components do, or every non-React consumer has to recolor it.
 */
export const withCurrentColor = (svg: string): string => {
  const recolor = (part: string): string =>
    part.replace(
      /\b(fill|stroke)="([^"]+)"/g,
      (attr, name: string, color: string) =>
        BLACK.test(color) ? `${name}="currentColor"` : attr,
    );
  let out = '';
  let last = 0;
  for (const match of svg.matchAll(MASKS)) {
    out += recolor(svg.slice(last, match.index)) + match[0];
    last = match.index + match[0].length;
  }
  return out + recolor(svg.slice(last));
};

/**
 * One SVG per icon, for consumers that render raw SVG (Lit, plain DOM, `<img>`).
 * Kept byte for byte apart from the color, so no formatting.
 */
export const symbolSvgsTarget = (outDir: string): Target<IconModel> => ({
  name: 'symbol-svgs',
  outDir,
  format: false,
  emit: ({ icons }) =>
    icons.map(({ name, svg }) => ({
      path: `${toKebabCase(name)}.svg`,
      contents: withCurrentColor(svg),
    })),
});

/**
 * Export name: `arrow-left` → `arrowLeftIcon`. The suffix keeps names such as
 * `delete` and `switch` from being reserved words.
 */
export const toExportName = (name: string): string =>
  `${toKebabCase(name).replace(/-(\w)/g, (_, char: string) => char.toUpperCase())}Icon`;

/**
 * One ES module per icon exporting its SVG as a string, built to
 * `@ledgerhq/lumen-symbols/icons/<name>`. Unlike the `.svg` files it needs no
 * bundler setup, so a library can leave the import external and its own
 * consumers (webpack, Node, Jest) still resolve it.
 */
export const symbolModulesTarget = (outDir: string): Target<IconModel> => ({
  name: 'symbol-modules',
  outDir,
  emit: ({ icons }) =>
    icons.map(({ name, svg }) => ({
      path: `${toKebabCase(name)}.ts`,
      contents: `export const ${toExportName(name)} = ${JSON.stringify(withCurrentColor(svg).trim())} as string;\n`,
    })),
});
