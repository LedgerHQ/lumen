# @ledgerhq/lumen-symbols

Symbols for the Lumen design system, one folder per kind and one typed module per symbol.

| Folder     | Contents                                    | Import                                   |
| ---------- | ------------------------------------------- | ---------------------------------------- |
| `lotties/` | Lottie animations, `.lottie` per appearance | `@ledgerhq/lumen-symbols/lotties/<name>` |

## Install

```bash
npm install @ledgerhq/lumen-symbols
```

## Usage

Import each symbol by its own path. There is deliberately no index re-exporting everything: bundlers that transform modules to CommonJS (Re.Pack with `@react-native/babel-preset`) can't tree-shake one, and would ship every asset.

```ts
import { star } from '@ledgerhq/lumen-symbols/lotties/star';
```

Each animation is a `{ light, dark }` pair of `.lottie` archives, so your bundler must treat `.lottie` as an asset (on Metro, add `lottie` to `resolver.assetExts`) and that rule must also cover `node_modules/@ledgerhq/lumen-symbols`.

## Adding or updating an animation

`src/lotties/` is generated: never add or edit files there by hand (`types.ts` and `assets.d.ts` excepted). Drop the light and dark `.lottie` exports in [`internals/design-sources/lotties/`](../../internals/design-sources/lotties/README.md) and run the **Import Lotties** workflow on that branch, or `npx nx run design-build:lotties` locally. It validates both files, moves them to `src/lotties/assets/` as `<name>.<theme>.lottie`, writes `src/lotties/<name>.ts` and empties the inbox. `design-build:check` fails a PR whose modules and assets disagree.

Renaming or removing an animation changes the public API: delete its assets, run the import, and write a migration (`write-migration` skill).
