/// <reference types="vite/client" />
import type { LottieAnimation } from '@ledgerhq/lumen-utils-shared';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { SearchInput } from '../../../src/lib/Components/core/SearchInput';
import { LottieView } from '../../../src/lib/Components/lottie';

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
    animation,
    importLine: `import { ${name} } from '@ledgerhq/lumen-symbols/lotties/${file}';`,
  }));
});

const meta = {
  id: 'react-lottie-gallery',
  title: 'Lottie/Gallery',
  parameters: {
    layout: 'fullscreen',
    docs: { source: { type: 'code' } },
    chromatic: { disableSnapshot: true },
  },
} satisfies Meta;

export default meta;

export const Gallery: StoryObj = {
  render: () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [copiedName, setCopiedName] = useState<string | null>(null);

    const filtered = animations.filter(({ name }) =>
      name.toLowerCase().includes(searchTerm.toLowerCase()),
    );

    const copyImport = async (name: string, importLine: string) => {
      try {
        await navigator.clipboard.writeText(importLine);
        setCopiedName(name);
        setTimeout(() => setCopiedName(null), 1500);
      } catch (err) {
        console.error('Failed to copy:', err);
      }
    };

    return (
      <div className='p-8'>
        <div className='mb-32'>
          <div className='mb-8 max-w-md'>
            <SearchInput
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder='Search animations...'
              className='w-full'
            />
          </div>
          <span className='ms-8 body-3 text-muted'>
            {filtered.length} of {animations.length} animations
            {searchTerm && ` matching "${searchTerm}"`}
          </span>
        </div>

        <div className='grid grid-cols-[repeat(auto-fill,minmax(160px,1fr))] gap-8'>
          {filtered.map(({ name, animation, importLine }) => (
            <button
              key={name}
              type='button'
              className='relative flex cursor-pointer flex-col items-center gap-8 rounded-lg p-16 transition-colors hover:bg-muted-pressed'
              onClick={() => copyImport(name, importLine)}
            >
              <LottieView animation={animation} loop className='size-80' />
              <span className='body-4 text-muted'>{name}</span>
              {copiedName === name && (
                <div className='absolute inset-0 flex items-center justify-center rounded-lg bg-muted'>
                  <span className='body-4 text-on-accent'>Import copied!</span>
                </div>
              )}
            </button>
          ))}
        </div>

        {filtered.length === 0 && searchTerm && (
          <div className='flex flex-col items-center justify-center py-16'>
            <p className='body-2 text-muted'>
              No animations found matching "{searchTerm}"
            </p>
          </div>
        )}
      </div>
    );
  },
};
