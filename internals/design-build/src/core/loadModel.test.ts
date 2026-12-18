import { LottieValidationError } from '@lumen/design-sources';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { loadModel } from './loadModel.js';

describe('loadModel', () => {
  afterEach(() => vi.restoreAllMocks());

  it('returns the loaded model', () => {
    const model = { warnings: ['careful'] };

    expect(loadModel(() => model)).toBe(model);
  });

  it('lists lottie errors without a stack trace and returns null', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});

    const result = loadModel(() => {
      throw new LottieValidationError(['bad name', 'missing dark']);
    });

    expect(result).toBeNull();
    expect(error.mock.calls).toEqual([['❌ bad name'], ['❌ missing dark']]);
  });

  it('rethrows any other error', () => {
    expect(() =>
      loadModel(() => {
        throw new Error('boom');
      }),
    ).toThrow('boom');
  });
});
