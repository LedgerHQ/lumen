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
 * Figma exports black; the SVG must follow the text color like the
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
 * Export name: `arrow-left` → `arrowLeftIcon`. The suffix keeps names such as
 * `delete` and `switch` from being reserved words.
 */
export const toExportName = (name: string): string =>
  `${toKebabCase(name).replace(/-(\w)/g, (_, char: string) => char.toUpperCase())}Icon`;

/**
 * Gives the root `<svg>` the classes `lumen-icon lumen-icon-<name>`: a string
 * takes no props, so CSS on that class is how consumers size every icon at once.
 */
export const withIconClass = (svg: string, name: string): string =>
  svg.replace(
    /^(\s*<svg)\b/,
    `$1 class="lumen-icon lumen-icon-${toKebabCase(name)}"`,
  );

/** Module of the name list, next to the icons: no icon may take this name. */
const NAMES_MODULE = 'names';

/**
 * The canonical names (`arrow-left`), sorted, and their `IconName` type. Names
 * only: a map holding every SVG would ship all icons to whoever imports it.
 */
const namesModule = (names: string[]): string =>
  `export const iconNames = [\n${names.map((name) => `  '${name}',`).join('\n')}\n] as const;\n\nexport type IconName = (typeof iconNames)[number];\n`;

/**
 * One ES module per icon exporting its SVG as a string, built to
 * `@ledgerhq/lumen-symbols/icons/<name>`, plus `icons/names`. The only
 * published icon format: a `.svg` import needs bundler setup, while plain JS
 * resolves everywhere, so a library can leave the import external and its own
 * consumers (webpack, Node, Jest, Metro) still resolve it.
 */
export const symbolModulesTarget = (outDir: string): Target<IconModel> => ({
  name: 'symbol-modules',
  outDir,
  emit: ({ icons }) => {
    const byName = new Map<string, string>();
    for (const { name } of icons) {
      const kebab = toKebabCase(name);
      const clash =
        byName.get(kebab) ??
        (kebab === NAMES_MODULE ? NAMES_MODULE : undefined);
      if (clash !== undefined) {
        throw new Error(
          `Icon "${name}" is published as "${kebab}", already taken by "${clash}". Rename it in Figma.`,
        );
      }
      byName.set(kebab, name);
    }

    return [
      ...icons.map(({ name, svg }) => ({
        path: `${toKebabCase(name)}.ts`,
        contents: `export const ${toExportName(name)} = ${JSON.stringify(withIconClass(withCurrentColor(svg).trim(), name))} as string;\n`,
      })),
      {
        path: `${NAMES_MODULE}.ts`,
        contents: namesModule([...byName.keys()].sort()),
      },
    ];
  },
});
