import { Menu as MenuPrimitive } from '@base-ui/react/menu';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { withoutLinkNavigation } from '../../../../../.storybook/withoutLinkNavigation';
import { Duplicate, PenEdit, Trash } from '../../symbols';
import { MoreVertical } from '../../symbols/icons/MoreVertical';
import { Button } from '../Button/Button';
import { IconButton } from '../IconButton';
import {
  createMenuRadioGroup,
  Menu,
  MenuTrigger,
  MenuContent,
  MenuItem,
  MenuLinkItem,
  MenuCheckboxItem,
  MenuSwitchItem,
  MenuRadioItem,
  MenuLabel,
  MenuSeparator,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuRadioGroup,
  MenuGroup,
} from './Menu';

const meta = {
  id: 'react-menu',
  title: 'Core/Menu',
  component: Menu,
  decorators: [withoutLinkNavigation],
  subcomponents: {
    MenuTrigger,
    MenuContent,
    MenuItem,
    MenuLinkItem,
    MenuCheckboxItem,
    MenuSwitchItem,
    MenuRadioItem,
    MenuLabel,
    MenuSeparator,
    MenuSub,
    MenuSubContent,
    MenuSubTrigger,
    MenuRadioGroup,
    MenuGroup,
  },
  parameters: {
    docs: { source: { type: 'code' } },
    layout: 'centered',
    backgrounds: {
      default: 'light',
    },
  },
} satisfies Meta<typeof Menu>;

export default meta;

type Story = StoryObj<typeof Menu>;

export const Base: Story = {
  args: {
    open: undefined,
  },
  render: (args) => (
    <Menu {...args}>
      <MenuTrigger
        render={
          <IconButton
            onClick={() => console.log('Menu clicked')}
            icon={MoreVertical}
            aria-label='Open Menu'
            appearance='gray'
          />
        }
      />
      <MenuContent className='w-208'>
        <MenuItem>Profile</MenuItem>
        <MenuItem>Billing</MenuItem>
        <MenuItem>Team</MenuItem>
        <MenuItem>Subscription</MenuItem>
      </MenuContent>
    </Menu>
  ),
};

export const OpenByDefault: Story = {
  name: 'Open by Default',
  parameters: {
    a11y: {
      config: {
        rules: [
          { id: 'aria-hidden-focus', enabled: false },
          { id: 'aria-valid-attr-value', enabled: false },
        ],
      },
    },
  },
  render: () => (
    <Menu defaultOpen>
      <MenuTrigger
        render={
          <IconButton
            icon={MoreVertical}
            aria-label='Open Menu'
            appearance='gray'
          />
        }
      />
      <MenuContent className='w-208'>
        <MenuGroup>
          <MenuLabel>My Account</MenuLabel>
          <MenuItem>Profile</MenuItem>
          <MenuItem>Billing</MenuItem>
          <MenuItem>Settings</MenuItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuGroup>
          <MenuLabel>Team</MenuLabel>
          <MenuItem>Invite Users</MenuItem>
          <MenuItem>Team Settings</MenuItem>
        </MenuGroup>
      </MenuContent>
    </Menu>
  ),
};

export const WithGroups: Story = {
  name: 'With Groups and Labels',
  render: () => (
    <Menu>
      <MenuTrigger
        render={
          <IconButton
            icon={MoreVertical}
            aria-label='Open Menu'
            appearance='gray'
          />
        }
      />
      <MenuContent className='w-208'>
        <MenuGroup>
          <MenuLabel>My Account</MenuLabel>
          <MenuItem disabled>Profile</MenuItem>
          <MenuItem>Billing</MenuItem>
          <MenuItem>Settings</MenuItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuGroup>
          <MenuLabel>Team</MenuLabel>
          <MenuItem>Invite Users</MenuItem>
          <MenuItem>Team Settings</MenuItem>
        </MenuGroup>
      </MenuContent>
    </Menu>
  ),
};

