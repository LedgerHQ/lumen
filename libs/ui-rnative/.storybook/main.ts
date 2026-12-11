import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';
import type { StorybookConfig } from '@storybook/react-native-web-vite';
import { mergeConfig } from 'vite';

const config: StorybookConfig = {
  stories: [
    '../src/lib/**/*.mdx',
    '../src/lib/**/*.stories.@(js|jsx|ts|tsx|mdx)',
    './docs/**/*.@(mdx)',
    './docs/**/*.stories.@(js|jsx|ts|tsx|mdx)',
  ],
  addons: [
    getAbsolutePath('@storybook/addon-themes'),
    getAbsolutePath('@storybook/addon-docs'),
    getAbsolutePath('storybook-dark-mode'),
    getAbsolutePath('@storybook/addon-a11y'),
  ],
  framework: {
    name: getAbsolutePath('@storybook/react-native-web-vite'),
    options: {},
  },
  typescript: {
    reactDocgen: 'react-docgen-typescript',
  },

  viteFinal: async (config) => {
    config.resolve = config.resolve || {};
    config.resolve.alias = {
      ...config.resolve.alias,
      'react-native': 'react-native-web',
      'react-native-svg': 'react-native-svg-web',
      '@sbaiahmed1/react-native-blur': fileURLToPath(
        new URL('./mocks/blur.tsx', import.meta.url),
      ),
      'lottie-react-native': fileURLToPath(
        new URL('./mocks/lottie.tsx', import.meta.url),
      ),
      // Third-party packages (@ledgerhq/crypto-icons) import the lib by name.
      // Without this they load a second copy from dist/, whose theme context is
      // a different object than the one ThemeProvider fills from source.
      '@ledgerhq/lumen-ui-rnative': fileURLToPath(
        new URL('../src/index.ts', import.meta.url),
      ),
      '@ledgerhq/lumen-design-core': fileURLToPath(
        new URL('../../design-core/src/index.ts', import.meta.url),
      ),
    };

    config.optimizeDeps = config.optimizeDeps || {};
    config.optimizeDeps.exclude = [
      ...(config.optimizeDeps.exclude ?? []),
      '@ledgerhq/lumen-ui-rnative',
    ];

    return mergeConfig(config, {
      plugins: [nxViteTsPaths()],
      assetsInclude: ['**/*.lottie'],
    });
  },

  core: {
    disableTelemetry: true,
  },
};

export default config;

function getAbsolutePath(value: string): any {
  return dirname(fileURLToPath(import.meta.resolve(`${value}/package.json`)));
}
