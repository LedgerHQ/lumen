import { toAriaKeyShortcuts } from '@ledgerhq/lumen-utils-shared';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useShortcutPlatform } from '../../../../utils/useShortcutPlatform';
import { Search } from '../../symbols';
import { Button } from '../Button';
import { Menu, MenuContent, MenuItem, MenuTrigger } from '../Menu';
import { SearchInput } from '../SearchInput';
import { Kbd } from './Kbd';

const meta = {
  component: Kbd,
  id: 'react-kbd',
  title: 'Core/Kbd',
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
} satisfies Meta<typeof Kbd>;

export default meta;
type Story = StoryObj<typeof Kbd>;

export const Base: Story = {
  parameters: { docs: { source: { type: 'dynamic' } } },
  args: {
    keys: ['mod', 'k'],
    size: 'md',
  },
};

export const KeysShowcase: Story = {
  parameters: { docs: { source: { type: 'dynamic' } } },
  render: () => (
    <div className='flex items-center gap-8'>
      <Kbd keys='escape' />
      <Kbd keys={['mod', 'k']} />
      <Kbd keys={['mod', 'shift', 'p']} />
    </div>
  ),
};

export const SizeShowcase: Story = {
  parameters: { docs: { source: { type: 'dynamic' } } },
  render: () => (
    <div className='flex items-center gap-8'>
      <Kbd keys={['mod', 'k']} size='sm' />
      <Kbd keys={['mod', 'k']} size='md' />
    </div>
  ),
};

export const PlatformShowcase: Story = {
  parameters: { docs: { source: { type: 'dynamic' } } },
  render: () => (
    <div className='grid grid-cols-2 justify-items-start gap-8'>
      <Kbd keys={['mod', 'k']} platform='mac' />
      <Kbd keys={['mod', 'k']} platform='other' />
      <Kbd keys={['mod', 'alt', 'shift', 'p']} platform='mac' />
      <Kbd keys={['mod', 'alt', 'shift', 'p']} platform='other' />
      <Kbd keys='enter' platform='mac' />
      <Kbd keys='enter' platform='other' />
      <Kbd keys='tab' platform='mac' />
      <Kbd keys='tab' platform='other' />
      <Kbd keys='backspace' platform='mac' />
      <Kbd keys='backspace' platform='other' />
      <Kbd keys='escape' platform='mac' />
      <Kbd keys='escape' platform='other' />
    </div>
  ),
};

export const WithComponents: Story = {
  render: function WithComponentsStory() {
    const platform = useShortcutPlatform();
    const search = toAriaKeyShortcuts(['mod', 'k'], platform);
    const copy = toAriaKeyShortcuts(['mod', 'c'], platform);
    const paste = toAriaKeyShortcuts(['mod', 'v'], platform);

    return (
      <div className='flex w-320 flex-col items-start gap-24'>
        <SearchInput
          className='w-full'
          placeholder='Search'
          aria-label='Search'
          aria-keyshortcuts={search}
          suffix={<Kbd keys={['mod', 'k']} />}
        />
        <Button
          appearance='transparent'
          size='sm'
          icon={Search}
          aria-keyshortcuts={search}
        >
          Search <Kbd keys={['mod', 'k']} size='sm' className='ms-12' />
        </Button>
        <Menu>
          <MenuTrigger
            render={
              <Button appearance='gray' size='sm'>
                Open menu
              </Button>
            }
          />
          <MenuContent className='w-208'>
            <MenuItem aria-keyshortcuts={copy}>
              Copy <Kbd keys={['mod', 'c']} size='sm' className='ms-auto' />
            </MenuItem>
            <MenuItem aria-keyshortcuts={paste}>
              Paste <Kbd keys={['mod', 'v']} size='sm' className='ms-auto' />
            </MenuItem>
          </MenuContent>
        </Menu>
        <p className='body-2 text-base'>
          Press <Kbd keys='escape' size='sm' /> to close the dialog.
        </p>
      </div>
    );
  },
};
