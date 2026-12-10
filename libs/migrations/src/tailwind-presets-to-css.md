---
changes:
  - change: removed
    surface: export
    ref: '@ledgerhq/lumen-design-core#*Preset'
    signal: loud # importing a preset fails the build
    detect:
      - { pattern: '\b(ledgerLive|enterprise|websites|allBrands)Preset\b' }
      - { pattern: '@config\s', expect: review }
      - { pattern: '"tailwindcss":\s*"[~^]?3\.', in: manifests, expect: review }
      - { pattern: '\btheme:\s*\{', expect: review }
  - change: removed
    surface: token
    ref: '@ledgerhq/lumen-design-core#--tw-shadow*'
    signal: silent # Tailwind's shadow-* set --tw-shadow now; they no longer read --tw-shadow-color
    detect:
      - { pattern: '--tw-shadow-color', expect: review }
      - { pattern: '\bshadow-(current|inherit|transparent)\b', expect: review }
  - change: required
    surface: dependency
    ref: 'tailwindcss'
    signal: silent # npm installs a missing peer; pnpm, yarn and --legacy-peer-deps only warn
    detect:
      - { pattern: '"@ledgerhq/lumen-ui-react":', in: manifests, expect: review }
  - change: removed
    surface: token
    ref: 'tailwindcss#--color-*'
    signal: silent # the app builds; its plugin just stops generating some classes
    detect:
      - { pattern: 'theme\(\s*[''"]colors', expect: review }
---

## Before → after

```ts before
// tailwind.config.ts
import { ledgerLivePreset } from '@ledgerhq/lumen-design-core';

export default { presets: [ledgerLivePreset], content: ['./src/**/*.tsx'] };
```

```css before
@import 'tailwindcss';
@config '../tailwind.config.ts';
@import '@ledgerhq/lumen-ui-react/tailwind.css';
```

```ts before
// tailwind.config.ts: an app value that overrode the preset's
export default { theme: { extend: { zIndex: { tooltip: '50' } } } };
```

```css before
.card {
  --tw-shadow-color: var(--background-muted);
}
```

```tsx before
<div className='shadow-lg shadow-current' />
```

```ts before
// plugins/dotBackground.ts: an app plugin making one class per color
matchUtilities({ 'bg-dot': (value) => ({ '--dot-color': value }) }, { values: flattenColorPalette(theme('colors')) });
```

```css after
@import 'tailwindcss';
@import '@ledgerhq/lumen-design-core/themes/tailwind/ledger-live.css';
@import '@ledgerhq/lumen-ui-react/tailwind.css';

/* The app's own values, after Lumen's, written into the classes so they win. */
@theme inline {
  --z-index-tooltip: 50;
  /* A Tailwind default color the app's plugins read (`bg-dot-white`). */
  --color-white: #fff;
}
```

## Decide

The Tailwind JS presets and their plugins are gone: the theme ships as
Tailwind v4 CSS, with the same classes and token values, so nothing changes on
screen.

- The theme needs Tailwind v4. A project still on Tailwind 3 upgrades it first
  (`npx @tailwindcss/upgrade`), then applies the steps below.

- In the main stylesheet, replace the `@config` line with an import of the
  matching brand file, right after `@import 'tailwindcss'`:
  `ledgerLivePreset` → `ledger-live.css`, `enterprisePreset` →
  `enterprise.css`, `websitesPreset` → `websites.css`, `allBrandsPreset` →
  `all-brands.css` (brands switched by a class on a parent). Keep
  `@ledgerhq/lumen-ui-react/tailwind.css` after it.
- Remove the preset from `tailwind.config.ts`, and delete the file when nothing
  is left. Keep `@config` only for settings of your own.
- A value the config sets for a key Lumen also defines (`zIndex.tooltip`,
  `borderRadius.md`, `spacing`…) no longer wins: the preset was a config, so
  the app's config overrode it, but Lumen's CSS theme now beats any
  `@config`. Move each such value to an `@theme inline` block after the
  Lumen imports, with the Tailwind variable name: `zIndex` → `--z-index-*`,
  `borderRadius` → `--radius-*`, `spacing` → `--spacing-*`, `boxShadow` →
  `--shadow-*`, `screens` → `--breakpoint-*`, `colors` → `--color-*`. Use
  `inline`: Lumen's brand files also declare some of these variables
  (`--spacing-4: 4px`), and they would win over a plain `@theme` value.
  Values for keys Lumen doesn't define can stay in the config.
- Point the Prettier Tailwind plugin (`tailwindStylesheet`) and
  `eslint-plugin-better-tailwindcss` (`entryPoint`) at the stylesheet instead
  of the config.
- `tailwindcss` is now an optional peer of `@ledgerhq/lumen-design-core`,
  so React Native apps don't install it, and a peer (`^4.1.17`) of
  `@ledgerhq/lumen-ui-react`. A web app that only got Tailwind through
  design-core must declare it in its own `package.json`.
- Lumen's theme removes Tailwind's default palette (`--color-*`), which is
  what keeps `bg-red-500` and the other palette classes out. The preset hid
  only the classes, so a plugin of the app's own that lists
  `theme('colors')` still saw `white`, `black`, `red-500`… and built a class
  for each. Now it sees only the colors the app declares, and classes like
  `bg-dot-white` disappear. Declare each default color such a plugin needs in
  the `@theme inline` block after the Lumen imports (`--color-white: #fff;`). Lumen's
  own classes (`bg-white`, `text-white`…) don't change.
- The `shadow-*` classes now use the shadow tokens as they are, so
  `--tw-shadow-color` and the `shadow-current`, `shadow-inherit` and
  `shadow-transparent` classes no longer change their color. Review each use:
  drop it, or write the colored shadow in your own CSS.

## Verify

The app builds, and a page using Lumen classes (`bg-base`, `heading-0`,
`text-muted`) renders as before, in light and dark. Zero `detect` hits for the
preset names; each remaining `@config`, config `theme` and shadow-color hit is
reviewed, the values the app overrode (a tooltip's z-index…) still apply, and
the classes the app's own plugins build from `theme('colors')` still exist.
