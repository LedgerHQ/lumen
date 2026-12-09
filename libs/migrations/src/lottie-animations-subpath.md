---
changes:
  - change: renamed
    surface: module
    ref: '@ledgerhq/lumen-ui-rnative/lottie'
    to: '@ledgerhq/lumen-ui-rnative/animations/lottie'
    signal: loud
    detect:
      - { pattern: '@ledgerhq/lumen-ui-rnative/lottie[''"]' }
---

## Before → after

```tsx before
import { LottieView } from '@ledgerhq/lumen-ui-rnative/lottie';
```

```tsx after
import { LottieView } from '@ledgerhq/lumen-ui-rnative/animations/lottie';
```

## Decide

Nothing: the exports are unchanged, only the subpath moved.

## Verify

Zero `detect` hits. Typecheck passes.
