---
changes:
  - change: removed
    surface: export
    ref: '@ledgerhq/lumen-utils-shared#LottieSource'
    signal: loud
  - change: changed
    surface: export
    ref: '@ledgerhq/lumen-utils-shared#LottieAnimation'
    signal: loud
  - change: changed
    surface: export
    ref: '@ledgerhq/lumen-utils-shared#LottieViewSharedProps'
    signal: loud
  - change: removed
    surface: export
    ref: '@ledgerhq/lumen-symbols/lotties/types#LottieSource'
    signal: loud
---

## Before → after

```tsx before
import type { LottieSource } from '@ledgerhq/lumen-utils-shared';
```

```tsx after
import type { LottieSource } from '@ledgerhq/lumen-ui-react/animations/lottie';
// or '@ledgerhq/lumen-ui-rnative/animations/lottie'
```

## Decide

Each platform now types its own source: web takes a URL `string`; React Native
also takes a `require`d asset (`number`) or `{ uri }`. `LottieAnimation` and
`LottieViewSharedProps` in `utils-shared` take that source as a type argument;
import the platform's `LottieAnimation` instead. A web source that was a
`number` or `{ uri }` never rendered: pass the URL string. The `symbols`
animations are now typed `LottieAsset`, an opaque type playable on both
platforms: pass them to `LottieView` rather than reading them.

## Verify

Typecheck passes.
