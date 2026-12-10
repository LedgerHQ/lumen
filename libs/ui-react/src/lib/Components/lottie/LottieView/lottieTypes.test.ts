import type { LottieAnimation as SymbolsLottieAnimation } from '@ledgerhq/lumen-symbols/lotties/types';
import { describe, it } from 'vitest';
import type { LottieAnimation } from './types';

const assertAssignable = <_T extends true>(): void => undefined;

describe('Lottie types', () => {
  it('should accept the symbols animations', () => {
    assertAssignable<
      SymbolsLottieAnimation extends LottieAnimation ? true : false
    >();
  });
});
