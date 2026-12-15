import { lottieAssetName, type LottieModel } from '@lumen/design-sources';
import type { Target } from '../core/target.js';

/**
 * The export name. `design-sources` only lets kebab-case names through, and a
 * hyphen can't appear in an identifier: `cloud-sync` → `cloudSync`.
 */
const exportName = (name: string): string =>
  name.replace(/-([a-z0-9])/g, (_, char: string) => char.toUpperCase());

/**
 * One module per animation, `@ledgerhq/lumen-symbols/lotties/<name>`, built
 * from the assets next to it. No barrel on purpose: see the lib's README.
 * `types.ts` and `assets.d.ts` are hand-written, and the assets are the source.
 */
export const lottieModulesTarget = (outDir: string): Target<LottieModel> => ({
  name: 'lottie-modules',
  outDir,
  owns: (file) =>
    /^[^/]+\.ts$/.test(file) && !file.endsWith('.d.ts') && file !== 'types.ts',
  emit: ({ animations }) =>
    animations.map(({ name }) => ({
      path: `${name}.ts`,
      contents: [
        `import dark from './assets/${lottieAssetName(name, 'dark')}';`,
        `import light from './assets/${lottieAssetName(name, 'light')}';`,
        `import type { LottieAnimation } from './types';`,
        '',
        `export const ${exportName(name)}: LottieAnimation = { light, dark };`,
        '',
      ].join('\n'),
    })),
});
