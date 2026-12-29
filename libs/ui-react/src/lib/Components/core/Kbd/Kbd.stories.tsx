import type { Meta, StoryObj } from '@storybook/react-vite';
import { useRef, useState } from 'react';
import { getHotkeyHandler } from '../../../../utils/getHotkeyHandler';
import { toAriaKeyShortcuts } from '../../../../utils/shortcut';
import { useHotkeys } from '../../../../utils/useHotkeys';
import { useShortcutPlatform } from '../../../../utils/useShortcutPlatform';
import { ArrowDown, ArrowUp, Search, Settings, Wallet } from '../../symbols';
import { Button } from '../Button';
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogHeader,
  DialogTrigger,
} from '../Dialog';
import {
  ListItem,
  ListItemContent,
  ListItemDescription,
  ListItemLeading,
  ListItemTitle,
} from '../ListItem';
import { Menu, MenuContent, MenuItem, MenuTrigger } from '../Menu';
import { SearchInput } from '../SearchInput';
import { Spot } from '../Spot';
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

export const WithGlobalSearch: Story = {
  render: function WithGlobalSearchStory() {
    const items = [
      { title: 'Send', description: 'Transfer crypto', icon: ArrowUp },
      { title: 'Receive', description: 'Get your address', icon: ArrowDown },
      { title: 'Accounts', description: 'Balances and history', icon: Wallet },
      { title: 'Settings', description: 'Language, currency', icon: Settings },
    ];
    const platform = useShortcutPlatform();
    const inputRef = useRef<HTMLInputElement>(null);
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [active, setActive] = useState(0);
    const [opened, setOpened] = useState('');
    const results = items.filter(({ title }) =>
      title.toLowerCase().includes(query.toLowerCase()),
    );

    const toggle = (next: boolean): void => {
      setOpen(next);
      setQuery('');
      setActive(0);
    };

    const openResult = (index: number, where = ''): void => {
      const result = results[index];
      if (!result) return;
      setOpened(`Opened ${result.title}${where}`);
      toggle(false);
    };

    const move = (step: number): void =>
      setActive((active + step + results.length) % (results.length || 1));

    useHotkeys([
      [
        ['mod', 'k'],
        (event) => {
          event.stopPropagation();
          toggle(!open);
        },
        { enableInInputs: true },
      ],
    ]);

    return (
      <div className='flex flex-col items-center gap-16'>
        <Dialog open={open} onOpenChange={toggle}>
          <DialogTrigger
            render={
              <Button
                appearance='no-background'
                icon={Search}
                aria-keyshortcuts={toAriaKeyShortcuts(['mod', 'k'], platform)}
              >
                Search <Kbd keys={['mod', 'k']} className='ms-12' />
              </Button>
            }
          />
          <DialogContent
            onOpenAutoFocus={(event) => {
              event.preventDefault();
              inputRef.current?.focus();
            }}
          >
            <DialogHeader
              density='compact'
              title='Search'
              onClose={() => toggle(false)}
            />
            <DialogBody className='gap-16 pt-2'>
              <SearchInput
                ref={inputRef}
                aria-label='Search'
                placeholder='Where to?'
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActive(0);
                }}
                onKeyDown={getHotkeyHandler([
                  ['down', () => move(1), { allowRepeat: true }],
                  ['up', () => move(-1), { allowRepeat: true }],
                  ['enter', () => openResult(active)],
                  [['mod', 'enter'], () => openResult(active, ' in a new tab')],
                ])}
              />
              <div className='flex flex-col gap-4'>
                {results.map(({ title, description, icon }, index) => (
                  <ListItem
                    key={title}
                    active={index === active}
                    onClick={() => openResult(index)}
                  >
                    <ListItemLeading>
                      <Spot icon={icon} size={48} />
                      <ListItemContent>
                        <ListItemTitle>{title}</ListItemTitle>
                        <ListItemDescription>{description}</ListItemDescription>
                      </ListItemContent>
                    </ListItemLeading>
                  </ListItem>
                ))}
                {results.length === 0 && (
                  <p className='body-2 text-muted'>No results</p>
                )}
              </div>
              <div className='flex gap-16 body-3 text-muted'>
                <span className='flex items-center gap-4'>
                  <Kbd keys='up' size='sm' />
                  <Kbd keys='down' size='sm' /> Navigate
                </span>
                <span className='flex items-center gap-4'>
                  <Kbd keys='enter' size='sm' /> Open
                </span>
                <span className='flex items-center gap-4'>
                  <Kbd keys={['mod', 'enter']} size='sm' /> New tab
                </span>
              </div>
            </DialogBody>
          </DialogContent>
        </Dialog>
        <span role='status' className='body-2 text-muted'>
          {opened}
        </span>
      </div>
    );
  },
};
