---
changes:
  - change: renamed
    surface: token
    ref: '@ledgerhq/lumen-design-core#--*-256'
    to: '@ledgerhq/lumen-design-core#--*-3xs'
    signal: silent # w-256 still compiles through the 256 spacing step; --size-256 is gone
    detect:
      - { pattern: '--(size|width|height|min-width|min-height|max-width|max-height|flex-basis)-256\b' }
  - change: renamed
    surface: token
    ref: '@ledgerhq/lumen-design-core#--*-288'
    to: '@ledgerhq/lumen-design-core#--*-2xs'
    signal: silent # an unknown class or CSS variable compiles and drops the style
    detect:
      - { pattern: '(?<![\w-])-?(w|h|size|min-w|max-w|min-h|max-h|basis)-288\b' }
      - { pattern: '--[a-z-]+-288\b' }
  - change: renamed
    surface: token
    ref: '@ledgerhq/lumen-design-core#--*-320'
    to: '@ledgerhq/lumen-design-core#--*-xs'
    signal: silent
    detect:
      - { pattern: '(?<![\w-])-?(w|h|size|min-w|max-w|min-h|max-h|basis)-320\b' }
      - { pattern: '--[a-z-]+-320\b' }
  - change: removed
    surface: token
    ref: '@ledgerhq/lumen-design-core#--*-400'
    signal: silent
    detect:
      - { pattern: '(?<![\w-])-?(w|h|size|min-w|max-w|min-h|max-h|basis)-400\b' }
      - { pattern: '--[a-z-]+-400\b' }
  - change: removed
    surface: token
    ref: '@ledgerhq/lumen-design-core#--*-480'
    signal: silent
    detect:
      - { pattern: '(?<![\w-])-?(w|h|size|min-w|max-w|min-h|max-h|basis)-480\b' }
      - { pattern: '--[a-z-]+-480\b' }
  - change: removed
    surface: token
    ref: '@ledgerhq/lumen-design-core#--*-560'
    signal: silent
    detect:
      - { pattern: '(?<![\w-])-?(w|h|size|min-w|max-w|min-h|max-h|basis)-560\b' }
      - { pattern: '--[a-z-]+-560\b' }
  - change: removed
    surface: token
    ref: '@ledgerhq/lumen-design-core#--spacing-160'
    signal: silent
    detect:
      - { pattern: '(?<![\w-])-?([pm][xytrblse]?|gap(-[xy])?|inset(-[xy])?|top|left|right|bottom|start|end|space-[xy]|translate-[xy]|w|h|size|min-w|max-w|min-h|max-h|basis)-160\b' }
      - { pattern: '--spacing-160\b' }
  - change: changed
    surface: token
    ref: '@ledgerhq/lumen-design-core#--max-width-*'
    signal: silent # max-w-176 to max-w-224 now read the spacing step of the same size: nothing to do
    detect:
      - { pattern: '(?<![\w-])max-w-(176|192|208|224)\b', expect: review }
  - change: changed
    surface: token
    ref: '@ledgerhq/lumen-design-core#--flex-basis-*'
    signal: silent # basis-176 to basis-224 now read the spacing step of the same size: nothing to do
    detect:
      - { pattern: '(?<![\w-])basis-(176|192|208|224)\b', expect: review }
  - change: removed
    surface: token
    ref: '@ledgerhq/lumen-design-core#--columns-*'
    signal: visual # columns-2 is now 2 columns, not a 2px column width
    detect:
      - { pattern: '(?<![\w-])columns-\d+\b', expect: review }
  - change: renamed
    surface: token
    ref: '@ledgerhq/lumen-design-core#*.sizes.s256'
    to: '@ledgerhq/lumen-design-core#*.sizes.s3Xs'
    signal: loud
    detect:
      - { pattern: 'sizes\.s256\b' }
      - { pattern: '(width|height|Width|Height|flexBasis):\s*[''"]s256[''"]' }
  - change: renamed
    surface: token
    ref: '@ledgerhq/lumen-design-core#*.sizes.s288'
    to: '@ledgerhq/lumen-design-core#*.sizes.s2Xs'
    signal: loud
    detect:
      - { pattern: '\bs288\b' }
  - change: renamed
    surface: token
    ref: '@ledgerhq/lumen-design-core#*.sizes.s320'
    to: '@ledgerhq/lumen-design-core#*.sizes.sXs'
    signal: loud
    detect:
      - { pattern: '\bs320\b' }
  - change: removed
    surface: token
    ref: '@ledgerhq/lumen-design-core#*.sizes.s400'
    signal: loud
    detect:
      - { pattern: '\bs400\b' }
  - change: removed
    surface: token
    ref: '@ledgerhq/lumen-design-core#*.sizes.s480'
    signal: loud
    detect:
      - { pattern: '\bs480\b' }
  - change: removed
    surface: token
    ref: '@ledgerhq/lumen-design-core#*.sizes.s560'
    signal: loud
    detect:
      - { pattern: '\bs560\b' }
  - change: removed
    surface: token
    ref: '@ledgerhq/lumen-design-core#*.spacings.s160'
    signal: loud
    detect:
      - { pattern: '\bs160\b' }
  - change: removed
    surface: value
    ref: '@ledgerhq/lumen-design-core#CSSVarName=--*'
    signal: loud # cssVar() no longer accepts the removed names
  - change: removed
    surface: value
    ref: '@ledgerhq/lumen-design-core#CSSVarRef=var(--*)'
    signal: loud
