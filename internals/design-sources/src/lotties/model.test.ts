import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { strToU8, zipSync } from 'fflate';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  createLottieModel,
  LottieValidationError,
  parseLottieFileName,
  readDotLottie,
} from './model.js';

const dotLottie = ({
  w = 76,
  h = 76,
  op = 48,
  folder = 'animations',
  ids = ['main'],
}: {
  w?: number;
  h?: number;
  op?: number;
  folder?: string;
  ids?: string[];
} = {}): Uint8Array =>
  zipSync({
    'manifest.json': strToU8(
      JSON.stringify({ version: '1.0', animations: ids.map((id) => ({ id })) }),
    ),
    ...Object.fromEntries(
      ids.map((id) => [
        `${folder}/${id}.json`,
        strToU8(
          JSON.stringify({ v: '5.7.0', fr: 60, ip: 0, op, w, h, layers: [] }),
        ),
      ]),
    ),
  });

describe('parseLottieFileName', () => {
  it.each([
    ['star.light.lottie', 'star', 'light'],
    ['cloud-sync-dark.lottie', 'cloud-sync', 'dark'],
    ['Cloud Sync.Dark.lottie', 'cloud-sync', 'dark'],
    ['usbBluetooth_light.lottie', 'usb-bluetooth', 'light'],
  ])('reads %s', (fileName, name, theme) => {
    expect(parseLottieFileName(fileName)).toEqual({ name, theme });
  });

  it('rejects a file without a theme', () => {
    expect(parseLottieFileName('star.lottie')).toBeNull();
  });
});

describe('readDotLottie', () => {
  it('reads the first animation of a v1 or v2 archive', () => {
    const expected = { width: 76, height: 76, frameRate: 60, frames: 48 };
    expect(readDotLottie(dotLottie()).metadata).toEqual(expected);
    expect(readDotLottie(dotLottie({ folder: 'a' })).metadata).toEqual(
      expected,
    );
  });

  it('names what is wrong with a broken archive', () => {
    expect(() => readDotLottie(strToU8('{}'))).toThrow(
      'not a dotLottie archive',
    );
    expect(() => readDotLottie(zipSync({ 'a.json': strToU8('{}') }))).toThrow(
      'no manifest.json',
    );
    expect(() =>
      readDotLottie(
        zipSync({
          'manifest.json': strToU8('{"animations":[{"id":"x"}]}'),
          'animations/x.json': strToU8('{"w":1}'),
        }),
      ),
    ).toThrow('is not a Lottie animation');
  });
});

describe('createLottieModel', () => {
  let root: string;
  let assetsDir: string;
  let inboxDir: string;

  const write = (dir: string, fileName: string, bytes: Uint8Array): void =>
    writeFileSync(path.join(dir, fileName), bytes);

  const errorsOf = (): string[] => {
    try {
      createLottieModel({ assetsDir, inboxDir });
    } catch (error) {
      if (error instanceof LottieValidationError) return error.errors;
      throw error;
    }
    return [];
  };

  beforeEach(() => {
    root = mkdtempSync(path.join(os.tmpdir(), 'lotties-'));
    assetsDir = path.join(root, 'assets');
    inboxDir = path.join(root, 'inbox');
    mkdirSync(assetsDir);
    mkdirSync(inboxDir);
    write(assetsDir, 'success.light.lottie', dotLottie());
    write(assetsDir, 'success.dark.lottie', dotLottie());
    writeFileSync(path.join(inboxDir, 'README.md'), '# inbox');
  });
  afterEach(() => rmSync(root, { recursive: true, force: true }));

  it('lays the inbox over the published assets, normalizing names', () => {
    write(inboxDir, 'Cloud Sync-Light.lottie', dotLottie());
    write(inboxDir, 'Cloud Sync-Dark.lottie', dotLottie());
    const updated = dotLottie({ op: 48 });
    write(inboxDir, 'success.dark.lottie', updated);

    const model = createLottieModel({ assetsDir, inboxDir });

    expect(model.animations.map(({ name }) => name)).toEqual([
      'cloud-sync',
      'success',
    ]);
    expect(model.animations[1].dark.bytes).toEqual(updated);
    expect(model.imported.map((file) => path.basename(file)).sort()).toEqual([
      'Cloud Sync-Dark.lottie',
      'Cloud Sync-Light.lottie',
      'success.dark.lottie',
    ]);
    expect(model.warnings).toEqual([]);
  });

  it('requires both themes of a new animation', () => {
    write(inboxDir, 'star.light.lottie', dotLottie());

    expect(errorsOf()).toEqual([
      'star: missing the dark variant. Both themes are required',
    ]);
  });

  it('fails when two dropped files become the same asset', () => {
    write(inboxDir, 'star.light.lottie', dotLottie());
    write(inboxDir, 'Star-Light.lottie', dotLottie());
    write(inboxDir, 'star.dark.lottie', dotLottie());

    expect(errorsOf()).toEqual([
      'inbox/Star-Light.lottie and inbox/star.light.lottie both become star.light.lottie',
    ]);
  });

  it('fails on folders, JSON exports, unthemed names and names that are not modules', () => {
    mkdirSync(path.join(inboxDir, 'exports'));
    writeFileSync(path.join(inboxDir, 'star.json'), '{}');
    write(inboxDir, 'star.lottie', dotLottie());
    write(inboxDir, 'types.light.lottie', dotLottie());
    write(inboxDir, 'types.dark.lottie', dotLottie());
    write(inboxDir, '3d.light.lottie', dotLottie());
    write(inboxDir, '3d.dark.lottie', dotLottie());
    write(inboxDir, 'delete.light.lottie', dotLottie());
    write(inboxDir, 'delete.dark.lottie', dotLottie());

    expect(errorsOf()).toEqual([
      'inbox/exports: folders are not read, drop the files directly',
      'inbox/star.json: not a .lottie file. Export the animation as dotLottie, not JSON',
      'inbox/star.lottie: name the file <name>.light.lottie or <name>.dark.lottie',
      '3d: not usable as a module name, rename the animation',
      'delete: not usable as a module name, rename the animation',
      'types: not usable as a module name, rename the animation',
    ]);
  });

  it('fails on a published asset that skipped the import', () => {
    write(assetsDir, 'Star-Light.lottie', dotLottie());

    expect(errorsOf()).toEqual([
      'assets/Star-Light.lottie: published assets are named star.light.lottie. Drop files in the inbox instead',
    ]);
  });

  it('warns when the themes differ in size, frame rate or duration', () => {
    write(inboxDir, 'star.light.lottie', dotLottie());
    write(inboxDir, 'star.dark.lottie', dotLottie({ w: 80, op: 96 }));
    write(inboxDir, 'stack.light.lottie', dotLottie({ ids: ['a', 'b'] }));
    write(inboxDir, 'stack.dark.lottie', dotLottie());

    expect(createLottieModel({ assetsDir, inboxDir }).warnings).toEqual([
      'inbox/stack.light.lottie: holds 2 animations, only the first is shown',
      'star: light (76×76, 60 fps, 48 frames) and dark (80×76, 60 fps, 96 frames) differ',
    ]);
  });
});
