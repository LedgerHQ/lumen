/// <reference types="vite/client" />
import type { LottieAnimation } from '@ledgerhq/lumen-utils-shared';
import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { LottieView } from '../../../src/lib/Components/lottie';
import { SymbolGallery } from '../../components';

// `@ledgerhq/lumen-symbols` has no index on purpose, so the gallery globs its
// sources: a new animation shows up here without touching this file.
const modules = import.meta.glob<Record<string, LottieAnimation>>(
  ['../../../../symbols/src/lotties/*.ts', '!**/types.ts', '!**/*.d.ts'],
  { eager: true },
);

const animations = Object.entries(modules).flatMap(([path, exports]) => {
  const file = path.split('/').pop()?.replace(/\.ts$/, '') ?? '';
  return Object.entries(exports).map(([name, animation]) => ({
    name,
    preview: (
      <LottieView
        animation={animation}
        loop
        lx={{ width: 's80', height: 's80' }}
      />
    ),
    copyValue: `import { ${name} } from '@ledgerhq/lumen-symbols/lotties/${file}';`,
  }));
});

const meta = {
  id: 'rnative-lottie-gallery',
  title: 'Lottie/Gallery',
  parameters: {
    layout: 'fullscreen',
    docs: { source: { type: 'code' } },
    chromatic: { disableSnapshot: true },
  },
} satisfies Meta;

export default meta;

export const Gallery: StoryObj = {
  render: () => (
    <SymbolGallery items={animations} label='animations' itemWidth={160} />
  ),
};
