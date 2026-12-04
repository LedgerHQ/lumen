import securityCheckLottie from './assets/security-check.lottie';
import type { LottieAnimation } from './types';

// @todo no dark variant yet, so both appearances share one file.
export const securityCheck: LottieAnimation = {
  light: securityCheckLottie,
  dark: securityCheckLottie,
};
