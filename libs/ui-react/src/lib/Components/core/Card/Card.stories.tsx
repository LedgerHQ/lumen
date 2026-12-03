import { CryptoIcon } from '@ledgerhq/crypto-icons';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Wallet } from '../../symbols';
import { Button } from '../Button/Button';
import { Spot } from '../Spot/Spot';
import { Tag } from '../Tag/Tag';
import {
  Card,
  CardHeader,
  CardLeading,
  CardContent,
  CardContentRow,
  CardContentTitle,
  CardContentDescription,
  CardTrailing,
  CardFooter,
  CardFooterActions,
} from './Card';

const meta = {
  component: Card,
  id: 'react-card',
  title: 'Core/Card',
  subcomponents: {
    CardHeader,
    CardLeading,
    CardTrailing,
    CardContent,
    CardContentRow,
    CardContentTitle,
    CardContentDescription,
    CardFooter,
    CardFooterActions,
  },
  parameters: {
    docs: { source: { type: 'code' } },
    layout: 'centered',
    backgrounds: { default: 'light' },
  },
  argTypes: {
    onClick: { action: 'clicked' },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof Card>;

export const Base: Story = {
  args: {
    className: 'w-320',
    onClick: () => {
      return;
    },
  },
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardLeading>
          <CryptoIcon ledgerId='bitcoin' ticker='BTC' size={48} alt='Bitcoin' />
          <CardContent>
            <CardContentTitle>Bitcoin</CardContentTitle>
            <CardContentDescription>BTC</CardContentDescription>
          </CardContent>
        </CardLeading>
        <CardTrailing>
          <CardContent>
            <CardContentTitle>$43,210.00</CardContentTitle>
            <CardContentDescription>0.5 BTC</CardContentDescription>
          </CardContent>
        </CardTrailing>
      </CardHeader>
      <CardFooter>
        <CardContentDescription>Balance desc</CardContentDescription>
      </CardFooter>
    </Card>
  ),
};

export const WithVerticalLayout: Story = {
  args: {
    className: 'w-112',
    onClick: () => {
      return;
    },
  },
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardLeading className='flex-none flex-col items-start gap-8'>
          <CryptoIcon ledgerId='bitcoin' ticker='BTC' size={48} alt='Bitcoin' />
          <CardContent>
            <CardContentTitle>Title</CardContentTitle>
            <CardContentDescription>Description</CardContentDescription>
          </CardContent>
        </CardLeading>
      </CardHeader>
    </Card>
  ),
};

