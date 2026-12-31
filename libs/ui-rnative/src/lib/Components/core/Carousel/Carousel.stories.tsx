import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { useRef, useState } from 'react';
import { Box, Text } from '../../primitives';
import { Apps, Settings, User, Wallet } from '../../symbols';
import {
  Banner,
  BannerActions,
  BannerContent,
  BannerDescription,
  BannerTrailing,
} from '../Banner';
import { Button } from '../Button';
import { Link } from '../Link';
import { Spot } from '../Spot';
import { Tile, TileContent, TileDescription, TileTitle } from '../Tile';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPageIndicator,
  CarouselPlayPause,
  CarouselPrevious,
} from './Carousel';
import type { CarouselRef } from './types';

const meta = {
  component: Carousel,
  id: 'rnative-carousel',
  title: 'Core/Carousel',
  subcomponents: {
    CarouselContent,
    CarouselItem,
    CarouselPrevious,
    CarouselNext,
    CarouselPlayPause,
    CarouselPageIndicator,
  },
  decorators: [
    (Story, { parameters }) =>
      parameters.layout === 'fullscreen' ? (
        <Story />
      ) : (
        <Box lx={{ width: 's400' }}>
          <Story />
        </Box>
      ),
  ],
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
} satisfies Meta<typeof Carousel>;

export default meta;
type Story = StoryObj<typeof Carousel>;

