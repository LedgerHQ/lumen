import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useState } from 'react';
import { userEvent, within } from 'storybook/test';
import {
  Home,
  HomeFill,
  Wallet,
  Settings,
  SettingsAlt,
  SettingsAlt2,
  User,
  Bell,
  BellFill,
  Compass,
  Star,
  StarFill,
  Exchange,
  ExchangeFill,
  CreditCard,
  CreditCardFill,
  CoinPercent,
  MoreHorizontal,
  ExpandRight,
} from '../../symbols';
import { Button } from '../Button/Button';
import { Divider } from '../Divider';
import { IconButton } from '../IconButton';
import { InteractiveIcon } from '../InteractiveIcon';
import { SearchInput } from '../SearchInput';
import { Tag } from '../Tag/Tag';
import {
  createSideBar,
  SideBar,
  SideBarHeader,
  SideBarLeading,
  SideBarTrailing,
  SideBarCollapseToggle,
} from './SideBar';
import { SideBarItem } from './SideBarItem';
import {
  SideBarSection,
  SideBarSectionContent,
  SideBarSectionHeader,
  SideBarSectionTitle,
  SideBarSectionTrailing,
} from './SideBarSection';
import { SideBarSubMenu } from './SideBarSubMenu';

const meta = {
  component: SideBar,
  id: 'react-sidebar',
  title: 'Core/SideBar',
  subcomponents: {
    SideBarHeader,
    SideBarLeading,
    SideBarTrailing,
    SideBarItem,
    SideBarSubMenu,
    SideBarSection,
    SideBarSectionHeader,
    SideBarSectionTitle,
    SideBarSectionTrailing,
    SideBarSectionContent,
    SideBarCollapseToggle,
  },
  parameters: {
    layout: 'padded',

    docs: {
      source: {
        language: 'tsx',
        format: true,
        type: 'code',
      },
    },
  },
  argTypes: {
    appearance: {
      control: 'radio',
      options: ['surface', 'transparent'],
    },
    width: {
      control: 'number',
    },
    density: {
      control: 'radio',
      options: ['expanded', 'compact'],
    },
    collapseMode: {
      control: 'radio',
      options: ['rail', 'hidden'],
    },
    collapsed: {
      control: 'boolean',
    },
    defaultCollapsed: {
      control: 'boolean',
    },
    onCollapsedChange: {
      action: 'collapsed changed',
    },
    active: {
      control: 'text',
    },
    defaultActive: {
      control: 'text',
    },
    onActiveChange: {
      action: 'active changed',
    },
    expanded: {
      control: 'object',
    },
    defaultExpanded: {
      control: 'object',
    },
    onExpandedChange: {
      action: 'expanded changed',
    },
    className: {
      control: 'text',
    },
    children: {
      control: false,
    },
  },
} satisfies Meta<typeof SideBar>;

export default meta;
type Story = StoryObj<typeof SideBar>;

export const Base: Story = {
  parameters: {
    backgrounds: { default: 'light' },
  },
  args: {
    active: 'earn',
    defaultCollapsed: false,
  },
  render: (args) => {
    const [active, setActive] = useState(args.active);

    useEffect(() => {
      setActive(args.active);
    }, [args.active]);

    return (
      <div>
        <SideBar
          className='h-560'
          {...args}
          active={active}
          onActiveChange={setActive}
        >
          <SideBarLeading>
            <SideBarItem
              value='home'
              icon={Home}
              activeIcon={HomeFill}
              label='Home'
            />
            <SideBarItem
              value='swap'
              icon={Exchange}
              activeIcon={ExchangeFill}
              label='Swap'
            />
            <SideBarItem
              value='earn'
              icon={CoinPercent}
              activeIcon={CoinPercent}
              label='Earn'
            />
            <SideBarItem
              value='card'
              icon={CreditCard}
              activeIcon={CreditCardFill}
              label='Card'
            />
          </SideBarLeading>
          <SideBarTrailing>
            <SideBarItem
              value='settings'
              icon={SettingsAlt}
              activeIcon={SettingsAlt2}
              label='Settings'
            />
            <SideBarCollapseToggle />
          </SideBarTrailing>
        </SideBar>
      </div>
    );
  },
};

