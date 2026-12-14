---
changes:
  - change: changed
    surface: export
    ref: '@ledgerhq/lumen-symbols/lotties/success#success'
    signal: visual # dark themes now get their own animation instead of the light one
    detect:
      - { pattern: '@ledgerhq/lumen-symbols/lotties/success[''"]', expect: review }
---

## Before → after

```tsx before
<LottieView animation={success} />
```

```tsx after
<LottieView animation={success} />
```

## Decide

Nothing to change in code. In a dark theme, `success` now plays its dark
variant instead of reusing the light one.

## Verify

Look at each screen that plays `success` in a dark theme: the animation reads
well on the dark background.
