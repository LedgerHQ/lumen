import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { strToU8, zipSync } from 'fflate';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  createLottieModel,
  describeDotLottie,
  LottieValidationError,
} from './model.js';

const dotLottie = ({
  w = 76,
  op = 48,
  folder = 'animations',
}: { w?: number; op?: number; folder?: string } = {}): Uint8Array =>
  zipSync({
    'manifest.json': strToU8(JSON.stringify({ animations: [{ id: 'main' }] })),
    [`${folder}/main.json`]: strToU8(
      JSON.stringify({ fr: 60, ip: 0, op, w, h: 76, layers: [] }),
    ),
  });

describe('describeDotLottie', () => {
  it('describes the first animation of a v1 or v2 archive', () => {
    expect(describeDotLottie(dotLottie())).toBe('76×76, 60 fps, 48 frames');
    expect(describeDotLottie(dotLottie({ folder: 'a' }))).toBe(
      '76×76, 60 fps, 48 frames',
    );
  });

  it('names what is wrong with a broken archive', () => {
    expect(() => describeDotLottie(strToU8('{}'))).toThrow(
      'not a dotLottie archive',
    );
    expect(() =>
      describeDotLottie(zipSync({ 'a.json': strToU8('{}') })),
    ).toThrow('manifest.json is missing or not valid JSON');
    expect(() =>
      describeDotLottie(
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

  const write = (fileName: string, bytes: Uint8Array = dotLottie()): void =>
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
    write('success.light.lottie');
    write('success.dark.lottie');
    write('.DS_Store', strToU8(''));
  });
  afterEach(() => rmSync(root, { recursive: true, force: true }));

  it('lists every animation, sorted by name', () => {
    write('cloud-sync.light.lottie');
    write('cloud-sync.dark.lottie');

    expect(createLottieModel(dir)).toEqual({
      animations: ['cloud-sync', 'success'],
      warnings: [],
    });
  });

  it.each([
    'star.lottie',
    'star.json',
    'cloud-sync-dark.lottie',
    'Cloud Sync.dark.lottie',
    'cloudSync.light.lottie',
    'cloud_sync.light.lottie',
    '3d.light.lottie',
  ])('rejects %s, which is not <kebab-name>.<theme>.lottie', (fileName) => {
    write(fileName);

    expect(errorsOf()).toEqual([
      `assets/${fileName}: name it <name>.light.lottie or <name>.dark.lottie, <name> in kebab-case, exported as dotLottie (not JSON)`,
    ]);
  });

  it('fails on a missing theme, a broken archive and a reserved name', () => {
    write('star.light.lottie');
    write('stack.light.lottie', strToU8('{}'));
    write('stack.dark.lottie');
    write('delete.light.lottie');
    write('delete.dark.lottie');

    expect(errorsOf()).toEqual([
      'assets/stack.light.lottie: not a dotLottie archive (zip)',
      'delete: not usable as a module name, rename the animation',
      'star: missing the dark theme',
    ]);
  });

  it('warns when the themes differ in size, frame rate or duration', () => {
    write('star.light.lottie');
    write('star.dark.lottie', dotLottie({ w: 80, op: 96 }));

    expect(createLottieModel(dir).warnings).toEqual([
      'star: light (76×76, 60 fps, 48 frames) and dark (80×76, 60 fps, 96 frames) differ',
    ]);
  });
});