---

## Before → after

```tsx before
<div className='w-320 max-h-560 p-160' />
<PopoverContent className='w-400' />
<div style={{ maxWidth: 'var(--size-480)' }} />
<Box lx={{ width: 's320', maxWidth: 's400', gap: 's160' }} />
const height = theme.sizes.s288;
```

```tsx after
<div className='w-xs max-h-xl p-176' />
<PopoverContent className='w-md' />
<div style={{ maxWidth: 'var(--size-lg)' }} />
<Box lx={{ width: 'sXs', maxWidth: 'sMd', gap: 's176' }} />
const height = theme.sizes.s2Xs;
```

## Decide

From 256px up, sizes use t-shirt names. Below 256px they keep their pixel
names. Rename on every surface: Tailwind size classes (`w-*`, `h-*`, `size-*`,
`min-*`, `max-*`, `basis-*`), `--size-*` variables, `cssVar()` names and the
JS theme (`sizes.*`, `lx` size props).

| Before | Web                         | React Native      |
| ------ | --------------------------- | ----------------- |
| 256    | `*-3xs`                     | `s3Xs`            |
| 288    | `*-2xs`                     | `s2Xs`            |
| 320    | `*-xs`                      | `sXs`             |
| 400    | `*-md` (448), or `sm` (384) | `sMd`, or `sSm`   |
| 480    | `*-lg` (512), or `md` (448) | `sLg`, or `sMd`   |
| 560    | `*-xl` (576), or `lg` (512) | `sXl`, or `sLg`   |
| 160    | `*-176`, or `*-144`         | `s176`, or `s144` |

- 400, 480, 560 and 160 have no exact match. Default: the larger neighbor, as
  Lumen's own components do. Pick the smaller one only where the element must
  not grow (a fixed column, a viewport-bound panel).
- `w-256`, `p-256` and `spacings.s256` still work: the 256 spacing step stays.
  Rename only size usages (`sizes.s256`, `--size-256`, `lx` size props).
- `columns-<number>` is now a column count (`columns-2` is two columns).
  `columns-xs` to `columns-7xl` set a column width. Default: keep a hit that
  means a count; replace a hit that meant a pixel width with the t-shirt
  name.
- `@md:` and the other container queries now switch at the Lumen size of the
  same name (same pixels as Tailwind's defaults at a 16px root). Nothing to do.

## Verify

Zero `detect` hits, and every `columns-*` hit reviewed. Typecheck passes (the
removed `sizes` and `spacings` keys are type errors in `lx`). Open the screens
that used a 400, 480, 560 or 160 size: they are now 16–48px larger or smaller.
