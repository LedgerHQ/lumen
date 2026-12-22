import { LottieValidationError } from '@lumen/design-sources';

export const loadModel = <T extends { warnings: string[] }>(
  load: () => T,
): T | null => {
  try {
    return load();
  } catch (error) {
    if (!(error instanceof LottieValidationError)) throw error;
    error.errors.forEach((message) => console.error(`❌ ${message}`));
    return null;
  }
};
