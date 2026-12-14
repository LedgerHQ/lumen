import type { Meta, StoryObj } from '@storybook/react-vite';
import { SymbolGallery } from '../../../../../.storybook/components';
import * as Icons from '../../symbols';
import type { IconSize } from './types';

const meta = {
  parameters: { docs: { source: { type: 'code' } } },
  id: 'react-icon',
  title: 'Symbols/Interface Icons',
} satisfies Meta;

export default meta;

const sizes: IconSize[] = [12, 16, 20, 24, 32, 40, 48, 56];

type IconName = keyof typeof Icons;
const iconNames = Object.keys(Icons) as IconName[];

type IconStoryProps = {
  size: IconSize;
  name: IconName;
  className?: string;
  disabled?: boolean;
};

export const Base: StoryObj<IconStoryProps> = {
  args: {
    size: 24,
    name: 'Home',
    className: 'text-base',
  },
  argTypes: {
    size: {
      control: 'select',
      options: sizes,
    },
    name: {
      control: 'select',
      options: iconNames,
    },
    disabled: {
      control: 'boolean',
    },
  },
  render: (args) => {
    const IconComponent = Icons[args.name];
    return (
      <div className='p-8'>
        <div className='flex flex-col items-center gap-4'>
          <IconComponent size={args.size} className={args.className} />
          <span className='text-base'>{args.name}</span>
        </div>
      </div>
    );
  },
};

export const Sizes: StoryObj = {
  render: () => (
    <div className='space-y-16 text-base'>
      {sizes.map((size) => (
        <div key={size}>
          <h3 className='mb-16 heading-4'>Size {size}px</h3>
          <div className='flex max-w-fit flex-wrap gap-16 rounded-lg border border-muted-subtle p-16'>
            {(
              [
                'Home',
                'Settings',
                'Heart',
                'Star',
                'ArrowDown',
                'ArrowLeft',
                'ArrowRight',
                'ArrowUp',
              ] as const
            ).map((iconName) => {
              const IconComponent = Icons[iconName];
              return (
                <div
                  key={iconName}
                  className='flex flex-col items-center gap-2 rounded-lg p-4'
                >
                  <IconComponent size={size} className='text-base' />
                  <span className='body-4 text-muted'>{iconName}</span>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  ),
};

export const Gallery: StoryObj = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <SymbolGallery
      label='icons'
      items={Object.entries(Icons).map(([name, IconComponent]) => ({
        name,
        preview: <IconComponent size={24} className='text-base' />,
        copyValue: name,
      }))}
    />
  ),
};
