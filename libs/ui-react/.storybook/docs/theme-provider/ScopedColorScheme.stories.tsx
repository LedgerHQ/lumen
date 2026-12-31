import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, ScopedColorScheme } from '../../../src/lib/Components';

const meta = {
  component: ScopedColorScheme,
  id: 'react-scopedcolorscheme',
  title: 'Getting Started/Theme Provider/Scoped Color Scheme',
  parameters: {
    docs: { source: { language: 'tsx', format: true, type: 'dynamic' } },
  },
} satisfies Meta<typeof ScopedColorScheme>;

export default meta;
type Story = StoryObj<typeof ScopedColorScheme>;

export const Base: Story = {
  parameters: {
    layout: 'centered',
    backgrounds: { default: 'light' },
  },
  args: {
    colorScheme: 'dark',
  },
  render: (args) => (
    <div className='flex gap-16 rounded-md bg-canvas p-16'>
      <div className='flex flex-col gap-12 rounded-md bg-surface p-16'>
        <span className='body-2 text-base'>Follows the page</span>
        <Button appearance='base' size='sm'>
          Action
        </Button>
      </div>
      <ScopedColorScheme
        {...args}
        className='flex flex-col gap-12 rounded-md bg-surface p-16'
      >
        <span className='body-2 text-base'>Forced by the scope</span>
        <Button appearance='base' size='sm'>
          Action
        </Button>
      </ScopedColorScheme>
    </div>
  ),
};