export const CollapsedShowcase: Story = {
  parameters: {
    backgrounds: { default: 'light' },
  },
  render: () => (
    <div className='flex h-480 gap-32'>
      <div>
        <div className='mb-8 body-3 text-muted'>Expanded</div>
        <SideBar
          collapsed={false}
          active='home'
          aria-label='Expanded navigation'
        >
          <SideBarLeading>
            <SideBarItem
              value='home'
              icon={Home}
              activeIcon={HomeFill}
              label='Home'
            />
            <SideBarItem
              value='wallet'
              icon={Wallet}
              activeIcon={Wallet}
              label='Wallet'
            />
            <SideBarItem
              value='discover'
              icon={Compass}
              activeIcon={Compass}
              label='Discover'
            />
          </SideBarLeading>
          <SideBarTrailing>
            <SideBarItem
              value='settings'
              icon={SettingsAlt}
              activeIcon={SettingsAlt2}
              label='Settings'
            />
            <SideBarCollapseToggle />
          </SideBarTrailing>
        </SideBar>
      </div>

      <div>
        <div className='mb-8 body-3 text-muted'>Collapsed</div>
        <SideBar collapsed={true} active='home'>
          <SideBarLeading>
            <SideBarItem
              value='home'
              icon={Home}
              activeIcon={HomeFill}
              label='Home'
            />
            <SideBarItem
              value='wallet'
              icon={Wallet}
              activeIcon={Wallet}
              label='Wallet'
            />
            <SideBarItem
              value='discover'
              icon={Compass}
              activeIcon={Compass}
              label='Discover'
            />
          </SideBarLeading>
          <SideBarTrailing>
            <SideBarItem
              value='settings'
              icon={SettingsAlt}
              activeIcon={SettingsAlt2}
              label='Settings'
            />
            <SideBarCollapseToggle />
          </SideBarTrailing>
        </SideBar>
      </div>
    </div>
  ),
};

export const WithCustomLabel: Story = {
  parameters: {
    backgrounds: { default: 'light' },
  },
  render: () => (
    <div className='h-480'>
      <SideBar defaultActive='home'>
        <SideBarLeading>
          <SideBarItem
            value='home'
            icon={Home}
            activeIcon={HomeFill}
            label='Home'
          />
          <SideBarItem
            value='notifications'
            icon={Bell}
            activeIcon={BellFill}
            label={
              <span className='flex items-center gap-8'>
                <span>Notifications</span>
                <Tag size='sm' label='3' appearance='accent' />
              </span>
            }
            tooltipContent='Notifications (3 new)'
          />
          <SideBarItem
            value='wallet'
            icon={Wallet}
            activeIcon={Wallet}
            label={
              <span className='flex items-center gap-8'>
                <span>Wallet</span>
                <Tag size='sm' label='New' appearance='base' />
              </span>
            }
            tooltipContent='Wallet'
          />
        </SideBarLeading>
        <SideBarTrailing>
          <SideBarItem
            value='settings'
            icon={SettingsAlt}
            activeIcon={SettingsAlt2}
            label='Settings'
          />
          <SideBarCollapseToggle />
        </SideBarTrailing>
      </SideBar>
    </div>
  ),
};

export const WithDisabledItem: Story = {
  parameters: {
    backgrounds: { default: 'light' },
  },
  render: () => (
    <div className='h-480'>
      <SideBar defaultActive='home'>
        <SideBarLeading>
          <SideBarItem
            value='home'
            icon={Home}
            activeIcon={HomeFill}
            label='Home'
          />
          <SideBarItem
            value='wallet'
            icon={Wallet}
            activeIcon={Wallet}
            label='Wallet'
          />
          <SideBarItem
            value='discover'
            icon={Compass}
            activeIcon={Compass}
            label='Discover'
            disabled
          />
        </SideBarLeading>
        <SideBarTrailing>
          <SideBarItem
            value='settings'
            icon={SettingsAlt}
            activeIcon={SettingsAlt2}
            label='Settings'
          />
          <SideBarCollapseToggle />
        </SideBarTrailing>
      </SideBar>
    </div>
  ),
};

