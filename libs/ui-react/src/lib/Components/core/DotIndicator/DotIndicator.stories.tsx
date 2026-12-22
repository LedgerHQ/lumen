import type { Meta, StoryObj } from '@storybook/react-vite';
import { Settings } from '../../symbols/icons/Settings';
import { Avatar } from '../Avatar/Avatar';
import { Button } from '../Button';
import { IconButton } from '../IconButton/IconButton';
import { DotIndicator } from './DotIndicator';
import { getDotIndicatorProps } from '.';

const meta = {
  component: DotIndicator,
  id: 'react-dotindicator',
  title: 'Core/DotIndicator',
  parameters: {
    layout: 'centered',
    docs: {
      source: {
        language: 'tsx',
        format: true,
        type: 'code',
      },
    },
  },
  argTypes: {
    size: {
      control: 'radio',
      options: ['sm', 'md', 'lg', 'xl'],
    },
    appearance: {
      control: 'radio',
      options: ['base', 'red', 'green', 'yellow'],
    },
  },
} satisfies Meta<typeof DotIndicator>;

export default meta;
type Story = StoryObj<typeof DotIndicator>;

export const Base: Story = {
  parameters: { docs: { source: { type: 'dynamic' } } },
  args: {
    appearance: 'base',
  },
};

export const SizeShowcase: Story = {
  parameters: { docs: { source: { type: 'dynamic' } } },
  render: () => (
    <div className='flex items-center gap-12'>
      <DotIndicator size='sm' />
      <DotIndicator size='md' />
      <DotIndicator size='lg' />
      <DotIndicator size='xl' />
    </div>
  ),
};

export const AppearanceShowcase: Story = {
  parameters: { docs: { source: { type: 'dynamic' } } },
  render: () => (
    <div className='flex items-center gap-12'>
      <DotIndicator appearance='base' />
      <DotIndicator appearance='red' />
      <DotIndicator appearance='green' />
      <DotIndicator appearance='yellow' />
      <DotIndicator disabled />
    </div>
  ),
};

export const WithChildren: Story = {
  render: () => (
    <div className='flex items-center gap-12'>
      <DotIndicator appearance='red'>
        <Button size='sm'>Submit</Button>
      </DotIndicator>
      <DotIndicator {...getDotIndicatorProps('avatar', 'md')}>
        <Avatar size='md' />
      </DotIndicator>
      <DotIndicator appearance='red'>
        <IconButton aria-label='Settings' icon={Settings} />
      </DotIndicator>
    </div>
  ),
};
