import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { Box } from '../../primitives';
import {
  Bell,
  CheckmarkCircleFill,
  DeleteCircleFill,
  InformationFill,
  WarningFill,
} from '../../symbols';
import { Button } from '../Button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPlayPause,
} from '../Carousel';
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

const meta = {
  component: Banner,
  id: 'rnative-banner',
  title: 'Core/Banner',
  subcomponents: {
    BannerContent,
    BannerTitle,
    BannerDescription,
    BannerActions,
    BannerTrailing,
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
  decorators: [
    (Story, { parameters }) =>
      parameters.layout === 'fullscreen' ? (
        <Story />
      ) : (
        <Box lx={{ padding: 's8', width: 's480' }}>
          <Story />
        </Box>
      ),
  ],
  argTypes: {
    onClose: {
      control: 'select',
      options: ['With Close', 'None'],
      mapping: {
        'With Close': () => {},
        None: undefined,
      },
    },
  },
} satisfies Meta<typeof Banner>;

export default meta;
type Story = StoryObj<typeof Banner>;

export const Base: Story = {
  parameters: { docs: { source: { type: 'dynamic' } } },
  args: {
    appearance: 'gray',
    layout: 'inline',
    onClose: () => {},
  },
  render: (args) => (
    <Banner {...args}>
      <BannerContent>
        <BannerDescription>
          Transactions may take longer than usual.
        </BannerDescription>
        <BannerActions>
          <Button appearance='transparent' size='sm'>
            Learn more
          </Button>
        </BannerActions>
      </BannerContent>
    </Banner>
  ),
};

export const GlobalAppearanceShowcase: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Box lx={{ gap: 's24', paddingVertical: 's24' }}>
      <Banner layout='global'>
        <BannerContent>
          <BannerDescription>Label</BannerDescription>
          <BannerActions>
            <Link appearance='base' size='sm' underline onPress={() => {}}>
              Label
            </Link>
          </BannerActions>
        </BannerContent>
      </Banner>
      <Banner layout='global'>
        <BannerContent>
          <BannerDescription>Label</BannerDescription>
          <BannerActions>
            <Button appearance='base' size='sm' onPress={() => {}}>
              Label
            </Button>
          </BannerActions>
        </BannerContent>
      </Banner>
    </Box>
  ),
};

export const AppearanceShowcase: Story = {
  render: () => (
    <Box lx={{ flexDirection: 'column', gap: 's16' }}>
      {appearances.map(({ appearance, icon }) => (
        <Banner
          key={appearance}
          appearance={appearance}
          icon={icon}
          onClose={() => {}}
        >
          <BannerContent>
            <BannerTitle>Inline title</BannerTitle>
            <BannerDescription>The {appearance} appearance.</BannerDescription>
          </BannerContent>
        </Banner>
      ))}
      {appearances.map(({ appearance, icon }) => (
        <Banner
          key={appearance}
          layout='global'
          appearance={appearance}
          icon={icon}
          onClose={() => {}}
        >
          <BannerContent>
            <BannerDescription>The {appearance} appearance.</BannerDescription>
          </BannerContent>
        </Banner>
      ))}
    </Box>
  ),
};

export const LayoutShowcase: Story = {
  render: () => (
    <Box lx={{ flexDirection: 'column', gap: 's16' }}>
      <Banner appearance='yellow' icon={WarningFill} onClose={() => {}}>
        <BannerContent>
          <BannerTitle>Network congestion</BannerTitle>
          <BannerDescription>
            Transactions may take longer than usual.
          </BannerDescription>
        </BannerContent>
      </Banner>
      <Banner
        icon={InformationFill}
        layout='global'
        appearance='accent'
        onClose={() => {}}
      >
        <BannerContent>
          <BannerDescription>Ledger Live 3.0 is out.</BannerDescription>
        </BannerContent>
      </Banner>
    </Box>
  ),
};

export const WithActions: Story = {
  render: () => (
    <Banner
      appearance='yellow'
      icon={WarningFill}
      onClose={() => {}}
      closeAriaLabel='Close network banner'
    >
      <BannerContent>
        <BannerTitle>Network congestion</BannerTitle>
        <BannerDescription>
          Transactions may take longer than usual.
        </BannerDescription>
        <BannerActions>
          <Button appearance='transparent' size='sm'>
            Learn more
          </Button>
          <Button appearance='no-background' size='sm'>
            Dismiss
          </Button>
        </BannerActions>
      </BannerContent>
    </Banner>
  ),
};

export const WithTrailing: Story = {
  parameters: { docs: { source: { type: 'dynamic' } } },
  render: () => (
    <Box lx={{ flexDirection: 'column', gap: 's16' }}>
      <Banner layout='global' appearance='accent' onClose={() => {}}>
        <BannerContent>
          <BannerDescription>Ledger Live 3.0 is out.</BannerDescription>
        </BannerContent>
        <BannerTrailing>
          <Link size='sm' onPress={() => {}}>
            See what&apos;s new
          </Link>
        </BannerTrailing>
      </Banner>
      <Banner appearance='gray' onClose={() => {}}>
        <BannerContent>
          <BannerTitle>Back up your recovery phrase</BannerTitle>
          <BannerDescription>It only takes a few minutes.</BannerDescription>
        </BannerContent>
        <BannerTrailing>
          <Button appearance='gray' size='sm'>
            Start
          </Button>
        </BannerTrailing>
      </Banner>
    </Box>
  ),
};

export const WithCarousel: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Banner layout='bar' appearance='accent' onClose={() => {}}>
      <Carousel
        autoPlay
        loop
        itemsPerView={1}
        accessibilityLabel='Announcements'
        lx={{
          flex: 1,
          flexDirection: 'row',
          alignItems: 'center',
          gap: 's8',
        }}
      >
        <CarouselContent lx={{ flex: 1 }}>
          <CarouselItem>
            <BannerContent>
              <BannerDescription>Ledger Live 3.0 is out.</BannerDescription>
              <BannerActions>
                <Link appearance='base' size='sm' underline onPress={() => {}}>
                  See what’s new
                </Link>
              </BannerActions>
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
        <BannerTrailing>
          <CarouselPlayPause />
        </BannerTrailing>
      </Carousel>
    </Banner>
  ),
};

export const WithIcon: Story = {
  render: () => (
    <Box lx={{ flexDirection: 'column', gap: 's16' }}>
      <Banner appearance='accent' icon={Bell}>
        <BannerContent>
          <BannerTitle>Notifications are on</BannerTitle>
          <BannerDescription>
            We will tell you when a transaction is confirmed.
          </BannerDescription>
        </BannerContent>
      </Banner>
      <Banner appearance='red' icon={DeleteCircleFill}>
        <BannerContent>
          <BannerTitle>Transaction failed</BannerTitle>
          <BannerDescription>
            The network rejected it. Try again.
          </BannerDescription>
        </BannerContent>
      </Banner>
      <Banner layout='global' appearance='green' icon={CheckmarkCircleFill}>
        <BannerContent>
          <BannerDescription>Your device is up to date.</BannerDescription>
        </BannerContent>
      </Banner>
    </Box>
  ),
};
