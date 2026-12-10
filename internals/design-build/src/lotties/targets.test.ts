import type { LottieModel, LottieSource } from '@lumen/design-sources';
import { describe, expect, it } from 'vitest';
import { lottieAssetsTarget, lottieModulesTarget } from './targets.js';

const animation = (name: string): LottieSource => {
  const file = (theme: 'light' | 'dark', byte: number) => ({
    name,
    theme,
    source: `/inbox/${name}.${theme}.lottie`,
    bytes: new Uint8Array([byte]),
    metadata: { width: 1, height: 1, frameRate: 60, frames: 1 },
  });
  return { name, light: file('light', 1), dark: file('dark', 2) };
};

const model: LottieModel = {
  animations: [animation('usb-bluetooth')],
  imported: [],
  warnings: [],
};

describe('lottie targets', () => {
  it('emits both themes under their normalized names, byte for byte', async () => {
    const target = lottieAssetsTarget('assets');

    expect(await target.emit(model)).toEqual([
      { path: 'usb-bluetooth.light.lottie', contents: new Uint8Array([1]) },
      { path: 'usb-bluetooth.dark.lottie', contents: new Uint8Array([2]) },
    ]);
    expect(target.owns?.('notes.md')).toBe(false);
  });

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
