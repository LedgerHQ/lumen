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
// An intensity from 0 to 100, not the pixel radius the `blur` tokens hold.
const BLUR_INTENSITY = 64;

<BlurView blurAmount={BLUR_INTENSITY} blurType='light' style={styles.blur} />;
```

## Decide

`theme.blur.lg` now matches the design token, as it already did on the web:
16, the token's pixel radius, instead of 64. A `blur.lg` passed to
`BlurView`'s `blurAmount`, an intensity from 0 to 100, now blurs much less: to
keep the look, replace it with your own constant `64`. A `blur.lg` used as a
radius needs no change.

## Verify

Screens with a `BlurView` look as before. Each `detect` hit is reviewed.
