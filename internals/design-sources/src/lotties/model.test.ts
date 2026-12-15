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
  let dir: string;

  const write = (fileName: string, bytes: Uint8Array): void =>
    writeFileSync(path.join(dir, fileName), bytes);

  const errorsOf = (): string[] => {
    try {
      createLottieModel(dir);
    } catch (error) {
      if (error instanceof LottieValidationError) return error.errors;
      throw error;
    }
    return [];
  };

  beforeEach(() => {
    root = mkdtempSync(path.join(os.tmpdir(), 'lotties-'));
    dir = path.join(root, 'assets');
    mkdirSync(dir);
    write('success.light.lottie', dotLottie());
    write('success.dark.lottie', dotLottie());
    writeFileSync(path.join(dir, '.DS_Store'), '');
  });
  afterEach(() => rmSync(root, { recursive: true, force: true }));

  it('reads every animation, sorted by name', () => {
    write('cloud-sync.light.lottie', dotLottie());
    write('cloud-sync.dark.lottie', dotLottie());

    const model = createLottieModel(dir);

    expect(model.animations.map(({ name }) => name)).toEqual([
      'cloud-sync',
      'success',
    ]);
    expect(model.animations[0].dark.metadata).toEqual({
      width: 76,
      height: 76,
      frameRate: 60,
      frames: 48,
    });
    expect(model.warnings).toEqual([]);
  });

  it('requires both themes', () => {
    write('star.light.lottie', dotLottie());

    expect(errorsOf()).toEqual([
      'star: missing the dark variant. Both themes are required',
    ]);
  });

  it('names the file a misnamed export should have', () => {
    write('Cloud Sync-Light.lottie', dotLottie());
    write('cloud-sync.dark.lottie', dotLottie());

    expect(errorsOf()).toEqual([
      'assets/Cloud Sync-Light.lottie: rename it cloud-sync.light.lottie',
      'cloud-sync: missing the light variant. Both themes are required',
    ]);
  });

  it('fails on folders, JSON exports, unthemed names and names that are not modules', () => {
    mkdirSync(path.join(dir, 'exports'));
    writeFileSync(path.join(dir, 'star.json'), '{}');
    write('star.lottie', dotLottie());
    write('types.light.lottie', dotLottie());
    write('types.dark.lottie', dotLottie());
    write('3d.light.lottie', dotLottie());
    write('3d.dark.lottie', dotLottie());
    write('delete.light.lottie', dotLottie());
    write('delete.dark.lottie', dotLottie());

    expect(errorsOf()).toEqual([
      'assets/exports: folders are not read, put the files directly',
      'assets/star.json: not a .lottie file. Export the animation as dotLottie, not JSON',
      'assets/star.lottie: name the file <name>.light.lottie or <name>.dark.lottie',
      '3d: not usable as a module name, rename the animation',
      'delete: not usable as a module name, rename the animation',
      'types: not usable as a module name, rename the animation',
    ]);
  });

  it('fails on a broken archive', () => {
    write('star.light.lottie', strToU8('{}'));
    write('star.dark.lottie', dotLottie());

    expect(errorsOf()).toEqual([
      'assets/star.light.lottie: not a dotLottie archive (zip)',
      'star: missing the light variant. Both themes are required',
    ]);
  });

  it('warns when the themes differ in size, frame rate or duration', () => {
    write('star.light.lottie', dotLottie());
    write('star.dark.lottie', dotLottie({ w: 80, op: 96 }));
    write('stack.light.lottie', dotLottie({ ids: ['a', 'b'] }));
    write('stack.dark.lottie', dotLottie());

    expect(createLottieModel(dir).warnings).toEqual([
      'assets/stack.light.lottie: holds 2 animations, only the first is shown',
      'star: light (76×76, 60 fps, 48 frames) and dark (80×76, 60 fps, 96 frames) differ',
    ]);
  });
});
