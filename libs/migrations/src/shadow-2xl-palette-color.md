---
changes:
  - change: changed
    surface: token
    ref: '@ledgerhq/lumen-design-core#--shadow-2xl'
    signal: visual # 25% → 20% black: the 2xl shadow renders a little lighter
    detect:
      - { pattern: '\bshadow-2xl\b', expect: review }
      - { pattern: '--shadow-2xl\b', expect: review }
---

## Before → after

```css before
--shadow-2xl: 0px 25px 50px -12px #00000040;
```

```css after
--shadow-2xl: 0px 25px 50px -12px var(--color-dark-grey-050-20);
```

## Decide

On the web, `shadow-2xl` takes its color from the palette, like the other
shadows: `grey.050` at 20% black instead of Tailwind's 25%. React Native
already used 20%, so both platforms now render the same shadow. Nothing to
change in code; check the screens that use it.

## Verify

Screens with a `shadow-2xl` look right, with a slightly lighter shadow. Each
`detect` hit is reviewed.
