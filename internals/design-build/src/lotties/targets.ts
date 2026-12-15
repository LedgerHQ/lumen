import type { LottieModel } from '@lumen/design-sources';
import type { Target } from '../core/target.js';

/** `cloud-sync` → `cloudSync`: a hyphen can't appear in an identifier. */
const exportName = (name: string): string =>
  name.replace(/-([a-z0-9])/g, (_, char: string) => char.toUpperCase());

/**
 * One module per animation, `@ledgerhq/lumen-symbols/lotties/<name>`, built
 * from the assets next to it. No barrel on purpose: see the lib's README.
 * `types.ts` and `assets.d.ts` are hand-written.
 */
export const lottieModulesTarget = (outDir: string): Target<LottieModel> => ({
  name: 'lottie-modules',
  outDir,
  owns: (file) =>
    /^[^/]+\.ts$/.test(file) && !file.endsWith('.d.ts') && file !== 'types.ts',
  emit: ({ animations }) =>
    animations.map((name) => ({
      path: `${name}.ts`,
      contents: [
        `import dark from './assets/${name}.dark.lottie';`,
        `import light from './assets/${name}.light.lottie';`,
        `import type { LottieAnimation } from './types';`,
        '',
        `export const ${exportName(name)}: LottieAnimation = { light, dark };`,
        '',
      ].join('\n'),
    })),
});
