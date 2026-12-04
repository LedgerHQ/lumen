import errorLottie from './assets/error.lottie';
import type { LottieAnimation } from './types';

// @todo no dark variant yet, so both appearances share one file.
export const error: LottieAnimation = {
  light: errorLottie,
  dark: errorLottie,
};
