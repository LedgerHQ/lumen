# @ledgerhq/lumen-symbols

Lumen's design assets, shared by web and React Native. Each kind of asset has its own folder, and each asset has its own import path.

```bash
npm install @ledgerhq/lumen-symbols
```

| Module                | What's inside     | Import                                   |
| --------------------- | ----------------- | ---------------------------------------- |
| [`lotties`](#lotties) | Lottie animations | `@ledgerhq/lumen-symbols/lotties/<name>` |

## How the package works

- **One import path per asset.** There is no index on purpose: some React Native bundlers (Re.Pack) can't drop unused exports from one, and would ship every asset.
- **Assets are files.** Your bundler must know how to load each module's file type, including from `node_modules/@ledgerhq/lumen-symbols`. Each module below says which.
- **Same import on both platforms.** The bundler turns the file into what the platform needs.

### Adding a new module

1. Create `src/<module>/`, with one `.ts` file per asset and the files themselves in `src/<module>/assets/`.
2. Add an `exports` entry for `./<module>/*` in `package.json`.
3. Make the `build` target in `project.json` copy `src/<module>/assets` to `dist/`.
4. Add a section for it below, and a row in the table above.

---

## Lotties

Animations, played with `LottieView` from `@ledgerhq/lumen-ui-react/animations/lottie` or `@ledgerhq/lumen-ui-rnative/animations/lottie`. Browse them in Storybook, under **Lottie / Gallery**.

### Use an animation

```tsx
import { success } from '@ledgerhq/lumen-symbols/lotties/success';
import { LottieView } from '@ledgerhq/lumen-ui-react/animations/lottie'; // or @ledgerhq/lumen-ui-rnative/animations/lottie

<LottieView animation={success} />;
```

- Each animation has a light and a dark version. `LottieView` picks the right one for the theme.
- Pass the animation straight to `LottieView`: it's a file reference, not something to read.
- Your bundler must load `.lottie` files: add `lottie` to `resolver.assetExts` on Metro, or `'**/*.lottie'` to `assetsInclude` on Vite. The `LottieView` docs have the full setup.

### Adding or updating an animation

Animations come from design as a light and a dark `.lottie` file. The design guidelines (export, naming, what to avoid) live in Storybook, under **Lottie / Introduction**.

#### Add an animation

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

#### Update an animation

Replace the files in `src/lotties/assets/` and keep their names. Check the result in the Gallery and add a version plan (`fix(lotties): update <name>`).

#### Rename or remove an animation

The import path and the export name are public API, so renaming or removing one is a breaking change. Write a migration with the `write-migration` skill.

#### Checks before opening the PR

- Both files have the same canvas size, frame rate and duration. Open them on LottieFiles to compare.
- The animation looks right on a light and a dark background.
- `npx nx run @ledgerhq/lumen-symbols:build` passes.
