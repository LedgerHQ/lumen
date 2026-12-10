import {
  LOTTIE_THEMES,
  lottieAssetName,
  type LottieModel,
} from '@lumen/design-sources';
import type { Target } from '../core/target.js';
import { toCamelCase } from '../tokens/naming.js';

/**
 * The `.lottie` archives `@ledgerhq/lumen-symbols` ships, byte for byte as
 * design exported them, under their normalized names.
 */
export const lottieAssetsTarget = (
  outDir: string,
): Target<LottieModel, Uint8Array> => ({
  name: 'lottie-assets',
  outDir,
  format: false,
  owns: (file) => file.endsWith('.lottie'),
  emit: ({ animations }) =>
    animations.flatMap((animation) =>
      LOTTIE_THEMES.map((theme) => ({
        path: lottieAssetName(animation.name, theme),
        contents: animation[theme].bytes,
      })),
    ),
});

/**
 * One module per animation, `@ledgerhq/lumen-symbols/lotties/<name>`. No
 * barrel on purpose: see the lib's README. `types.ts` and `assets.d.ts` next
 * to them are hand-written.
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
