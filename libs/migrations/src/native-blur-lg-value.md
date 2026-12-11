---
changes:
  - change: changed
    surface: token
    ref: '@ledgerhq/lumen-design-core#coreTokens.blur.lg'
    signal: visual # 64 → 16: a BlurView fed theme.blur.lg blurs far less
    detect:
      - { pattern: '\bblur\.lg\b', expect: review }
---

## Before → after

```tsx before
<BlurView blurAmount={theme.blur.lg} blurType='light' style={styles.blur} />
```

```tsx after
// Unchanged: theme.blur.lg is now 16, so the blur is lighter.
<BlurView blurAmount={theme.blur.lg} blurType='light' style={styles.blur} />
```

## Decide

`theme.blur.lg` now matches the design token, as it already did on the web:
16 instead of 64. Keep using the `theme.blur.*` values: nothing to change in
code, a `BlurView` fed `blur.lg` just blurs less. For a stronger blur, pick a
higher step (`blur.xl` is 24). The values are pixel radii, while `blurAmount`
is an intensity from 0 to 100, so check the result on screen.

## Verify

Each `BlurView` fed a `theme.blur.*` value has the intended look. Each
`detect` hit is reviewed.