export const ControlledState: Story = {
  parameters: {
    backgrounds: { default: 'light' },
  },
  render: () => {
    const [collapsed, setCollapsed] = useState(false);
    const [active, setActive] = useState('home');

    return (
      <div className='flex w-208 flex-col gap-16'>
        <div className='flex items-center gap-8'>
          <span className='body-3 text-muted'>External control:</span>
          <Button
            appearance='base'
            size='sm'
            onClick={() => setCollapsed(!collapsed)}
          >
            {collapsed ? 'Expand' : 'Collapse'}
          </Button>
        </div>
        <div className='h-400'>
          <SideBar
            collapsed={collapsed}
            onCollapsedChange={setCollapsed}
            active={active}
            onActiveChange={setActive}
          >
            <SideBarLeading>
              <SideBarItem
                value='home'
                icon={Home}
                activeIcon={HomeFill}
                label='Home'
              />
              <SideBarItem
                value='wallet'
                icon={Wallet}
                activeIcon={Wallet}
                label='Wallet'
              />
              <SideBarItem
                value='discover'
                icon={Compass}
                activeIcon={Compass}
                label='Discover'
              />
            </SideBarLeading>
            <SideBarTrailing>
              <SideBarItem
                value='settings'
                icon={SettingsAlt}
                activeIcon={SettingsAlt2}
                label='Settings'
              />
              <SideBarCollapseToggle />
            </SideBarTrailing>
          </SideBar>
        </div>
      </div>
    );
  },
};

export const ManyItems: Story = {
  parameters: {
    backgrounds: { default: 'light' },
  },
  render: () => (
    <div className='h-320'>
      <SideBar defaultActive='home'>
        <SideBarLeading>
          <SideBarItem
            value='home'
            icon={Home}
            activeIcon={HomeFill}
            label='Home'
          />
          <SideBarItem
            value='wallet'
            icon={Wallet}
            activeIcon={Wallet}
            label='Wallet'
          />
          <SideBarItem
            value='discover'
            icon={Compass}
            activeIcon={Compass}
            label='Discover'
          />
          <SideBarItem
            value='favorites'
            icon={Star}
            activeIcon={StarFill}
            label='Favorites'
          />
          <SideBarItem
            value='notifications'
            icon={Bell}
            activeIcon={BellFill}
            label='Notifications'
          />
        </SideBarLeading>
        <SideBarTrailing>
          <SideBarItem
            value='profile'
            icon={User}
            activeIcon={User}
            label='Profile'
          />
          <SideBarItem
            value='settings'
            icon={Settings}
            activeIcon={Settings}
            label='Settings'
          />
          <SideBarCollapseToggle />
        </SideBarTrailing>
      </SideBar>
    </div>
  ),
};

type Route = 'home' | 'wallet' | 'settings';
const Nav = createSideBar<Route>();

export const TypesafeFactory: Story = {
  render: () => {
    const [route, setRoute] = useState<Route>('home');

    return (
      <div style={{ height: '500px' }}>
        <Nav.SideBar active={route} onActiveChange={setRoute}>
          <Nav.SideBarLeading>
            <Nav.SideBarItem
              value='home'
              icon={Home}
              activeIcon={HomeFill}
              label='Home'
            />
            <Nav.SideBarItem
              value='wallet'
              icon={Wallet}
              activeIcon={Wallet}
              label='Wallet'
            />
          </Nav.SideBarLeading>
          <Nav.SideBarTrailing>
            <Nav.SideBarItem
              value='settings'
              icon={Settings}
              activeIcon={Settings}
              label='Settings'
            />
            <Nav.SideBarCollapseToggle />
          </Nav.SideBarTrailing>
        </Nav.SideBar>
      </div>
    );
  },
};

export const WithCollapsedTooltip: Story = {
  parameters: {
    backgrounds: { default: 'light' },
  },
  play: async ({ canvasElement }) => {
    await userEvent.hover(
      await within(canvasElement).findByRole('button', { name: 'Wallet' }),
    );
    await within(document.body).findByRole('tooltip');
  },
  render: () => (
    <div className='flex h-480'>
      <SideBar collapsed active='home' aria-label='Collapsed navigation'>
        <SideBarLeading>
          <SideBarItem
            value='home'
            icon={Home}
            activeIcon={HomeFill}
            label='Home'
          />
          <SideBarItem
            value='wallet'
            icon={Wallet}
            activeIcon={Wallet}
            label='Wallet'
          />
          <SideBarItem
            value='discover'
            icon={Compass}
            activeIcon={Compass}
            label='Discover'
          />
        </SideBarLeading>
        <SideBarTrailing>
          <SideBarCollapseToggle />
        </SideBarTrailing>
      </SideBar>
    </div>
  ),
};

