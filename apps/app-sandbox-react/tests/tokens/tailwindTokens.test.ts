// @vitest-environment node
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { ledgerLiveThemes } from '@ledgerhq/lumen-design-core';
import { compile } from 'tailwindcss';
import { beforeAll, describe, expect, it } from 'vitest';

/**
 * Pins the sizing, spacing, container and breakpoint scales a Lumen app gets,
 * compiled from this sandbox's own entry stylesheet, so a change to the tokens
 * pipeline that moves any of them fails here before it reaches a consumer.
 */

const require = createRequire(import.meta.url);
const tailwindDir = path.dirname(require.resolve('tailwindcss/package.json'));
const entry = path.resolve(import.meta.dirname, '../../src/global.css');

/** Resolves `@import` like the Vite plugin: `tailwindcss` to its CSS, packages through their `exports`. */
const loadStylesheet = async (
  id: string,
  base: string,
): Promise<{ path: string; base: string; content: string }> => {
  let file: string;
  if (id === 'tailwindcss' || id.startsWith('tailwindcss/')) {
    file = path.join(
      tailwindDir,
      id === 'tailwindcss' ? 'index.css' : id.slice('tailwindcss/'.length),
    );
  } else if (id.startsWith('.')) {
    file = path.resolve(base, id);
  } else {
    file = require.resolve(id);
  }
  return {
    path: file,
    base: path.dirname(file),
    content: readFileSync(file, 'utf8'),
  };
};

const compileSandbox = async (
  classes: string[],
  extraCss = '',
): Promise<string> => {
  const compiler = await compile(
    `${readFileSync(entry, 'utf8')}\n${extraCss}`,
    { base: path.dirname(entry), loadStylesheet },
  );
  return compiler.build(classes).replace(/\s+/g, ' ');
};

const escapeClassName = (className: string): string =>
  className
    .replace(/[@:/[\]()%.]/g, (char) => `\\${char}`)
    .replace(/^(\d)/, '\\3$1 ');

/** The rule of one class, with its nested at-rules. */
const ruleOf = (css: string, className: string): string | undefined => {
  const start = css.indexOf(`.${escapeClassName(className)} {`);
  if (start === -1) return undefined;
  let depth = 0;
  for (let i = css.indexOf('{', start); i < css.length; i++) {
    if (css[i] === '{') depth++;
    if (css[i] === '}' && --depth === 0) return css.slice(start, i + 1);
  }
  return undefined;
};

const TSHIRT_SIZES = {
  '3xs': 256,
  '2xs': 288,
  xs: 320,
  sm: 384,
  md: 448,
  lg: 512,
  xl: 576,
  '2xl': 672,
  '3xl': 768,
  '4xl': 896,
  '5xl': 1024,
  '6xl': 1152,
  '7xl': 1280,
} as const;

