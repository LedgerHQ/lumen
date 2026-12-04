import loadingLottie from './assets/loading.lottie';
import type { LottieAnimation } from './types';

// @todo no dark variant yet, so both appearances share one file.
export const loading: LottieAnimation = {
  light: loadingLottie,
  dark: loadingLottie,
};