export const StatesShowcase: Story = {
  args: {
    className: 'w-320',
    onClick: () => {
      return;
    },
  },
  render: (args) => (
    <div className='flex flex-col gap-16'>
      <Card {...args} className='w-320'>
        <CardHeader>
          <CardLeading>
            <CryptoIcon
              ledgerId='bitcoin'
              ticker='BTC'
              size={48}
              alt='Bitcoin'
            />
            <CardContent>
              <CardContentTitle>Interactive (default)</CardContentTitle>
              <CardContentDescription>
                Whole card is clickable
              </CardContentDescription>
            </CardContent>
          </CardLeading>
          <CardTrailing>
            <CardContent>
              <CardContentTitle>BTC</CardContentTitle>
              <CardContentDescription>123.2 BTC</CardContentDescription>
            </CardContent>
          </CardTrailing>
        </CardHeader>
        <CardFooter>
          <CardContentDescription>
            3 assets on 2 networks
          </CardContentDescription>
        </CardFooter>
      </Card>

      <Card {...args} className='w-320' outlined>
        <CardHeader>
          <CardLeading>
            <CryptoIcon
              ledgerId='bitcoin'
              ticker='BTC'
              size={48}
              alt='Bitcoin'
            />
            <CardContent>
              <CardContentTitle>Outlined</CardContentTitle>
              <CardContentDescription>Selected state</CardContentDescription>
            </CardContent>
          </CardLeading>
          <CardTrailing>
            <CardContent>
              <CardContentTitle>BTC</CardContentTitle>
              <CardContentDescription>123.2 BTC</CardContentDescription>
            </CardContent>
          </CardTrailing>
        </CardHeader>
        <CardFooter>
          <CardContentDescription>
            3 assets on 2 networks
          </CardContentDescription>
        </CardFooter>
      </Card>

      <Card {...args} className='w-320' type='info'>
        <CardHeader>
          <CardLeading>
            <CryptoIcon
              ledgerId='bitcoin'
              ticker='BTC'
              size={48}
              alt='Bitcoin'
            />
            <CardContent>
              <CardContentTitle>Info</CardContentTitle>
              <CardContentDescription>Data display only</CardContentDescription>
            </CardContent>
          </CardLeading>
          <CardTrailing>
            <CardContent>
              <CardContentTitle>BTC</CardContentTitle>
              <CardContentDescription>123.2 BTC</CardContentDescription>
            </CardContent>
          </CardTrailing>
        </CardHeader>
        <CardFooter>
          <CardContentDescription>
            3 assets on 2 networks
          </CardContentDescription>
        </CardFooter>
      </Card>

      <Card {...args} className='w-320' disabled>
        <CardHeader>
          <CardLeading>
            <CryptoIcon
              ledgerId='bitcoin'
              ticker='BTC'
              size={48}
              disabled
              alt='Bitcoin'
            />
            <CardContent>
              <CardContentTitle>Disabled</CardContentTitle>
              <CardContentDescription>Non-interactive</CardContentDescription>
            </CardContent>
          </CardLeading>
          <CardTrailing>
            <CardContent>
              <CardContentTitle>BTC</CardContentTitle>
              <CardContentDescription>123.2 BTC</CardContentDescription>
            </CardContent>
          </CardTrailing>
        </CardHeader>
        <CardFooter>
          <CardContentDescription>
            3 assets on 2 networks
          </CardContentDescription>
        </CardFooter>
      </Card>

      <Card {...args} className='w-320' disabled>
        <CardHeader>
          <CardLeading>
            <Wallet size={20} />
            <CardContent>
              <CardContentTitle>Disabled</CardContentTitle>
              <CardContentDescription>Non-interactive</CardContentDescription>
            </CardContent>
          </CardLeading>
          <CardTrailing>
            <CardContent>
              <CardContentTitle>BTC</CardContentTitle>
              <CardContentDescription>123.2 BTC</CardContentDescription>
            </CardContent>
          </CardTrailing>
        </CardHeader>
        <CardFooter>
          <CardContentDescription>
            3 assets on 2 networks
          </CardContentDescription>
        </CardFooter>
      </Card>
    </div>
  ),
};

export const FooterAppearance: Story = {
  parameters: { docs: { source: { type: 'dynamic' } } },
  render: () => (
    <div className='flex flex-col gap-16'>
      <Card type='info' className='w-320'>
        <CardHeader>
          <CardLeading>
            <CryptoIcon
              ledgerId='bitcoin'
              ticker='BTC'
              size={48}
              alt='Bitcoin'
            />
            <CardContent>
              <CardContentTitle>Plain</CardContentTitle>
              <CardContentDescription>
                Muted footer background
              </CardContentDescription>
            </CardContent>
          </CardLeading>
        </CardHeader>
        <CardFooter appearance='plain'>
          <CardContentDescription>
            3 assets on 2 networks
          </CardContentDescription>
        </CardFooter>
      </Card>

      <Card type='info' className='w-320'>
        <CardHeader>
          <CardLeading>
            <CryptoIcon
              ledgerId='bitcoin'
              ticker='BTC'
              size={48}
              alt='Bitcoin'
            />
            <CardContent>
              <CardContentTitle>No background</CardContentTitle>
              <CardContentDescription>
                Blends with the card surface
              </CardContentDescription>
            </CardContent>
          </CardLeading>
        </CardHeader>
        <CardFooter appearance='no-background'>
          <CardContentDescription>
            3 assets on 2 networks
          </CardContentDescription>
        </CardFooter>
      </Card>
    </div>
  ),
};

