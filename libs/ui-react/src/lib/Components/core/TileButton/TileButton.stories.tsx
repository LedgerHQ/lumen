import type { Meta, StoryObj } from '@storybook/react-vite';
import { Settings, Plus, User, Apps, Home, Bell, Cart } from '../../symbols';
import { TileButton } from './TileButton';

const iconOptions = {
  Settings,
  Plus,
  User,
  Apps,
  Home,
  Bell,
  Cart,
};

const meta = {
  component: TileButton,
  id: 'react-tilebutton',
  title: 'Core/TileButton',
  parameters: {
    layout: 'centered',
    backgrounds: { default: 'light' },
    docs: {
      source: {
        language: 'tsx',
        format: true,
        type: 'code',
      },
    },
  },
  argTypes: {
    icon: {
      options: Object.keys(iconOptions),
      mapping: iconOptions,
      control: { type: 'select' },
    },
    appearance: {
      options: ['gray', 'red'],
      control: { type: 'select' },
    },
    onClick: {
      action: 'clicked',
    },
  },
} satisfies Meta<typeof TileButton>;

export default meta;
type Story = StoryObj<typeof TileButton>;

export const Base: Story = {
  parameters: {
    docs: { source: { type: 'dynamic' } },
    jsx: {
      functionValue: (fn: unknown) =>
        Object.entries(iconOptions).find(([, icon]) => icon === fn)?.[0] ??
        '() => {}',
    },
  },
  args: {
    icon: Settings,
    children: 'Settings',
  },
};

export const AppearanceShowcase: Story = {
  render: () => (
    <div className='flex flex-col gap-16'>
      <div className='flex gap-16'>
        <TileButton icon={Settings}>Gray</TileButton>
        <TileButton icon={Settings} appearance='red'>
          Red
        </TileButton>
      </div>
    </div>
  ),
};

export const DisabledShowcase: Story = {
  render: () => (
    <div className='flex gap-16'>
      <div className='flex gap-16'>
        <TileButton icon={Settings} disabled>
          Gray disabled
        </TileButton>
        <TileButton icon={Settings} appearance='red' disabled>
          Red disabled
        </TileButton>
      </div>
    </div>
  ),
};

export const IconsShowcase: Story = {
  render: () => (
    <div className='grid grid-cols-4 gap-16'>
      <TileButton icon={Settings} isFull>
        Settings
      </TileButton>
      <TileButton icon={User} isFull>
        Profile
      </TileButton>
      <TileButton icon={Plus} isFull>
        Add
      </TileButton>
      <TileButton icon={Apps} isFull>
        Apps
      </TileButton>
    </div>
  ),
};

export const GridLayout: Story = {
  render: () => (
    <div className='grid grid-cols-3 gap-8'>
      <TileButton icon={Plus}>Buy</TileButton>
      <TileButton icon={Settings}>Settings</TileButton>
      <TileButton icon={User}>Profile</TileButton>
      <TileButton icon={Apps}>Apps</TileButton>
    </div>
  ),
};

export const WidthShowcase: Story = {
  render: () => (
    <div className='flex w-320 flex-col items-start gap-8 rounded-md p-16'>
      <TileButton icon={Settings}>Default width</TileButton>
      <TileButton icon={Settings} isFull>
        Full width (isFull)
      </TileButton>
    </div>
  ),
};

export const TruncationShowcase: Story = {
  render: () => (
    <div className='flex gap-16'>
      <div className='w-80'>
        <TileButton icon={Settings} isFull>
          Very long label text
        </TileButton>
      </div>
    </div>
  ),
};

export const RenderProp: Story = {
  render: () => (
    <div className='flex gap-16'>
      <TileButton icon={Settings} render={<a href='#settings' />}>
        Settings
      </TileButton>
      <TileButton icon={User} render={<a href='#profile' />}>
        Profile
      </TileButton>
    </div>
  ),
};
