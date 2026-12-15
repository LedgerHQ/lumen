import type { LottieModel } from '@lumen/design-sources';
import { describe, expect, it } from 'vitest';
import { lottieModulesTarget } from './targets.js';

const model: LottieModel = { animations: ['usb-bluetooth'], warnings: [] };

describe('lottie modules target', () => {
  it('emits one module per animation, named in camelCase', async () => {
    const [module] = await lottieModulesTarget('lotties').emit(model);

    expect(module.path).toBe('usb-bluetooth.ts');
    expect(module.contents).toMatchInlineSnapshot(`
      "import dark from './assets/usb-bluetooth.dark.lottie';
      import light from './assets/usb-bluetooth.light.lottie';
      import type { LottieAnimation } from './types';

      export const usbBluetooth: LottieAnimation = { light, dark };
      "
    `);
  });

  it('leaves the hand-written types and the assets alone', () => {
    const { owns } = lottieModulesTarget('lotties');

    expect(
      ['star.ts', 'types.ts', 'assets.d.ts', 'assets/star.ts'].map((file) =>
        owns?.(file),
      ),
    ).toEqual([true, false, false, false]);
  });
});