export const DisabledWithIcon: Story = {
  parameters: { docs: { source: { type: 'dynamic' } } },
  args: {
    className: 'w-320',
    disabled: true,
  },
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardLeading>
          <Wallet size={20} />
          <CardContent>
            <CardContentTitle>My Wallet</CardContentTitle>
            <CardContentDescription>Ethereum</CardContentDescription>
          </CardContent>
        </CardLeading>
        <CardTrailing>
          <CardContent>
            <CardContentTitle>$43,210.00</CardContentTitle>
            <CardContentDescription>0.5 BTC</CardContentDescription>
          </CardContent>
        </CardTrailing>
      </CardHeader>
      <CardFooter>
        <CardContentDescription>2 assets on 1 network</CardContentDescription>
      </CardFooter>
    </Card>
  ),
};

export const DisabledWithSpot: Story = {
  args: {
    className: 'w-320',
    disabled: true,
  },
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardLeading>
          <Spot icon={Wallet} disabled />
          <CardContent>
            <CardContentTitle>My Wallet</CardContentTitle>
            <CardContentDescription>Ethereum</CardContentDescription>
          </CardContent>
        </CardLeading>
        <CardTrailing>
          <CardContent>
            <CardContentTitle>$43,210.00</CardContentTitle>
            <CardContentDescription>0.5 BTC</CardContentDescription>
          </CardContent>
        </CardTrailing>
      </CardHeader>
      <CardFooter>
        <CardContentDescription>2 assets on 1 network</CardContentDescription>
      </CardFooter>
    </Card>
  ),
};

export const ExpandableShowcase: Story = {
  render: () => {
    const [expanded, setExpanded] = useState(false);

    return (
      <div className='flex flex-col gap-16'>
        <Card
          className='w-320'
          type='expandable'
          expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          <CardHeader>
            <CardLeading>
              <CryptoIcon
                ledgerId='bitcoin'
                ticker='BTC'
                size={48}
                alt='Bitcoin'
              />
              <CardContent>
                <CardContentTitle>Expandable Card</CardContentTitle>
                <CardContentDescription>Click to toggle</CardContentDescription>
              </CardContent>
            </CardLeading>
            <CardTrailing>
              <CardContent>
                <CardContentTitle>BTC</CardContentTitle>
                <CardContentDescription>+12.34%</CardContentDescription>
              </CardContent>
            </CardTrailing>
          </CardHeader>
          <CardFooter>
            <CardContentDescription>Network: Ethereum</CardContentDescription>
            <CardContentDescription>Fee: 0.001 ETH</CardContentDescription>
            <CardFooterActions>
              <Button isFull appearance='red' size='sm'>
                Delete
              </Button>
              <Button isFull appearance='base' size='sm'>
                Stake
              </Button>
            </CardFooterActions>
          </CardFooter>
        </Card>
      </div>
    );
  },
};