export const ItemTypeShowcase: Story = {
  render: () => {
    const [showPanel, setShowPanel] = useState(false);
    const [showActivityBar, setShowActivityBar] = useState(true);
    const [notifications, setNotifications] = useState(false);
    const [autoUpdates, setAutoUpdates] = useState(true);
    const [position, setPosition] = useState('bottom');

    return (
      <div className='flex items-start gap-16'>
        <MenuPrimitive.Root open modal={false}>
          <div className='w-208 rounded-sm bg-muted p-8'>
            <MenuGroup>
              <MenuLabel>Appearance</MenuLabel>
              <MenuCheckboxItem
                checked={showPanel}
                onCheckedChange={setShowPanel}
              >
                Show Panel
              </MenuCheckboxItem>
              <MenuCheckboxItem
                checked={showActivityBar}
                onCheckedChange={setShowActivityBar}
              >
                Show Activity Bar
              </MenuCheckboxItem>
            </MenuGroup>
          </div>
        </MenuPrimitive.Root>

        <MenuPrimitive.Root open modal={false}>
          <div className='w-208 rounded-sm bg-muted p-8'>
            <MenuGroup>
              <MenuLabel>Panel Position</MenuLabel>
              <MenuRadioGroup value={position} onValueChange={setPosition}>
                <MenuRadioItem value='top'>Top</MenuRadioItem>
                <MenuRadioItem value='bottom'>Bottom</MenuRadioItem>
                <MenuRadioItem value='right'>Right</MenuRadioItem>
              </MenuRadioGroup>
            </MenuGroup>
          </div>
        </MenuPrimitive.Root>

        <MenuPrimitive.Root open modal={false}>
          <div className='w-208 rounded-sm bg-muted p-8'>
            <MenuGroup>
              <MenuLabel>Notifications</MenuLabel>
              <MenuSwitchItem
                checked={notifications}
                onCheckedChange={setNotifications}
              >
                Notifications
              </MenuSwitchItem>
              <MenuSwitchItem
                checked={autoUpdates}
                onCheckedChange={setAutoUpdates}
              >
                Auto Updates
              </MenuSwitchItem>
            </MenuGroup>
          </div>
        </MenuPrimitive.Root>
      </div>
    );
  },
};

export const WithSubmenu: Story = {
  parameters: { docs: { source: { type: 'dynamic' } } },
  render: () => (
    <Menu>
      <MenuTrigger
        render={
          <Button appearance='gray' size='md'>
            Open Menu
          </Button>
        }
      />
      <MenuContent className='w-208'>
        <MenuItem>New Tab</MenuItem>
        <MenuItem>New Window</MenuItem>
        <MenuSeparator />
        <MenuSub>
          <MenuSubTrigger>Share</MenuSubTrigger>
          <MenuSubContent>
            <MenuItem>Email</MenuItem>
            <MenuItem>Messages</MenuItem>
            <MenuItem>Notes</MenuItem>
          </MenuSubContent>
        </MenuSub>
        <MenuSeparator />
        <MenuItem>Print</MenuItem>
      </MenuContent>
    </Menu>
  ),
};

export const WithLinkItems: Story = {
  parameters: { docs: { source: { type: 'dynamic' } } },
  render: () => (
    <Menu>
      <MenuTrigger
        render={
          <Button appearance='gray' size='md'>
            Open Menu
          </Button>
        }
      />
      <MenuContent className='w-208'>
        <MenuLinkItem href='#accounts'>Accounts</MenuLinkItem>
        <MenuLinkItem href='#settings'>Settings</MenuLinkItem>
        <MenuLinkItem href='#help'>Help center</MenuLinkItem>
      </MenuContent>
    </Menu>
  ),
};

export const Disabled: Story = {
  parameters: { docs: { source: { type: 'dynamic' } } },
  name: 'With Disabled Items',
  render: () => (
    <Menu>
      <MenuTrigger
        render={
          <Button appearance='gray' size='md'>
            Open Menu
          </Button>
        }
      />
      <MenuContent className='w-208'>
        <MenuItem>New Tab</MenuItem>
        <MenuItem disabled>New Window (disabled)</MenuItem>
        <MenuItem>New Private Window</MenuItem>
        <MenuSeparator />
        <MenuItem disabled>Print... (disabled)</MenuItem>
      </MenuContent>
    </Menu>
  ),
};

export const Appearance: Story = {
  parameters: { docs: { source: { type: 'dynamic' } } },
  name: 'Item Appearance',
  render: () => (
    <Menu>
      <MenuTrigger
        render={
          <Button appearance='gray' size='md'>
            Open Menu
          </Button>
        }
      />
      <MenuContent className='w-208'>
        <MenuItem>
          <PenEdit />
          Edit
        </MenuItem>
        <MenuItem>
          <Duplicate />
          Duplicate
        </MenuItem>
        <MenuSeparator />
        <MenuItem appearance='red'>
          <Trash />
          Delete
        </MenuItem>
      </MenuContent>
    </Menu>
  ),
};

