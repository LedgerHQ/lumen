import { lottieAssetName, type LottieModel } from '@lumen/design-sources';
import type { Target } from '../core/target.js';
import { toCamelCase } from '../icons/names.js';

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
        `export const ${toCamelCase(name)}: LottieAnimation = { light, dark };`,
        '',
      ].join('\n'),
    })),
});
