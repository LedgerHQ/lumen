import { describe, it } from '@jest/globals';
import type {
  LottieAnimation as SymbolsLottieAnimation,
  LottieSource as SymbolsLottieSource,
} from '@ledgerhq/lumen-symbols/lotties/types';
import type {
  LottieAnimation as SharedLottieAnimation,
  LottieSource as SharedLottieSource,
} from '@ledgerhq/lumen-utils-shared';

// `symbols` and `utils-shared` cannot import each other, so each defines these
// types. ui-rnative sees both: a failing typecheck here means they drifted.
type MutuallyAssignable<A, B> = [A] extends [B]
  ? [B] extends [A]
    ? true
    : false
  : false;

const assertSame = <_T extends true>(): void => undefined;

describe('Lottie types', () => {
  it('should keep the symbols and utils-shared copies in sync', () => {
    assertSame<MutuallyAssignable<SymbolsLottieSource, SharedLottieSource>>();
    assertSame<
      MutuallyAssignable<SymbolsLottieAnimation, SharedLottieAnimation>
    >();
  });
});
