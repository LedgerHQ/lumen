import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import {
  CheckmarkCircleFill,
  ChevronLeft,
  ChevronRight,
  DeleteCircleFill,
  Gift,
  InformationFill,
  WarningFill,
} from '../../symbols';
import { Button } from '../Button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPageIndicator,
  CarouselPrevious,
} from '../Carousel';
import { IconButton } from '../IconButton';
import { Link } from '../Link';
import {
  Banner,
  BannerActions,
  BannerContent,
  BannerDescription,
  BannerTitle,
  BannerTrailing,
} from './Banner';

const appearances = [
  { appearance: 'gray', icon: InformationFill },
  { appearance: 'accent', icon: InformationFill },
  { appearance: 'red', icon: DeleteCircleFill },
  { appearance: 'green', icon: CheckmarkCircleFill },
  { appearance: 'yellow', icon: WarningFill },
] as const;

const iconOptions = {
  InformationFill,
  CheckmarkCircleFill,
  WarningFill,
  DeleteCircleFill,
  Gift,
};

const meta = {
  component: Banner,
  id: 'react-banner',
  title: 'Core/Banner',
  subcomponents: {
    BannerContent,
    BannerTitle,
    BannerDescription,
    BannerActions,
    BannerTrailing,
  },
  decorators: [
    (Story, { parameters }) =>
      parameters.layout === 'fullscreen' ? (
        <Story />
      ) : (
        <div className='w-560'>
          <Story />
        </div>
      ),
  ],
  argTypes: {
    icon: {
      options: Object.keys(iconOptions),
      mapping: iconOptions,
      control: { type: 'select' },
    },
  },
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
} satisfies Meta<typeof Banner>;

export default meta;
type Story = StoryObj<typeof Banner>;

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
    appearance: 'yellow',
    layout: 'inline',
    icon: WarningFill,
    onClose: () => undefined,
  },
  render: (args) => (
    <Banner {...args}>
      <BannerContent>
        <BannerTitle>Network congestion</BannerTitle>
        <BannerDescription>
          Transactions may take longer than usual to confirm.
        </BannerDescription>
      </BannerContent>
    </Banner>
  ),
};

export const GlobalAppearanceShowcase: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <div className='flex flex-col gap-24 py-24'>
      <Banner layout='global' aria-label='Announcement'>
        <BannerContent>
          <BannerDescription>Label</BannerDescription>
          <BannerActions>
            <Link appearance='base' size='sm' href='#' underline>
              Label
            </Link>
          </BannerActions>
        </BannerContent>
      </Banner>
      <Banner layout='global' aria-label='Announcement'>
        <BannerContent>
          <BannerDescription>Label</BannerDescription>
          <BannerActions>
            <Button appearance='base' size='sm'>
              Label
            </Button>
          </BannerActions>
        </BannerContent>
      </Banner>
    </div>
  ),
};

export const AppearanceShowcase: Story = {
  render: () => (
    <div className='flex flex-col gap-32'>
      <div className='flex flex-col gap-16'>
        {appearances.map(({ appearance, icon }) => (
          <Banner
            key={appearance}
            appearance={appearance}
            icon={icon}
            onClose={() => undefined}
          >
            <BannerContent>
              <BannerTitle>Title</BannerTitle>
              <BannerDescription>
                Description of the {appearance} inline banner.
              </BannerDescription>
            </BannerContent>
          </Banner>
        ))}
      </div>
      <div className='flex flex-col gap-16'>
        {appearances.map(({ appearance }) => (
          <Banner
            key={appearance}
            layout='global'
            appearance={appearance}
            aria-label='Announcement'
            onClose={() => undefined}
          >
            <BannerContent>
              <BannerDescription>
                Description of the {appearance} global banner.
              </BannerDescription>
            </BannerContent>
          </Banner>
        ))}
      </div>
    </div>
  ),
};

export const LayoutShowcase: Story = {
  parameters: { docs: { source: { type: 'dynamic' } } },
  render: () => (
    <div className='flex flex-col gap-32'>
      <Banner
        appearance='accent'
        onClose={() => undefined}
        icon={InformationFill}
      >
        <BannerContent>
          <BannerTitle>Ledger Live 3.0 is out</BannerTitle>
          <BannerDescription>
            Update to get the new portfolio view.
          </BannerDescription>
        </BannerContent>
      </Banner>
      <Banner
        layout='global'
        appearance='accent'
        aria-label='Announcement'
        onClose={() => undefined}
      >
        <BannerContent>
          <BannerDescription>
            Ledger Live 3.0 is out. Update to get the new portfolio view.
          </BannerDescription>
        </BannerContent>
      </Banner>
    </div>
  ),
};

export const WithIcon: Story = {
  render: () => (
    <div className='flex flex-col gap-32'>
      <Banner appearance='red' icon={DeleteCircleFill}>
        <BannerContent>
          <BannerTitle>Transaction failed</BannerTitle>
          <BannerDescription>
            The network rejected the transaction. Try again with a higher fee.
          </BannerDescription>
        </BannerContent>
      </Banner>
      <Banner appearance='accent' icon={Gift}>
        <BannerContent>
          <BannerTitle>Referral program</BannerTitle>
          <BannerDescription>
            Invite a friend and you both get a reward.
          </BannerDescription>
        </BannerContent>
      </Banner>
      <Banner
        layout='global'
        appearance='green'
        aria-label='Sync status'
        icon={CheckmarkCircleFill}
      >
        <BannerContent>
          <BannerDescription>Your accounts are synced.</BannerDescription>
        </BannerContent>
      </Banner>
    </div>
  ),
};

