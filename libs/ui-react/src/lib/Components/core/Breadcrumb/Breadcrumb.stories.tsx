import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { withoutLinkNavigation } from '../../../../../.storybook/withoutLinkNavigation';
import { Breadcrumb, BreadcrumbItem } from './Breadcrumb';
import { getBreadcrumbItems } from './getBreadcrumbItems';

const levels = [
  { href: '/', label: 'Home' },
  ...getBreadcrumbItems(
    '/portfolio/accounts/:currency/:addressType/transactions/:transactionId',
    {
      params: {
        currency: 'bitcoin',
        addressType: 'native-segwit',
        transactionId: 'details',
      },
      labels: {
        portfolio: 'Portfolio',
        accounts: 'Accounts',
        currency: 'Bitcoin',
        addressType: 'Native SegWit',
        transactions: 'Transactions',
        transactionId: 'Details',
      },
    },
  ),
];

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
        subItems={[
          { label: 'Ethereum', href: '#' },
          { label: 'Solana', href: '#' },
        ]}
      >
        Bitcoin
      </BreadcrumbItem>
      <BreadcrumbItem
        subItems={[
          { label: 'Overview', href: '#' },
          { label: 'Staking', href: '#' },
        ]}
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
        subItems={[
          { label: 'Ethereum', href: '#' },
          { label: 'Solana', href: '#' },
          { label: 'XRP', href: '#' },
        ]}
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
    const items = [
      { href: '/', label: 'Home' },
      ...getBreadcrumbItems('/accounts/:accountId/transactions', {
        params: { accountId: 'bitcoin' },
        labels: {
          accounts: 'Accounts',
          accountId: 'Bitcoin',
          transactions: 'Transactions',
        },
      }),
    ];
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

export const WithRouteParams: Story = {
  render: () => {
    const accountNames: Record<string, string> = { '7f3a': 'Main account' };
    // In an app, `params` comes from the router, e.g. `useParams()`.
    const items = getBreadcrumbItems('/app/accounts/:accountId/transactions', {
      params: { accountId: '7f3a' },
      labels: {
        app: 'Home',
        accounts: 'Accounts',
        accountId: ({ accountId }) => accountNames[accountId] ?? accountId,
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
