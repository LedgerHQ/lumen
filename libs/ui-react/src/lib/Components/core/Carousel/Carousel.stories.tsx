import type { Meta, StoryObj } from '@storybook/react-vite';
import { useRef, useState } from 'react';
import { Apps, Coins, Settings, User, Wallet } from '../../symbols';
import {
  Banner,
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
  id: 'react-carousel',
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
        <div className='w-560 max-w-full'>
          <Story />
        </div>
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
    'aria-label': 'Explore assets',
    autoPlay: false,
    loop: false,
    className: 'flex flex-col gap-12',
  },
  render: (args) => (
    <Carousel {...args}>
      <div className='flex gap-8 self-end'>
        <CarouselPlayPause />
        <CarouselPrevious />
        <CarouselNext />
      </div>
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
            <Tile appearance='card' className='w-128'>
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
      return <Button onClick={() => setVisible(true)}>Show the banner</Button>;
    }

    return (
      <Banner
        layout='global'
        appearance='accent'
        aria-label='Announcements'
        onClose={() => setVisible(false)}
      >
        <Carousel
          autoPlay
          loop
          itemsPerView={1}
          aria-label='Announcements'
          className='col-span-full grid grid-cols-subgrid items-center'
        >
          <CarouselContent className='col-start-2 items-center'>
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
          <BannerTrailing>
            <CarouselPlayPause />
            <CarouselPrevious className='max-sm:hidden' />
            <CarouselNext className='max-sm:hidden' />
          </BannerTrailing>
        </Carousel>
      </Banner>
    );
  },
};

export const WithHeading: Story = {
  render: () => (
    <Carousel aria-labelledby='settings' className='flex flex-col gap-12'>
      <div className='flex items-center justify-between'>
        <h2 id='settings' className='heading-4-semi-bold text-base'>
          Get started
        </h2>
        <div className='flex gap-8'>
          <CarouselPrevious />
          <CarouselNext />
        </div>
      </div>
      <CarouselContent>
        <CarouselItem>
          <Tile appearance='card' className='w-176'>
            <Spot icon={Wallet} />
            <TileContent>
              <TileTitle>Add an account</TileTitle>
            </TileContent>
          </Tile>
        </CarouselItem>
        <CarouselItem>
          <Tile appearance='card' className='w-176'>
            <Spot icon={Apps} />
            <TileContent>
              <TileTitle>Discover apps</TileTitle>
            </TileContent>
          </Tile>
        </CarouselItem>
        <CarouselItem>
          <Tile appearance='card' className='w-176'>
            <Spot icon={User} />
            <TileContent>
              <TileTitle>Invite a friend</TileTitle>
            </TileContent>
          </Tile>
        </CarouselItem>
        <CarouselItem>
          <Tile appearance='card' className='w-176'>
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
    <Carousel aria-label='Explore assets' className='group/carousel'>
      <CarouselPrevious
        appearance='base'
        className='absolute start-8 top-1/2 z-1 -translate-y-1/2 transition group-hover/carousel:opacity-100 focus-visible:opacity-100 disabled:hidden [@media(hover:hover)]:opacity-0'
      />
      <CarouselContent fadeEdges>
        {['Bitcoin', 'Ethereum', 'Solana', 'XRP', 'Cardano', 'Polkadot'].map(
          (name) => (
            <CarouselItem key={name}>
              <Tile appearance='card' className='w-128'>
                <Spot icon={Coins} />
                <TileContent>
                  <TileTitle>{name}</TileTitle>
                </TileContent>
              </Tile>
            </CarouselItem>
          ),
        )}
      </CarouselContent>
      <CarouselNext
        appearance='base'
        className='absolute end-8 top-1/2 z-1 -translate-y-1/2 transition group-hover/carousel:opacity-100 focus-visible:opacity-100 disabled:hidden [@media(hover:hover)]:opacity-0'
      />
    </Carousel>
  ),
};

export const WithFadeEdges: Story = {
  render: () => (
    <Carousel aria-label='Explore assets' className='flex flex-col gap-12'>
      <div className='flex gap-8 self-end'>
        <CarouselPrevious />
        <CarouselNext />
      </div>
      <CarouselContent fadeEdges>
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
            <Tile appearance='card' className='w-128'>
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

export const WithPageIndicator: Story = {
  render: () => (
    <Carousel aria-label='Explore assets' className='flex flex-col gap-12'>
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
            <Tile appearance='card' className='w-128'>
              <TileContent>
                <TileTitle>{name}</TileTitle>
              </TileContent>
            </Tile>
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className='flex items-center justify-center gap-12'>
        <CarouselPrevious />
        <CarouselPageIndicator />
        <CarouselNext />
      </div>
    </Carousel>
  ),
};

export const WithGoToPage: Story = {
  render: () => {
    const names = ['Bitcoin', 'Ethereum', 'Solana'];
    const ref = useRef<CarouselRef>(null);
    const [page, setPage] = useState(1);

    return (
      <div className='flex flex-col gap-12'>
        <Carousel
          ref={ref}
          itemsPerView={1}
          onPageChange={setPage}
          aria-label='Explore assets'
        >
          <CarouselContent>
            {names.map((name) => (
              <CarouselItem key={name}>
                <Tile appearance='card' className='w-full'>
                  <TileContent>
                    <TileTitle>{name}</TileTitle>
                    <TileDescription>Trending</TileDescription>
                  </TileContent>
                </Tile>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
        <div className='flex items-center gap-8'>
          {names.map((name, index) => (
            <Button
              key={name}
              size='sm'
              appearance={page === index + 1 ? 'base' : 'gray'}
              aria-pressed={page === index + 1}
              onClick={() => ref.current?.goToPage(index + 1)}
            >
              {name}
            </Button>
          ))}
          <span className='ms-auto body-3 text-muted'>
            {page} of {names.length}
          </span>
        </div>
      </div>
    );
  },
};

export const WithLoop: Story = {
  render: () => (
    <Carousel
      loop
      itemsPerView={3}
      aria-label='Explore assets'
      className='flex flex-col gap-12'
    >
      <div className='flex gap-8 self-end'>
        <CarouselPrevious />
        <CarouselNext />
      </div>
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
      aria-label='Tips'
      className='flex items-center gap-8'
    >
      <CarouselContent className='flex-1 body-2 text-base'>
        <CarouselItem>Keep your recovery phrase offline.</CarouselItem>
        <CarouselItem>Check the address on your device.</CarouselItem>
        <CarouselItem>Update your device regularly.</CarouselItem>
      </CarouselContent>
      <CarouselPlayPause />
    </Carousel>
  ),
};

export const ItemsPerViewShowcase: Story = {
  render: () => (
    <div className='flex flex-col gap-32'>
      {[1, 2, 4].map((itemsPerView) => (
        <Carousel
          key={itemsPerView}
          itemsPerView={itemsPerView}
          aria-label={`${itemsPerView} per view`}
          className='flex flex-col gap-12'
        >
          <div className='flex gap-8 self-end'>
            <CarouselPrevious />
            <CarouselNext />
          </div>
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
    </div>
  ),
};