export const LayoutShowcase: Story = {
  args: {
    className: 'w-320',
    onClick: () => {
      return;
    },
  },
  render: (args) => (
    <div className='flex w-480 flex-col gap-32'>
      <Card {...args} className='w-fit'>
        <CardHeader>
          <CardLeading>
            <CryptoIcon
              ledgerId='bitcoin'
              ticker='BTC'
              size={48}
              alt='Bitcoin'
            />
            <CardContent>
              <CardContentTitle>Fit content</CardContentTitle>
              <CardContentDescription>BTC</CardContentDescription>
            </CardContent>
          </CardLeading>
        </CardHeader>
        <CardFooter>
          <CardContentDescription>Balance: 0.5 BTC</CardContentDescription>
        </CardFooter>
      </Card>

      <Card {...args} className='w-320'>
        <CardHeader>
          <CardLeading>
            <CryptoIcon
              ledgerId='bitcoin'
              ticker='BTC'
              size={48}
              alt='Bitcoin'
            />
            <CardContent>
              <CardContentRow>
                <CardContentTitle>Defined width (320px)</CardContentTitle>
                <Tag size='sm' label='NEW' />
              </CardContentRow>
              <CardContentRow>
                <CardContentDescription>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Quisquam, quos.
                </CardContentDescription>
                <Tag size='sm' label='BTC' appearance='base' />
              </CardContentRow>
            </CardContent>
          </CardLeading>
        </CardHeader>
        <CardFooter>
          <CardContentDescription>Balance: 0.5 BTC</CardContentDescription>
        </CardFooter>
      </Card>

      <Card {...args} className='w-320'>
        <CardHeader>
          <CardLeading>
            <div className='shrink-0'>
              <CryptoIcon
                ledgerId='bitcoin'
                ticker='BTC'
                size={48}
                alt='Bitcoin'
              />
            </div>
            <CardContent>
              <CardContentRow>
                <CardContentTitle>Defined width (320px)</CardContentTitle>
              </CardContentRow>
              <CardContentRow>
                <CardContentDescription>
                  AAAA lorem ipsum dolor sit amet consectetur adipisicing elit.
                </CardContentDescription>
              </CardContentRow>
            </CardContent>
          </CardLeading>
          <CardTrailing>
            <CardContent>
              <CardContentRow>
                <CardContentTitle>Defined width (320px)</CardContentTitle>
                <Tag size='sm' label='NEW' />
              </CardContentRow>
              <CardContentRow>
                <CardContentDescription>
                  Lorem ipsum dolor
                </CardContentDescription>
                <Tag size='sm' label='BTC' appearance='base' />
              </CardContentRow>
            </CardContent>
          </CardTrailing>
        </CardHeader>
        <CardFooter>
          <CardContentDescription>Balance: 0.5 BTC</CardContentDescription>
        </CardFooter>
      </Card>

      <Card {...args} className='w-full'>
        <CardHeader>
          <CardLeading>
            <CryptoIcon
              ledgerId='bitcoin'
              ticker='BTC'
              size={48}
              alt='Bitcoin'
            />
            <CardContent>
              <CardContentTitle>Full width (fills parent)</CardContentTitle>
              <CardContentDescription>BTC</CardContentDescription>
            </CardContent>
          </CardLeading>
          <CardTrailing>
            <CardContent>
              <CardContentTitle>$43,210.00</CardContentTitle>
              <CardContentDescription>0.5 BTC</CardContentDescription>
            </CardContent>
          </CardTrailing>
        </CardHeader>
        <CardFooter>
          <CardContentDescription>Balance: 0.5 BTC</CardContentDescription>
        </CardFooter>
      </Card>
    </div>
  ),
};

export const NumberOfLinesShowcase: Story = {
  render: () => (
    <div className='flex w-480 flex-col gap-32'>
      <Card type='info' className='w-320'>
        <CardHeader>
          <CardLeading>
            <CryptoIcon
              ledgerId='bitcoin'
              ticker='BTC'
              size={48}
              alt='Bitcoin'
            />
            <CardContent>
              <CardContentTitle>
                A very long card title that does not fit on a single line
              </CardContentTitle>
              <CardContentDescription>
                A very long card description that keeps going well past the
                width of the card
              </CardContentDescription>
            </CardContent>
          </CardLeading>
        </CardHeader>
      </Card>

      <Card type='info' className='w-320'>
        <CardHeader>
          <CardLeading>
            <CryptoIcon
              ledgerId='bitcoin'
              ticker='BTC'
              size={48}
              alt='Bitcoin'
            />
            <CardContent>
              <CardContentTitle numberOfLines={2}>
                A very long card title that should be truncated at 2 lines, but
                not at 3 lines
              </CardContentTitle>
              <CardContentDescription numberOfLines={3}>
                A very long card description that keeps going well past the
                width of the card and should be truncated at 3 lines but should
                not be truncated at 2 lines
              </CardContentDescription>
            </CardContent>
          </CardLeading>
        </CardHeader>
      </Card>

      <Card type='info' className='w-320'>
        <CardHeader>
          <CardLeading>
            <CryptoIcon
              ledgerId='bitcoin'
              ticker='BTC'
              size={48}
              alt='Bitcoin'
            />
            <CardContent>
              <CardContentTitle numberOfLines={0}>
                A very long card title that does not fit on a single line but it
                will never truncate because numberOfLines is set to 0.
              </CardContentTitle>
              <CardContentDescription numberOfLines={0}>
                A very long card description that should keep going well past
                the width of the card but it will never truncate because
                numberOfLines is set to 0.
              </CardContentDescription>
            </CardContent>
          </CardLeading>
        </CardHeader>
      </Card>
    </div>
  ),
};