export const WithActions: Story = {
  render: () => (
    <div className='flex flex-col gap-32'>
      <Banner appearance='yellow' icon={WarningFill} onClose={() => undefined}>
        <BannerContent>
          <BannerTitle>Verify your email</BannerTitle>
          <BannerDescription>
            Verify your email address to keep using every feature.
          </BannerDescription>
          <BannerActions>
            <Button appearance='transparent' size='sm'>
              Verify now
            </Button>
            <Button appearance='no-background' size='sm'>
              Later
            </Button>
          </BannerActions>
        </BannerContent>
      </Banner>
      <Banner
        layout='global'
        appearance='yellow'
        aria-label='Email verification'
        icon={WarningFill}
        onClose={() => undefined}
      >
        <BannerContent>
          <BannerDescription>
            Verify your email address to keep using every feature.
          </BannerDescription>
          <BannerActions>
            <Button appearance='transparent' size='sm'>
              Verify now
            </Button>
          </BannerActions>
        </BannerContent>
      </Banner>
    </div>
  ),
};

export const WithTrailing: Story = {
  render: () => {
    const messages = [
      'Ledger Live 3.0 is out.',
      'Staking rewards are now paid weekly.',
      'Scheduled maintenance tonight from 2:00 to 4:00 AM UTC.',
    ];
    const [index, setIndex] = useState(0);

    return (
      <div className='flex flex-col gap-32'>
        <Banner
          layout='global'
          appearance='accent'
          aria-label='Announcements'
          onClose={() => undefined}
        >
          <BannerContent>
            <BannerDescription>{messages[index]}</BannerDescription>
          </BannerContent>
          <BannerTrailing>
            <IconButton
              appearance='transparent'
              size='xs'
              icon={ChevronLeft}
              aria-label='Previous announcement'
              disabled={index === 0}
              onClick={() => setIndex(index - 1)}
            />
            <IconButton
              appearance='transparent'
              size='xs'
              icon={ChevronRight}
              aria-label='Next announcement'
              disabled={index === messages.length - 1}
              onClick={() => setIndex(index + 1)}
            />
          </BannerTrailing>
        </Banner>
        <Banner icon={InformationFill} onClose={() => undefined}>
          <BannerContent>
            <BannerTitle>New fee settings</BannerTitle>
            <BannerDescription>
              You can now pick the network fee for each transaction.
            </BannerDescription>
          </BannerContent>
          <BannerTrailing>
            <Link appearance='base' size='sm' href='#'>
              Learn more
            </Link>
          </BannerTrailing>
        </Banner>
      </div>
    );
  },
};

export const WithCarousel: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Banner
      layout='bar'
      appearance='accent'
      aria-label='Announcements'
      className='group/banner'
      onClose={() => {}}
    >
      <Carousel
        loop
        itemsPerView={1}
        aria-label='Announcements'
        className='col-span-full grid grid-cols-subgrid items-center'
      >
        <div className='col-start-2 flex min-w-0 flex-col gap-8'>
          <CarouselContent className='items-center'>
            <CarouselItem>
              <BannerContent>
                <BannerDescription>
                  Ledger Live 3.0 is out.{' '}
                  <Link href='#' appearance='base' size='sm'>
                    See what’s new
                  </Link>
                </BannerDescription>
              </BannerContent>
            </CarouselItem>
            <CarouselItem>
              <BannerContent>
                <BannerDescription>
                  Maintenance on Sunday, 02:00–04:00 UTC.
                </BannerDescription>
              </BannerContent>
            </CarouselItem>
            <CarouselItem>
              <BannerContent>
                <BannerDescription>
                  The Help Center is now in Japanese.
                </BannerDescription>
              </BannerContent>
            </CarouselItem>
          </CarouselContent>
          <CarouselPageIndicator />
        </div>
        <BannerTrailing className='opacity-0 transition-opacity duration-200 group-hover/banner:opacity-100 has-focus-visible:opacity-100'>
          <CarouselPrevious />
          <CarouselNext />
        </BannerTrailing>
      </Carousel>
    </Banner>
  ),
};

export const WithClose: Story = {
  render: () => {
    const [visible, setVisible] = useState(true);

    if (!visible) {
      return (
        <Button size='sm' onClick={() => setVisible(true)}>
          Show banner
        </Button>
      );
    }

    return (
      <Banner
        appearance='green'
        icon={CheckmarkCircleFill}
        onClose={() => setVisible(false)}
        closeAriaLabel='Dismiss backup confirmation'
      >
        <BannerContent>
          <BannerTitle>Backup complete</BannerTitle>
          <BannerDescription>
            Your recovery phrase is saved. You can close this message.
          </BannerDescription>
        </BannerContent>
      </Banner>
    );
  },
};

export const ResponsivenessShowcase: Story = {
  render: () => (
    <div className='flex flex-col gap-32'>
      <div className='w-320'>
        <Banner
          appearance='red'
          icon={DeleteCircleFill}
          onClose={() => undefined}
        >
          <BannerContent>
            <BannerTitle>
              Transaction failed because the network did not confirm it in time
            </BannerTitle>
            <BannerDescription>
              The fee was too low for the current network load. Try again with a
              higher fee, or wait until the network is less busy.
            </BannerDescription>
            <BannerActions>
              <Button appearance='transparent' size='sm'>
                Try again
              </Button>
              <Button appearance='no-background' size='sm'>
                Cancel
              </Button>
            </BannerActions>
          </BannerContent>
        </Banner>
      </div>
      <Banner
        layout='global'
        appearance='gray'
        aria-label='Maintenance'
        onClose={() => undefined}
      >
        <BannerContent>
          <BannerDescription>
            Scheduled maintenance tonight from 2:00 to 4:00 AM UTC. Some
            features may be unavailable during this window.
          </BannerDescription>
        </BannerContent>
      </Banner>
    </div>
  ),
};