export const PositionShowcase: Story = {
  parameters: { docs: { source: { type: 'dynamic' } } },
  render: () => (
    <div className='flex items-center gap-16'>
      <Menu>
        <MenuTrigger
          render={
            <Button appearance='gray' size='md'>
              Top
            </Button>
          }
        />
        <MenuContent side='top' className='w-48'>
          <MenuItem>Profile</MenuItem>
          <MenuItem>Settings</MenuItem>
          <MenuItem>Log out</MenuItem>
        </MenuContent>
      </Menu>

      <Menu>
        <MenuTrigger
          render={
            <Button appearance='gray' size='md'>
              Bottom
            </Button>
          }
        />
        <MenuContent side='bottom' className='w-48'>
          <MenuItem>Profile</MenuItem>
          <MenuItem>Settings</MenuItem>
          <MenuItem>Log out</MenuItem>
        </MenuContent>
      </Menu>

      <Menu>
        <MenuTrigger
          render={
            <Button appearance='gray' size='md'>
              Left
            </Button>
          }
        />
        <MenuContent side='left' className='w-48'>
          <MenuItem>Profile</MenuItem>
          <MenuItem>Settings</MenuItem>
          <MenuItem>Log out</MenuItem>
        </MenuContent>
      </Menu>

      <Menu>
        <MenuTrigger
          render={
            <Button appearance='gray' size='md'>
              Right
            </Button>
          }
        />
        <MenuContent side='right' className='w-48'>
          <MenuItem>Profile</MenuItem>
          <MenuItem>Settings</MenuItem>
          <MenuItem>Log out</MenuItem>
        </MenuContent>
      </Menu>
    </div>
  ),
};

export const CompleteExample: Story = {
  render: () => {
    const [showPanel, setShowPanel] = useState(false);
    const [showActivityBar, setShowActivityBar] = useState(true);
    const [notifications, setNotifications] = useState(false);
    const [position, setPosition] = useState('bottom');

    return (
      <Menu>
        <MenuTrigger
          render={
            <Button appearance='gray' size='md'>
              Settings
            </Button>
          }
        />
        <MenuContent className='w-208'>
          <MenuGroup>
            <MenuLabel>My Account</MenuLabel>
            <MenuItem>Profile</MenuItem>
            <MenuItem>Billing</MenuItem>
            <MenuItem>Settings</MenuItem>
          </MenuGroup>
          <MenuSeparator />
          <MenuGroup>
            <MenuLabel>Appearance</MenuLabel>
            <MenuCheckboxItem
              checked={showPanel}
              onCheckedChange={setShowPanel}
            >
              Show Panel
            </MenuCheckboxItem>
            <MenuCheckboxItem
              checked={showActivityBar}
              onCheckedChange={setShowActivityBar}
            >
              Show Activity Bar
            </MenuCheckboxItem>
          </MenuGroup>
          <MenuSeparator />
          <MenuGroup>
            <MenuLabel>Notifications</MenuLabel>
            <MenuSwitchItem
              checked={notifications}
              onCheckedChange={setNotifications}
            >
              Notifications
            </MenuSwitchItem>
          </MenuGroup>
          <MenuSeparator />
          <MenuGroup>
            <MenuLabel>Position</MenuLabel>
            <MenuRadioGroup value={position} onValueChange={setPosition}>
              <MenuRadioItem value='top'>Top</MenuRadioItem>
              <MenuRadioItem value='bottom'>Bottom</MenuRadioItem>
              <MenuRadioItem value='right'>Right</MenuRadioItem>
            </MenuRadioGroup>
          </MenuGroup>
          <MenuSeparator />
          <MenuSub>
            <MenuSubTrigger>More Tools</MenuSubTrigger>
            <MenuSubContent>
              <MenuItem>Save Page As...</MenuItem>
              <MenuItem>Create Shortcut...</MenuItem>
              <MenuItem>Developer Tools</MenuItem>
            </MenuSubContent>
          </MenuSub>
          <MenuSeparator />
          <MenuItem>Log out</MenuItem>
        </MenuContent>
      </Menu>
    );
  },
};

type Position = 'top' | 'bottom' | 'left' | 'right';
const PositionMenu = createMenuRadioGroup<Position>();

export const TypesafeFactory: Story = {
  render: () => {
    const [position, setPosition] = useState<Position>('bottom');

    return (
      <Menu>
        <MenuTrigger
          render={
            <Button appearance='gray' size='md'>
              Panel Position
            </Button>
          }
        />
        <MenuContent className='w-208'>
          <MenuGroup>
            <MenuLabel>Panel Position</MenuLabel>
            <PositionMenu.MenuRadioGroup
              value={position}
              onValueChange={setPosition}
            >
              <PositionMenu.MenuRadioItem value='top'>
                Top
              </PositionMenu.MenuRadioItem>
              <PositionMenu.MenuRadioItem value='bottom'>
                Bottom
              </PositionMenu.MenuRadioItem>
              <PositionMenu.MenuRadioItem value='left'>
                Left
              </PositionMenu.MenuRadioItem>
              <PositionMenu.MenuRadioItem value='right'>
                Right
              </PositionMenu.MenuRadioItem>
            </PositionMenu.MenuRadioGroup>
          </MenuGroup>
        </MenuContent>
      </Menu>
    );
  },
};