export const DensityShowcase: Story = {
  parameters: {
    backgrounds: { default: 'light' },
  },
  render: () => (
    <div className='flex h-400 gap-32'>
      {(['expanded', 'compact'] as const).map((density) => (
        <div key={density}>
          <div className='mb-8 body-3 text-muted'>{density}</div>
          <SideBar
            density={density}
            width={density === 'compact' ? 256 : 208}
            appearance={density === 'compact' ? 'transparent' : 'surface'}
            defaultActive='wallet'
            aria-label={`${density} navigation`}
          >
            <SideBarLeading>
              <SideBarItem value='home' icon={Home} label='Home' />
              <SideBarItem value='wallet' icon={Wallet} label='Wallet' />
              <SideBarItem value='discover' icon={Compass} label='Discover' />
            </SideBarLeading>
          </SideBar>
        </div>
      ))}
    </div>
  ),
};

export const WithTrailingContent: Story = {
  parameters: {
    backgrounds: { default: 'light' },
  },
  render: () => (
    <div className='h-320'>
      <SideBar
        appearance='transparent'
        width={256}
        density='compact'
        defaultActive='notifications'
      >
        <SideBarLeading>
          <SideBarItem
            value='notifications'
            icon={Bell}
            label='Notifications'
            trailingContent={<Tag size='sm' appearance='accent' label='3' />}
          />
          <SideBarItem value='changelog' label='Changelog' />
        </SideBarLeading>
      </SideBar>
    </div>
  ),
};

export const WithRenderLink: Story = {
  parameters: {
    backgrounds: { default: 'light' },
  },
  render: () => (
    <div className='h-320'>
      <SideBar density='compact' width={256} defaultActive='install'>
        <SideBarLeading>
          <SideBarItem
            value='install'
            label='Install'
            render={<a href='#install'>Install</a>}
          />
          <SideBarItem
            value='theming'
            label='Theming'
            render={<a href='#theming'>Theming</a>}
          />
        </SideBarLeading>
      </SideBar>
    </div>
  ),
};

export const WithSubMenu: Story = {
  parameters: {
    backgrounds: { default: 'light' },
  },
  render: () => (
    <div className='h-480'>
      <SideBar
        appearance='transparent'
        width={256}
        density='compact'
        defaultActive='vite'
        defaultExpanded={['getting-started', 'setup']}
        aria-label='Documentation'
      >
        <SideBarLeading>
          <SideBarItem value='getting-started' label='Getting started'>
            <SideBarSubMenu>
              <SideBarItem value='install' label='Install' />
              <SideBarItem value='setup' label='Setup'>
                <SideBarSubMenu>
                  <SideBarItem value='vite' label='Vite' />
                  <SideBarItem value='next' label='Next.js' />
                  <SideBarItem value='expo' label='Expo' />
                </SideBarSubMenu>
              </SideBarItem>
              <SideBarItem value='theming' label='Theming' />
            </SideBarSubMenu>
          </SideBarItem>
          <SideBarItem value='components' label='Components'>
            <SideBarSubMenu>
              <SideBarItem value='button' label='Button' />
              <SideBarItem value='sidebar' label='SideBar' />
            </SideBarSubMenu>
          </SideBarItem>
          <SideBarItem value='tokens' label='Tokens'>
            <SideBarSubMenu>
              <SideBarItem value='colors' label='Colors' />
            </SideBarSubMenu>
          </SideBarItem>
        </SideBarLeading>
      </SideBar>
    </div>
  ),
};

export const WithIconsInTree: Story = {
  parameters: {
    backgrounds: { default: 'light' },
  },
  render: () => (
    <div className='h-480'>
      <SideBar
        appearance='transparent'
        width={256}
        density='compact'
        defaultActive='cards'
        defaultExpanded={['wallet']}
        aria-label='Main'
      >
        <SideBarLeading>
          <SideBarItem
            value='home'
            icon={Home}
            activeIcon={HomeFill}
            label='Home'
          />
          <SideBarItem value='wallet' icon={Wallet} label='Wallet'>
            <SideBarSubMenu>
              <SideBarItem
                value='cards'
                icon={CreditCard}
                activeIcon={CreditCardFill}
                label='Cards'
              />
              <SideBarItem value='earn' icon={CoinPercent} label='Earn' />
            </SideBarSubMenu>
          </SideBarItem>
          <SideBarItem
            value='swap'
            icon={Exchange}
            activeIcon={ExchangeFill}
            label='Swap'
          >
            <SideBarSubMenu>
              <SideBarItem
                value='favorites'
                icon={Star}
                activeIcon={StarFill}
                label='Favorites'
              />
            </SideBarSubMenu>
          </SideBarItem>
          <SideBarItem value='discover' icon={Compass} label='Discover' />
        </SideBarLeading>
      </SideBar>
    </div>
  ),
};

