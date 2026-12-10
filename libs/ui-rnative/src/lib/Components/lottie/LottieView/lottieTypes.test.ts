import { describe, it } from '@jest/globals';
import type { LottieAnimation as SymbolsLottieAnimation } from '@ledgerhq/lumen-symbols/lotties/types';
import type { LottieAnimation } from './types';

// `symbols` cannot import ui-rnative, so it defines its own animation type: a
// failing typecheck here means a symbol is no longer playable by `LottieView`.
const assertAssignable = <_T extends true>(): void => undefined;

describe('Lottie types', () => {
  it('should accept the symbols animations', () => {
    assertAssignable<
      SymbolsLottieAnimation extends LottieAnimation ? true : false
    >();
  });
});
