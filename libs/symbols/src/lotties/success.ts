import successLottie from './assets/success.lottie';
import type { LottieAnimation } from './types';

// @todo no dark variant yet, so both appearances share one file.
export const success: LottieAnimation = {
  light: successLottie,
  dark: successLottie,
};