export const CompositionsShowcase: Story = {
  args: {
    className: 'w-320',
    onClick: () => {
      return;
    },
  },
  render: (args) => {
    const [expanded, setExpanded] = useState(false);

    return (
      <div className='flex flex-col gap-16'>
        <Card {...args} className='w-320' type='info'>
          <CardHeader>
            <CardLeading>
              <CryptoIcon
                ledgerId='bitcoin'
                ticker='BTC'
                size={48}
                alt='Bitcoin'
              />
              <CardContent>
                <CardContentTitle>Account 1</CardContentTitle>
                <CardContentDescription>Ethereum</CardContentDescription>
              </CardContent>
            </CardLeading>
            <CardTrailing>
              <Button appearance='base' size='sm'>
                Buy
              </Button>
            </CardTrailing>
          </CardHeader>
          <CardFooter>
            <CardLeading>
              <CardContentDescription>
                3 assets on 2 networks
              </CardContentDescription>
            </CardLeading>
          </CardFooter>
        </Card>

        <Card {...args} className='w-320'>
          <CardHeader>
            <CardLeading>
              <CryptoIcon
                ledgerId='bitcoin'
                ticker='BTC'
                size={48}
                alt='Bitcoin'
              />
              <CardContent>
                <CardContentTitle>Bitcoin</CardContentTitle>
                <CardContentDescription>BTC</CardContentDescription>
              </CardContent>
            </CardLeading>
            <CardTrailing>
              <CardContent>
                <CardContentTitle>$43,210.00</CardContentTitle>
                <CardContentDescription>0.5 BTC</CardContentDescription>
              </CardContent>
            </CardTrailing>
          </CardHeader>
          <CardFooter>
            <CardContentDescription>
              1 asset on 1 network
            </CardContentDescription>
          </CardFooter>
        </Card>

        <Card {...args} className='w-320'>
          <CardHeader>
            <CardLeading>
              <Spot icon={Wallet} />
              <CardContent>
                <CardContentTitle>Bitcoin</CardContentTitle>
                <CardContentDescription>BTC</CardContentDescription>
              </CardContent>
            </CardLeading>
            <CardTrailing>
              <CardContent>
                <CardContentTitle>$43,210.00</CardContentTitle>
                <CardContentDescription>0.5 BTC</CardContentDescription>
              </CardContent>
            </CardTrailing>
          </CardHeader>
          <CardFooter>
            <CardContentDescription>
              1 asset on 1 network
            </CardContentDescription>
          </CardFooter>
        </Card>

        <Card {...args} className='w-320'>
          <CardHeader>
            <CardLeading>
              <CryptoIcon
                ledgerId='bitcoin'
                ticker='BTC'
                size={48}
                alt='Bitcoin'
              />
              <CardContent>
                <CardContentTitle>My Wallet</CardContentTitle>
                <CardContentDescription>Ethereum</CardContentDescription>
              </CardContent>
            </CardLeading>
            <CardTrailing>
              <Tag label='Active' />
            </CardTrailing>
          </CardHeader>
          <CardFooter>
            <CardContentDescription>
              2 assets on 1 network
            </CardContentDescription>
          </CardFooter>
        </Card>

        <Card {...args} className='w-320'>
          <CardHeader>
            <CardLeading>
              <CryptoIcon
                ledgerId='bitcoin'
                ticker='BTC'
                size={48}
                alt='Bitcoin'
              />
              <CardContent>
                <CardContentRow>
                  <CardContentTitle>Bitcoin</CardContentTitle>
                  <Tag size='sm' label='Staking' appearance='base' />
                </CardContentRow>
                <CardContentRow>
                  <CardContentDescription>BTC</CardContentDescription>
                  <Tag size='sm' label='5.2% APY' appearance='warning' />
                </CardContentRow>
              </CardContent>
            </CardLeading>
            <CardTrailing>
              <CardContent>
                <CardContentRow>
                  <CardContentTitle>$43,210.00</CardContentTitle>
                </CardContentRow>
                <CardContentDescription>0.5 BTC</CardContentDescription>
              </CardContent>
            </CardTrailing>
          </CardHeader>
          <CardFooter>
            <CardContentDescription>
              1 asset on 1 network
            </CardContentDescription>
          </CardFooter>
        </Card>

        <Card {...args} className='w-320'>
          <CardHeader>
            <CardLeading>
              <CardContent>
                <CardContentTitle>Total Balance</CardContentTitle>
                <CardContentDescription>All accounts</CardContentDescription>
              </CardContent>
            </CardLeading>
            <CardTrailing>
              <CardContent>
                <CardContentTitle>$43,210.00</CardContentTitle>
                <CardContentDescription>+2.4%</CardContentDescription>
              </CardContent>
            </CardTrailing>
          </CardHeader>
          <CardFooter>
            <CardContentDescription>
              3 assets on 2 networks
            </CardContentDescription>
          </CardFooter>
        </Card>

        <Card {...args} className='w-320' type='info'>
          <CardHeader>
            <CardLeading>
              <CryptoIcon
                ledgerId='bitcoin'
                ticker='BTC'
                size={48}
                alt='Bitcoin'
              />
              <CardContent>
                <CardContentTitle>Staking</CardContentTitle>
                <CardContentDescription>Earn rewards</CardContentDescription>
              </CardContent>
            </CardLeading>
            <CardTrailing>
              <CardContent>
                <CardContentTitle>5.2%</CardContentTitle>
                <CardContentDescription>APY</CardContentDescription>
              </CardContent>
            </CardTrailing>
          </CardHeader>
          <CardFooter>
            <CardFooterActions>
              <Button isFull appearance='transparent' size='sm'>
                Sell
              </Button>
              <Button isFull appearance='base' size='sm'>
                Stake now
              </Button>
            </CardFooterActions>
          </CardFooter>
        </Card>

        <Card {...args} className='w-320' type='info'>
          <CardHeader>
            <CardLeading>
              <CryptoIcon
                ledgerId='bitcoin'
                ticker='BTC'
                size={48}
                alt='Bitcoin'
              />
              <CardContent>
                <CardContentTitle>My Wallet</CardContentTitle>
                <CardContentDescription>Ethereum</CardContentDescription>
              </CardContent>
            </CardLeading>
            <CardTrailing>
              <Button appearance='base' size='sm'>
                Send
              </Button>
            </CardTrailing>
          </CardHeader>
          <CardFooter>
            <CardContentDescription>
              2 assets on 1 network
            </CardContentDescription>
          </CardFooter>
        </Card>

        <Card
          {...args}
          className='w-320'
          type='expandable'
          expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          <CardHeader>
            <CardLeading>
              <CryptoIcon
                ledgerId='bitcoin'
                ticker='BTC'
                size={48}
                alt='Bitcoin'
              />
              <CardContent>
                <CardContentTitle>Bitcoin</CardContentTitle>
                <CardContentDescription>BTC</CardContentDescription>
              </CardContent>
            </CardLeading>
            <CardTrailing>
              <CardContent>
                <CardContentTitle>$43,210.00</CardContentTitle>
                <CardContentDescription>0.5 BTC</CardContentDescription>
              </CardContent>
            </CardTrailing>
          </CardHeader>
          <CardFooter>
            <CardContentDescription>Fee: 0.001 ETH</CardContentDescription>
            <CardFooterActions>
              <Button isFull appearance='transparent' size='sm'>
                Cancel
              </Button>
              <Button isFull appearance='base' size='sm'>
                Confirm
              </Button>
            </CardFooterActions>
          </CardFooter>
        </Card>

        <Card {...args} className='w-320'>
          <CardHeader>
            <CardLeading>
              <CardContent>
                <CardContentDescription>BTC</CardContentDescription>
                <CardContentTitle>Bitcoin</CardContentTitle>
              </CardContent>
            </CardLeading>
          </CardHeader>
        </Card>
      </div>
    );
  },
};
