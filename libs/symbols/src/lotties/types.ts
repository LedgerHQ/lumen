/**
 * A bundled `.lottie` archive. Opaque: bundlers resolve it to a URL on web and
 * to a Metro asset id on React Native, so pass it to `LottieView` rather than
 * reading it.
 */
export type LottieAsset = { readonly __brand: 'LottieAsset' };

export type LottieAnimation = {
  light: LottieAsset;
  dark: LottieAsset;
};
