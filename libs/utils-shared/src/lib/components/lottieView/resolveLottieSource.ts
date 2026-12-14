import type { LottieAnimation, LottieColorScheme } from './types';

const isLottieAnimation = <TSource>(
  animation: TSource | LottieAnimation<TSource>,
): animation is LottieAnimation<TSource> =>
  typeof animation === 'object' &&
  animation !== null &&
  'light' in animation &&
  'dark' in animation;

export const resolveLottieSource = <TSource>(
  animation: TSource | LottieAnimation<TSource>,
  colorScheme: LottieColorScheme,
): TSource =>
  isLottieAnimation(animation) ? animation[colorScheme] : animation;