const BREAKPOINTS = {
  xs: 360,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;

const SIZE_UTILITIES = {
  w: 'width',
  h: 'height',
  'min-w': 'min-width',
  'min-h': 'min-height',
  'max-w': 'max-width',
  'max-h': 'max-height',
  basis: 'flex-basis',
} as const;

const NEW_SPACINGS = [176, 192, 208, 224];

const DECORATIVE_COLORS = [
  'orange',
  'green',
  'blue',
  'purple',
  'red',
  'yellow',
  'turquoise',
  'pink',
];

// `*-256` stays: it resolves through the 256 spacing step, at the same 256px.
const REMOVED_CLASSES = [
  ...['288', '320', '400', '480', '560'].flatMap((step) =>
    Object.keys(SIZE_UTILITIES).map((utility) => `${utility}-${step}`),
  ),
  'size-400',
  'p-160',
  'gap-160',
  'w-160',
  '@448:flex',
  '@400:flex',
];

const sizeClasses = Object.keys(TSHIRT_SIZES).flatMap((size) => [
  ...Object.keys(SIZE_UTILITIES).map((utility) => `${utility}-${size}`),
  `size-${size}`,
  `@${size}:flex`,
]);

describe('sandbox Tailwind tokens', () => {
  let css: string;

  beforeAll(async () => {
    css = await compileSandbox([
      ...sizeClasses,
      ...Object.keys(BREAKPOINTS).flatMap((name) => [
        `${name}:flex`,
        `max-${name}:flex`,
      ]),
      ...NEW_SPACINGS.flatMap((step) => [`p-${step}`, `gap-${step}`]),
      ...DECORATIVE_COLORS.map((color) => `border-decorative-${color}`),
      ...REMOVED_CLASSES,
      'w-224',
      'p-256',
      'w-256',
      'max-w-prose',
      'columns-2',
      'columns-md',
      '@max-md:flex',
      '@md/sidebar:flex',
    ]);
  });

  describe('sizes', () => {
    it.each(Object.keys(TSHIRT_SIZES))(
      'maps every size utility of %s to its variable',
      (size) => {
        for (const [utility, property] of Object.entries(SIZE_UTILITIES)) {
          expect(ruleOf(css, `${utility}-${size}`), utility).toContain(
            `${property}: var(--size-${size})`,
          );
        }
        expect(ruleOf(css, `size-${size}`)).toContain(
          `width: var(--size-${size}); height: var(--size-${size})`,
        );
      },
    );

    it.each(Object.entries(TSHIRT_SIZES))(
      'defines --size-%s as %ipx',
      (size, px) => {
        expect(css).toContain(`--size-${size}: ${px}px`);
      },
    );

    it('keeps the pixel steps below 256px', () => {
      expect(ruleOf(css, 'w-224')).toContain('width: var(--size-224)');
    });

    it('keeps max-w-prose, a text width rather than a Lumen size', () => {
      expect(ruleOf(css, 'max-w-prose')).toContain('max-width: 65ch');
    });

    it('reads columns-<number> as a column count, and columns-<size> as a width', () => {
      expect(ruleOf(css, 'columns-2')).toContain('columns: 2');
      expect(ruleOf(css, 'columns-md')).toContain(
        'columns: var(--container-md)',
      );
      expect(css).toContain('--container-md: 448px');
    });
  });

  describe('spacing', () => {
    it.each(NEW_SPACINGS)(
      'maps the %i spacing utilities to their variable',
      (step) => {
        expect(ruleOf(css, `p-${step}`)).toContain(
          `padding: var(--spacing-${step})`,
        );
        expect(ruleOf(css, `gap-${step}`)).toContain(
          `gap: var(--spacing-${step})`,
        );
        expect(css).toContain(`--spacing-${step}: ${step}px`);
      },
    );

    it('keeps the 256 spacing step, which w-256 and the other sizes still read', () => {
      expect(ruleOf(css, 'p-256')).toContain('padding: var(--spacing-256)');
      expect(ruleOf(css, 'w-256')).toContain('width: var(--spacing-256)');
    });
  });

  describe('container queries', () => {
    it.each(Object.entries(TSHIRT_SIZES))(
      'switches @%s at %ipx',
      (size, px) => {
        expect(ruleOf(css, `@${size}:flex`)).toContain(
          `@container (width >= ${px}px)`,
        );
      },
    );

    it('supports max and named containers', () => {
      expect(ruleOf(css, '@max-md:flex')).toContain(
        '@container (width < 448px)',
      );
      expect(ruleOf(css, '@md/sidebar:flex')).toContain(
        '@container sidebar (width >= 448px)',
      );
    });

    it('emits min-width container queries from the smallest to the largest', () => {
      const order = Object.keys(TSHIRT_SIZES).map((size) =>
        css.indexOf(`.${escapeClassName(`@${size}:flex`)} {`),
      );
      expect(order).toEqual([...order].sort((a, b) => a - b));
    });
  });

  describe('breakpoints', () => {
    it.each(Object.entries(BREAKPOINTS))('switches %s at %ipx', (name, px) => {
      expect(ruleOf(css, `${name}:flex`)).toContain(
        `@media (width >= ${px}px)`,
      );
      expect(ruleOf(css, `max-${name}:flex`)).toContain(
        `@media (width < ${px}px)`,
      );
    });

    it('switches the responsive typography at the same widths, from the smallest up', () => {
      const widths = [...css.matchAll(/@media \(min-width: (\d+)px\)/g)].map(
        ([, px]) => Number(px),
      );
      expect(widths).toEqual(Object.values(BREAKPOINTS).slice(1));
      expect(css).not.toMatch(/@media \(min-width: [\d.]+rem\)/);
    });

    it('keeps the Lumen breakpoints when an app adds its own', async () => {
      const appCss = await compileSandbox(
        [
          ...Object.keys(BREAKPOINTS).map((name) => `${name}:flex`),
          'tablet:flex',
        ],
        '@theme { --breakpoint-tablet: 900px; }',
      );
      for (const [name, px] of Object.entries(BREAKPOINTS)) {
        expect(ruleOf(appCss, `${name}:flex`)).toContain(
          `@media (width >= ${px}px)`,
        );
      }
      expect(ruleOf(appCss, 'tablet:flex')).toContain(
        '@media (width >= 900px)',
      );
    });
  });

  it.each(DECORATIVE_COLORS)(
    'maps border-decorative-%s to its variable',
    (color) => {
      expect(ruleOf(css, `border-decorative-${color}`)).toContain(
        `border-color: var(--border-decorative-${color})`,
      );
      expect(css).toContain(`--border-decorative-${color}: var(`);
    },
  );

  it.each(REMOVED_CLASSES)('no longer generates %s', (className) => {
    expect(ruleOf(css, className)).toBeUndefined();
  });
});

describe('React Native theme scales', () => {
  const { sizes, spacings, breakpoints } = ledgerLiveThemes.light;

  it('names the sizes from 256px up after the t-shirt scale', () => {
    expect(sizes).toMatchObject({
      s3Xs: 256,
      s2Xs: 288,
      sXs: 320,
      sSm: 384,
      sMd: 448,
      sLg: 512,
      sXl: 576,
      s2Xl: 672,
      s3Xl: 768,
      s4Xl: 896,
      s5Xl: 1024,
      s6Xl: 1152,
      s7Xl: 1280,
      s224: 224,
      full: '100%',
    });
    for (const removed of ['s256', 's288', 's320', 's400', 's480', 's560']) {
      expect(sizes, removed).not.toHaveProperty(removed);
    }
  });

  it('adds the 176 to 224 spacings and drops 160', () => {
    expect(spacings).toMatchObject({
      s144: 144,
      s176: 176,
      s192: 192,
      s208: 208,
      s224: 224,
      s256: 256,
    });
    expect(spacings).not.toHaveProperty('s160');
  });

  it('shares the web breakpoints', () => {
    expect(breakpoints).toEqual(BREAKPOINTS);
  });

  it.each(['light', 'dark'] as const)(
    'has the decorative border colors in %s',
    (mode) => {
      const { border } = ledgerLiveThemes[mode].colors;
      for (const color of DECORATIVE_COLORS) {
        const key = `decorative${color[0].toUpperCase()}${color.slice(1)}`;
        expect(border, key).toHaveProperty(key);
      }
    },
  );
});
