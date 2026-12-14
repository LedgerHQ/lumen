declare module '*.lottie' {
  // eslint-disable-next-line @typescript-eslint/consistent-type-imports
  const source: import('./types').LottieAsset;
  // eslint-disable-next-line import/no-default-export -- asset imports are default-only
  export default source;
}
