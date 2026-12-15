import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { Tooltip, TooltipContent, TooltipTrigger } from '../Tooltip';
import { ScopedColorScheme } from './ScopedColorScheme';
import { useTheme } from './ThemeProvider';

const meta = {
  component: ScopedColorScheme,
  id: 'react-scopedcolorscheme',
  title: 'Core/ScopedColorScheme',
  parameters: {
    docs: {
      source: {
        language: 'tsx',
        format: true,
        type: 'dynamic',
      },
    },
  },
} satisfies Meta<typeof ScopedColorScheme>;

export default meta;
type Story = StoryObj<typeof ScopedColorScheme>;

const SchemeCard = ({ label }: { label: string }) => {
  const { colorScheme } = useTheme();
  return (
    <div className='flex flex-col gap-12 rounded-md bg-surface p-16 text-base'>
      <span className='body-2'>
        {label}: useTheme() reports {colorScheme}
      </span>
      <Button appearance='base' size='sm'>
        Action
      </Button>
    </div>
  );
};

export const Base: Story = {
  args: {
    colorScheme: 'light',
  },
  render: (args) => (
    <div className='flex flex-col gap-16 bg-canvas p-16'>
      <SchemeCard label='Page' />
      <ScopedColorScheme {...args}>
        <SchemeCard label='Scope' />
      </ScopedColorScheme>
    </div>
  ),
};

export const ColorSchemeShowcase: Story = {
  render: () => (
    <div className='flex gap-16'>
      <ScopedColorScheme colorScheme='light' className='flex-1'>
        <SchemeCard label='Light' />
      </ScopedColorScheme>
      <ScopedColorScheme colorScheme='dark' className='flex-1'>
        <SchemeCard label='Dark' />
      </ScopedColorScheme>
    </div>
  ),
};

export const Nested: Story = {
  render: () => (
    <ScopedColorScheme colorScheme='dark' className='rounded-md bg-canvas p-16'>
      <SchemeCard label='Outer' />
      <ScopedColorScheme
        colorScheme='light'
        className='mt-16 rounded-md bg-canvas p-16'
      >
        <SchemeCard label='Inner' />
      </ScopedColorScheme>
    </ScopedColorScheme>
  ),
};

export const WithRender: Story = {
  render: () => (
    <ScopedColorScheme
      colorScheme='dark'
      render={<section className='rounded-md bg-canvas p-16' />}
    >
      <SchemeCard label='Section' />
    </ScopedColorScheme>
  ),
};

export const WithOverlay: Story = {
  render: () => (
    <ScopedColorScheme
      colorScheme='light'
      className='rounded-md bg-canvas p-16'
    >
      <Tooltip>
        <TooltipTrigger asChild>
          <Button appearance='base'>Hover me</Button>
        </TooltipTrigger>
        <TooltipContent>Follows the scope</TooltipContent>
      </Tooltip>
    </ScopedColorScheme>
  ),
};
