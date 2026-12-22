import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { withoutLinkNavigation } from '../../../../../.storybook/withoutLinkNavigation';
import { MenuLinkItem } from '../Menu';
import { Breadcrumb, BreadcrumbItem } from './Breadcrumb';
import { getBreadcrumbItems } from './getBreadcrumbItems';

const levels = getBreadcrumbItems(
  '/portfolio/accounts/bitcoin/native-segwit/transactions/details',
  {
    rootLabel: 'Home',
    labels: {
      portfolio: 'Portfolio',
      accounts: 'Accounts',
      bitcoin: 'Bitcoin',
      'native-segwit': 'Native SegWit',
      transactions: 'Transactions',
      details: 'Details',
    },
  },
);

const meta = {
  component: Breadcrumb,
  subcomponents: { BreadcrumbItem },
  id: 'react-breadcrumb',
  title: 'Core/Breadcrumb',
  decorators: [withoutLinkNavigation],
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
} satisfies Meta<typeof Breadcrumb>;

export default meta;
type Story = StoryObj<typeof Breadcrumb>;

export const Base: Story = {
  parameters: { docs: { source: { type: 'dynamic' } } },
  args: {
    maxItems: 4,
  },
  render: (args) => (
    <Breadcrumb {...args}>
      <BreadcrumbItem href='#'>Home</BreadcrumbItem>
      <BreadcrumbItem href='#'>Portfolio</BreadcrumbItem>
      <BreadcrumbItem href='#'>Accounts</BreadcrumbItem>
      <BreadcrumbItem
        href='#'
        subItems={
          <>
            <MenuLinkItem href='#'>Ethereum</MenuLinkItem>
            <MenuLinkItem href='#'>Solana</MenuLinkItem>
          </>
        }
      >
        Bitcoin
      </BreadcrumbItem>
      <BreadcrumbItem
        subItems={
          <>
            <MenuLinkItem href='#'>Overview</MenuLinkItem>
            <MenuLinkItem href='#'>Staking</MenuLinkItem>
          </>
        }
      >
        Transactions
      </BreadcrumbItem>
    </Breadcrumb>
  ),
};

export const WithSubItems: Story = {
  parameters: { docs: { source: { type: 'dynamic' } } },
  render: () => (
    <Breadcrumb>
      <BreadcrumbItem href='#'>Home</BreadcrumbItem>
      <BreadcrumbItem href='#'>Accounts</BreadcrumbItem>
      <BreadcrumbItem
        subItems={
          <>
            <MenuLinkItem href='#'>Ethereum</MenuLinkItem>
            <MenuLinkItem href='#'>Solana</MenuLinkItem>
            <MenuLinkItem href='#'>XRP</MenuLinkItem>
          </>
        }
      >
        Bitcoin
      </BreadcrumbItem>
    </Breadcrumb>
  ),
};

export const WithClickHandler: Story = {
  render: () => (
    <Breadcrumb>
      <BreadcrumbItem href='#' onClick={() => console.log('Home clicked')}>
        Home
      </BreadcrumbItem>
      <BreadcrumbItem
        render={<button type='button' />}
        onClick={() => console.log('Accounts clicked')}
      >
        Accounts
      </BreadcrumbItem>
      <BreadcrumbItem>Bitcoin</BreadcrumbItem>
    </Breadcrumb>
  ),
};

export const WithActiveItem: Story = {
  render: () => {
    const items = getBreadcrumbItems('/accounts/bitcoin/transactions', {
      rootLabel: 'Home',
      labels: {
        accounts: 'Accounts',
        bitcoin: 'Bitcoin',
        transactions: 'Transactions',
      },
    });
    const [activeHref, setActiveHref] = useState('/accounts/bitcoin');

    return (
      <Breadcrumb>
        {items.map(({ href, label }) => (
          <BreadcrumbItem
            key={href}
            href={href}
            active={href === activeHref}
            onClick={(event) => {
              event.preventDefault();
              setActiveHref(href);
            }}
          >
            {label}
          </BreadcrumbItem>
        ))}
      </Breadcrumb>
    );
  },
};

export const MaxItemsShowcase: Story = {
  parameters: { docs: { source: { type: 'dynamic' } } },
  render: () => (
    <div className='flex flex-col gap-16'>
      {[undefined, 5, 3, 2].map((maxItems) => (
        <Breadcrumb key={maxItems ?? 'unset'} maxItems={maxItems}>
          {levels.map(({ href, label }) => (
            <BreadcrumbItem key={href} href={href}>
              {label}
            </BreadcrumbItem>
          ))}
        </Breadcrumb>
      ))}
    </div>
  ),
};

export const ResponsivenessShowcase: Story = {
  parameters: { docs: { source: { type: 'dynamic' } } },
  render: () => (
    <div className='w-256 rounded-sm bg-muted p-8'>
      <Breadcrumb>
        {levels.map(({ href, label }) => (
          <BreadcrumbItem key={href} href={href}>
            {label}
          </BreadcrumbItem>
        ))}
      </Breadcrumb>
    </div>
  ),
};

export const WithPathname: Story = {
  render: () => {
    const items = getBreadcrumbItems('/app/accounts/7f3a/transactions?page=2', {
      basePath: '/app',
      rootLabel: 'Home',
      labels: {
        accounts: 'Accounts',
        '7f3a': 'Main account',
        transactions: 'Transactions',
      },
    });

    return (
      <Breadcrumb>
        {items.map(({ href, label }) => (
          <BreadcrumbItem key={href} href={href}>
            {label}
          </BreadcrumbItem>
        ))}
      </Breadcrumb>
    );
  },
};