export const Base: Story = {
  args: {
    accessibilityLabel: 'Explore assets',
    autoPlay: false,
    loop: false,
    lx: { gap: 's12' },
  },
  render: (args) => (
    <Carousel {...args}>
      <Box lx={{ flexDirection: 'row', alignSelf: 'flex-end', gap: 's8' }}>
        <CarouselPlayPause />
        <CarouselPrevious />
        <CarouselNext />
      </Box>
      <CarouselContent>
        {[
          { name: 'Bitcoin', ticker: 'BTC' },
          { name: 'Ethereum', ticker: 'ETH' },
          { name: 'Solana', ticker: 'SOL' },
          { name: 'XRP', ticker: 'XRP' },
          { name: 'Cardano', ticker: 'ADA' },
          { name: 'Polkadot', ticker: 'DOT' },
          { name: 'Litecoin', ticker: 'LTC' },
          { name: 'Cosmos', ticker: 'ATOM' },
        ].map(({ name, ticker }) => (
          <CarouselItem key={ticker}>
            <Tile appearance='card' lx={{ width: 's128' }}>
              <TileContent>
                <TileTitle>{name}</TileTitle>
                <TileDescription>{ticker}</TileDescription>
              </TileContent>
            </Tile>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  ),
};

export const WithBanner: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => {
    const [visible, setVisible] = useState(true);
    if (!visible) {
      return <Button onPress={() => setVisible(true)}>Show the banner</Button>;
    }

    return (
      <Banner
        layout='global'
        appearance='accent'
        onClose={() => setVisible(false)}
      >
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
                  <Link
                    appearance='base'
                    size='sm'
                    underline
                    onPress={() => {}}
                  >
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
    );
  },
};

export const WithHeading: Story = {
  render: () => (
    <Carousel accessibilityLabel='Get started' lx={{ gap: 's12' }}>
      <Box
        lx={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Text
          role='heading'
          typography='heading4SemiBold'
          lx={{ color: 'base' }}
        >
          Get started
        </Text>
        <Box lx={{ flexDirection: 'row', gap: 's8' }}>
          <CarouselPrevious />
          <CarouselNext />
        </Box>
      </Box>
      <CarouselContent>
        <CarouselItem>
          <Tile appearance='card' lx={{ width: 's176' }}>
            <Spot icon={Wallet} />
            <TileContent>
              <TileTitle>Add an account</TileTitle>
            </TileContent>
          </Tile>
        </CarouselItem>
        <CarouselItem>
          <Tile appearance='card' lx={{ width: 's176' }}>
            <Spot icon={Apps} />
            <TileContent>
              <TileTitle>Discover apps</TileTitle>
            </TileContent>
          </Tile>
        </CarouselItem>
        <CarouselItem>
          <Tile appearance='card' lx={{ width: 's176' }}>
            <Spot icon={User} />
            <TileContent>
              <TileTitle>Invite a friend</TileTitle>
            </TileContent>
          </Tile>
        </CarouselItem>
        <CarouselItem>
          <Tile appearance='card' lx={{ width: 's176' }}>
            <Spot icon={Settings} />
            <TileContent>
              <TileTitle>Set your currency</TileTitle>
            </TileContent>
          </Tile>
        </CarouselItem>
      </CarouselContent>
    </Carousel>
  ),
};

export const WithSideButtons: Story = {
  render: () => (
    <Carousel
      accessibilityLabel='Explore assets'
      lx={{ flexDirection: 'row', alignItems: 'center', gap: 's8' }}
    >
      <CarouselPrevious />
      <CarouselContent lx={{ flex: 1 }}>
        {['Bitcoin', 'Ethereum', 'Solana', 'XRP', 'Cardano', 'Polkadot'].map(
          (name) => (
            <CarouselItem key={name}>
              <Tile appearance='card' lx={{ width: 's128' }}>
                <TileContent>
                  <TileTitle>{name}</TileTitle>
                </TileContent>
              </Tile>
            </CarouselItem>
          ),
        )}
      </CarouselContent>
      <CarouselNext />
    </Carousel>
  ),
};

export const WithPageIndicator: Story = {
  render: () => (
    <Carousel accessibilityLabel='Explore assets' lx={{ gap: 's12' }}>
      <CarouselContent>
        {[
          'Bitcoin',
          'Ethereum',
          'Solana',
          'XRP',
          'Cardano',
          'Polkadot',
          'Litecoin',
          'Cosmos',
          'Dogecoin',
          'Tron',
        ].map((name) => (
          <CarouselItem key={name}>
            <Tile appearance='card' lx={{ width: 's128' }}>
              <TileContent>
                <TileTitle>{name}</TileTitle>
              </TileContent>
            </Tile>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPageIndicator />
    </Carousel>
  ),
};

export const WithGoToPage: Story = {
  render: () => {
    const names = ['Bitcoin', 'Ethereum', 'Solana'];
    const ref = useRef<CarouselRef>(null);
    const [page, setPage] = useState(1);

    return (
      <Box lx={{ gap: 's12' }}>
        <Carousel
          ref={ref}
          itemsPerView={1}
          onPageChange={setPage}
          accessibilityLabel='Explore assets'
        >
          <CarouselContent>
            {names.map((name) => (
              <CarouselItem key={name}>
                <Tile appearance='card' lx={{ width: 'full' }}>
                  <TileContent>
                    <TileTitle>{name}</TileTitle>
                    <TileDescription>Trending</TileDescription>
                  </TileContent>
                </Tile>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
        <Box lx={{ flexDirection: 'row', alignItems: 'center', gap: 's8' }}>
          {names.map((name, index) => (
            <Button
              key={name}
              size='sm'
              appearance={page === index + 1 ? 'base' : 'gray'}
              onPress={() => ref.current?.goToPage(index + 1)}
            >
              {name}
            </Button>
          ))}
          <Text typography='body3' lx={{ color: 'muted' }}>
            {page} of {names.length}
          </Text>
        </Box>
      </Box>
    );
  },
};

export const WithLoop: Story = {
  render: () => (
    <Carousel
      loop
      itemsPerView={3}
      accessibilityLabel='Explore assets'
      lx={{ gap: 's12' }}
    >
      <Box lx={{ flexDirection: 'row', alignSelf: 'flex-end', gap: 's8' }}>
        <CarouselPrevious />
        <CarouselNext />
      </Box>
      <CarouselContent>
        {['Bitcoin', 'Ethereum', 'Solana', 'XRP', 'Cardano'].map((name) => (
          <CarouselItem key={name}>
            <Tile appearance='card'>
              <TileContent>
                <TileTitle>{name}</TileTitle>
              </TileContent>
            </Tile>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  ),
};

export const WithAutoPlay: Story = {
  render: () => (
    <Carousel
      autoPlay
      itemsPerView={1}
      accessibilityLabel='Tips'
      lx={{ flexDirection: 'row', alignItems: 'center', gap: 's8' }}
    >
      <CarouselContent lx={{ flex: 1 }}>
        <CarouselItem>
          <Text typography='body2' lx={{ color: 'base' }}>
            Keep your recovery phrase offline.
          </Text>
        </CarouselItem>
        <CarouselItem>
          <Text typography='body2' lx={{ color: 'base' }}>
            Check the address on your device.
          </Text>
        </CarouselItem>
        <CarouselItem>
          <Text typography='body2' lx={{ color: 'base' }}>
            Update your device regularly.
          </Text>
        </CarouselItem>
      </CarouselContent>
      <CarouselPlayPause />
    </Carousel>
  ),
};

export const ItemsPerViewShowcase: Story = {
  render: () => (
    <Box lx={{ gap: 's32' }}>
      {[1, 2, 3].map((itemsPerView) => (
        <Carousel
          key={itemsPerView}
          itemsPerView={itemsPerView}
          accessibilityLabel={`${itemsPerView} per view`}
          lx={{ gap: 's12' }}
        >
          <Box lx={{ flexDirection: 'row', alignSelf: 'flex-end', gap: 's8' }}>
            <CarouselPrevious />
            <CarouselNext />
          </Box>
          <CarouselContent>
            {['Bitcoin', 'Ethereum', 'Solana', 'XRP', 'Cardano', 'Cosmos'].map(
              (name) => (
                <CarouselItem key={name}>
                  <Tile appearance='card'>
                    <TileContent>
                      <TileTitle>{name}</TileTitle>
                    </TileContent>
                  </Tile>
                </CarouselItem>
              ),
            )}
          </CarouselContent>
        </Carousel>
      ))}
    </Box>
  ),
};