export const WithControlledExpanded: Story = {
  parameters: {
    backgrounds: { default: 'light' },
  },
  render: () => {
    const [expanded, setExpanded] = useState<string[]>(['components']);

    return (
      <div className='flex h-400 flex-col gap-16'>
        <Button
          appearance='base'
          size='sm'
          className='self-start'
          onClick={() => setExpanded([])}
        >
          Collapse all
        </Button>
        <SideBar
          width={256}
          density='compact'
          expanded={expanded}
          onExpandedChange={setExpanded}
          defaultActive='button'
        >
          <SideBarLeading>
            <SideBarItem value='getting-started' label='Getting started'>
              <SideBarSubMenu>
                <SideBarItem value='install' label='Install' />
              </SideBarSubMenu>
            </SideBarItem>
            <SideBarItem value='components' label='Components'>
              <SideBarSubMenu>
                <SideBarItem value='button' label='Button' />
                <SideBarItem value='sidebar' label='SideBar' />
              </SideBarSubMenu>
            </SideBarItem>
            <SideBarItem value='tokens' label='Tokens'>
              <SideBarSubMenu>
                <SideBarItem value='colors' label='Colors' />
              </SideBarSubMenu>
            </SideBarItem>
          </SideBarLeading>
        </SideBar>
      </div>
    );
  },
};

export const WithSections: Story = {
  parameters: {
    backgrounds: { default: 'light' },
  },
  render: () => (
    <div className='h-560'>
      <SideBar
        appearance='transparent'
        width={256}
        density='compact'
        defaultActive='install'
        defaultExpanded={[
          'recents',
          'getting-started',
          'guides',
          'components-section',
          'resources',
        ]}
        className='border-e border-muted-subtle'
        aria-label='Documentation'
      >
        <SideBarHeader>
          <SearchInput placeholder='Search' aria-label='Search documentation' />
          <Divider />
        </SideBarHeader>
        <SideBarLeading>
          <SideBarSection value='recents'>
            <SideBarSectionHeader>
              <SideBarSectionTitle>Recents</SideBarSectionTitle>
              <SideBarSectionTrailing>
                <InteractiveIcon
                  iconType='stroked'
                  icon={MoreHorizontal}
                  size={16}
                  aria-label='Recents options'
                />
              </SideBarSectionTrailing>
            </SideBarSectionHeader>
            <SideBarSectionContent>
              <SideBarItem value='getting-started' label='Getting started'>
                <SideBarSubMenu>
                  <SideBarItem value='install' label='Install' />
                  <SideBarItem value='setup' label='Setup'>
                    <SideBarSubMenu>
                      <SideBarItem value='vite' label='Vite' />
                      <SideBarItem value='next' label='Next.js' />
                    </SideBarSubMenu>
                  </SideBarItem>
                  <SideBarItem value='theming' label='Theming' />
                </SideBarSubMenu>
              </SideBarItem>
              <SideBarItem value='components' label='Components'>
                <SideBarSubMenu>
                  <SideBarItem value='button' label='Button' />
                </SideBarSubMenu>
              </SideBarItem>
            </SideBarSectionContent>
          </SideBarSection>
          <SideBarSection value='guides'>
            <SideBarSectionHeader>
              <SideBarSectionTitle>Guides</SideBarSectionTitle>
            </SideBarSectionHeader>
            <SideBarSectionContent>
              <SideBarItem value='accessibility' label='Accessibility'>
                <SideBarSubMenu>
                  <SideBarItem value='focus' label='Focus' />
                </SideBarSubMenu>
              </SideBarItem>
              <SideBarItem value='migration' label='Migration' />
            </SideBarSectionContent>
          </SideBarSection>
          <SideBarSection value='components-section'>
            <SideBarSectionHeader>
              <SideBarSectionTitle>Components</SideBarSectionTitle>
            </SideBarSectionHeader>
            <SideBarSectionContent>
              <SideBarItem value='card' label='Card' />
              <SideBarItem value='dialog' label='Dialog' />
              <SideBarItem value='list-item' label='List item' />
              <SideBarItem value='search-input' label='Search input' />
              <SideBarItem value='sidebar' label='Sidebar' />
              <SideBarItem value='tabs' label='Tabs' />
              <SideBarItem value='tooltip' label='Tooltip' />
            </SideBarSectionContent>
          </SideBarSection>
          <SideBarSection value='resources'>
            <SideBarSectionHeader>
              <SideBarSectionTitle>Resources</SideBarSectionTitle>
            </SideBarSectionHeader>
            <SideBarSectionContent>
              <SideBarItem value='changelog' label='Changelog' />
              <SideBarItem value='figma' label='Figma library' />
              <SideBarItem value='support' label='Support' />
            </SideBarSectionContent>
          </SideBarSection>
        </SideBarLeading>
      </SideBar>
    </div>
  ),
};

