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

Each animation is a `{ light, dark }` pair of `.lottie` archives, so your bundler must treat `.lottie` as an asset (on Metro, add `lottie` to `resolver.assetExts`; on Vite, add `'**/*.lottie'` to `assetsInclude`). That rule must also cover `node_modules/@ledgerhq/lumen-symbols`.

## Adding or updating an animation

Animations come from design as a light and a dark `.lottie` file. The design guidelines (export, naming, what to avoid) live in Storybook, under **Lottie / Introduction**.

### Add an animation

1. Copy both files to `src/lotties/assets/`, keeping their names: `<name>.light.lottie` and `<name>.dark.lottie`.
2. Create `src/lotties/<name>.ts`. The file name is the import path, the export is the name in camelCase:

   ```ts
   import dark from './assets/<name>.dark.lottie';
   import light from './assets/<name>.light.lottie';
   import type { LottieAnimation } from './types';

   export const <camelCaseName>: LottieAnimation = { light, dark };
   ```

   If design delivered a single file for both themes, point `light` and `dark` to it.

   > This step is manual for now. An import pipeline will generate these modules from the assets, and this step will go away.

3. Run Storybook (`npx nx run @ledgerhq/lumen-ui-react:serve:storybook`) and open **Lottie / Gallery**. The new animation shows up there on its own. Check it in both themes.
4. Add a version plan for `@ledgerhq/lumen-symbols` (see the `release-plan` skill), for example `feat(lotties): add <name>`.

Nothing else to register: there is no index, and the build copies `src/lotties/assets/` to `dist/`.

### Update an animation

Replace the files in `src/lotties/assets/` and keep their names. Check the result in the Gallery and add a version plan (`fix(lotties): update <name>`).

### Rename or remove an animation

The import path and the export name are public API, so renaming or removing one is a breaking change. Write a migration with the `write-migration` skill.

### Checks before opening the PR

- Both files have the same canvas size, frame rate and duration. Open them on LottieFiles to compare.
- The animation looks right on a light and a dark background.
- `npx nx run @ledgerhq/lumen-symbols:build` passes.
