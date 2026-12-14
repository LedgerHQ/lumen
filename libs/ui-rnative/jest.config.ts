import type { Config } from 'jest';

const transformIncludePatterns = [
  '@react-native/polyfills',
  '@react-native/js-polyfills',
  'react-native-svg',
  'react-native-gesture-handler',
  'react-native-reanimated',
  'react-native-worklets',
  '(jest-)?react-native',
  '@react-native(-community)?',
  '@sbaiahmed1/react-native-blur',
  'expo-clipboard',
  'expo-haptics',
  'expo-modules-core',
  // d3-scale and d3-shape are pure ESM and must be transformed for Jest
  'd3-.*',
  'internmap',
];

export default {
  displayName: '@ledgerhq/lumen-ui-rnative',
  preset: '@react-native/jest-preset',
  setupFiles: ['<rootDir>/jest.setup.ts'],
  transformIgnorePatterns: [
    `node_modules/(?!(.pnpm|${transformIncludePatterns.join('|')})/)`,
  ],
  moduleNameMapper: {
    '@ledgerhq/lumen-utils-shared':
      '<rootDir>/../../libs/utils-shared/src/index.ts',
  },
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx'],
  modulePathIgnorePatterns: ['<rootDir>/dist/'],
  coverageDirectory: 'test-output/jest/coverage',
  coverageReporters: ['lcov', 'json-summary'],
  // Count every file, not only the ones a test imports.
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!**/*.test.{ts,tsx}',
    '!**/*.stories.tsx',
    '!**/*.figma.tsx',
    '!**/__stories__/**',
    '!src/lib/Components/symbols/icons/**',
  ],
  coverageThreshold: {
    global: { lines: 80, statements: 80, functions: 80, branches: 80 },
  },
} as Config;