/**
 * With `collapseMode='hidden'`, the collapse toggle hides the whole sidebar. A button outside it reopens it.
 */
export const WithHiddenCollapse: Story = {
  parameters: {
    backgrounds: { default: 'light' },
  },
  render: () => {
    const [collapsed, setCollapsed] = useState(false);
    const [active, setActive] = useState('install');

    return (
      <div className='flex h-560'>
        <SideBar
          appearance='transparent'
          width={256}
          density='compact'
          collapseMode='hidden'
          collapsed={collapsed}
          onCollapsedChange={setCollapsed}
          active={active}
          onActiveChange={setActive}
          defaultExpanded={['getting-started', 'guides', 'components-section']}
          className={collapsed ? undefined : 'border-e border-muted-subtle'}
          aria-label='Documentation'
        >
          <SideBarHeader>
            <SideBarCollapseToggle />
            <SearchInput
              placeholder='Search'
              aria-label='Search documentation'
            />
            <Divider />
          </SideBarHeader>
          <SideBarLeading>
            <SideBarSection value='getting-started'>
              <SideBarSectionHeader>
                <SideBarSectionTitle>Getting started</SideBarSectionTitle>
              </SideBarSectionHeader>
              <SideBarSectionContent>
                <SideBarItem value='install' label='Install' />
                <SideBarItem value='setup' label='Setup'>
                  <SideBarSubMenu>
                    <SideBarItem value='vite' label='Vite' />
                    <SideBarItem value='next' label='Next.js' />
                  </SideBarSubMenu>
                </SideBarItem>
                <SideBarItem value='theming' label='Theming' />
              </SideBarSectionContent>
            </SideBarSection>
            <SideBarSection value='guides'>
              <SideBarSectionHeader>
                <SideBarSectionTitle>Guides</SideBarSectionTitle>
              </SideBarSectionHeader>
              <SideBarSectionContent>
                <SideBarItem value='accessibility' label='Accessibility' />
                <SideBarItem value='migration' label='Migration' />
              </SideBarSectionContent>
            </SideBarSection>
            <SideBarSection value='components-section'>
              <SideBarSectionHeader>
                <SideBarSectionTitle>Components</SideBarSectionTitle>
              </SideBarSectionHeader>
              <SideBarSectionContent>
                <SideBarItem value='card' label='Card' />
                <SideBarItem value='dialog' label='Dialog' />
                <SideBarItem value='sidebar' label='Sidebar' />
                <SideBarItem value='tabs' label='Tabs' />
              </SideBarSectionContent>
            </SideBarSection>
          </SideBarLeading>
        </SideBar>
        <div className='flex flex-1 flex-col gap-16 p-24'>
          <div className='flex items-center gap-8'>
            {collapsed && (
              <IconButton
                appearance='transparent'
                size='sm'
                icon={ExpandRight}
                aria-label='Show sidebar'
                onClick={() => setCollapsed(false)}
              />
            )}
            <h2 className='heading-4-semi-bold text-base capitalize'>
              {active}
            </h2>
          </div>
          <p className='body-2 text-muted'>
            Collapse the sidebar to give the page the full width.
          </p>
        </div>
      </div>
    );
  },
};
