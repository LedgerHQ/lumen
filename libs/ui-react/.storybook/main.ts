import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';
import type { StorybookConfig } from '@storybook/react-vite';
import { mergeConfig } from 'vite';

const config: StorybookConfig = {
  stories: [
    '../src/lib/**/*.mdx',
    '../src/**/*.stories.@(js|jsx|ts|tsx|mdx)',
    './docs/**/*.@(mdx)',
    './docs/**/*.stories.@(js|jsx|ts|tsx|mdx)',
  ],

  addons: [
    getAbsolutePath('@storybook/addon-themes'),
    getAbsolutePath('@storybook/addon-docs'),
    getAbsolutePath('@chromatic-com/storybook'),
    getAbsolutePath('storybook-dark-mode'),
    getAbsolutePath('@storybook/addon-a11y'),
  ],

  framework: {
    name: getAbsolutePath('@storybook/react-vite'),
    options: {},
  },
  typescript: {
    reactDocgen: 'react-docgen-typescript',
  },

  refs: {
    'react-native': {
      title: 'React Native',
      // Overridden by the web-app platform builds so a preview or the platform
      // prod site embeds its own React Native Storybook, not the Vercel one.
      url:
        process.env['STORYBOOK_RN_URL'] ||
        'https://lumen-storybook-rn.ledger.com/',
    },
  },

  viteFinal: async (viteConfig) => {
    // Add react-native-web alias for React Native components
    viteConfig.resolve = viteConfig.resolve || {};
    viteConfig.resolve.alias = {
      ...viteConfig.resolve.alias,
      'react-native': 'react-native-web',
      'react-native-svg': 'react-native-svg-web',
      '@ledgerhq/lumen-design-core/cn': fileURLToPath(
        new URL('../../design-core/src/cn.ts', import.meta.url),
      ),
      // Before the package alias, which matches by prefix and would resolve
      // the theme CSS under src/index.ts.
      '@ledgerhq/lumen-design-core/themes': fileURLToPath(
        new URL('../../design-core/themes', import.meta.url),
      ),
      '@ledgerhq/lumen-design-core': fileURLToPath(
        new URL('../../design-core/src/index.ts', import.meta.url),
      ),
    };

    return mergeConfig(viteConfig, {
      plugins: [nxViteTsPaths()],
      // `@ledgerhq/lumen-symbols` imports its `.lottie` archives as assets.
      assetsInclude: ['**/*.lottie'],
      css: {
        postcss: {
          plugins: [(await import('@tailwindcss/postcss')).default],
        },
      },
    });
  },

  core: {
    disableTelemetry: true,
  },
};

export default config;

function getAbsolutePath(value: string) {
  return dirname(fileURLToPath(import.meta.resolve(`${value}/package.json`)));
}
