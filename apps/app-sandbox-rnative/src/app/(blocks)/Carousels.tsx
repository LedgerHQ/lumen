import {
  Banner,
  BannerContent,
  BannerDescription,
  BannerTrailing,
  Box,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPageIndicator,
  CarouselPlayPause,
  CarouselPrevious,
  Text,
  Tile,
  TileContent,
  TileDescription,
  TileTitle,
} from '@ledgerhq/lumen-ui-rnative';
import { useState } from 'react';

const messages = [
  'Ledger Live 3.0 is out.',
  'Maintenance on Sunday, 02:00–04:00 UTC.',
  'The Help Center is now in Japanese.',
];

const assets = [
  { name: 'Bitcoin', ticker: 'BTC' },
  { name: 'Ethereum', ticker: 'ETH' },
  { name: 'Solana', ticker: 'SOL' },
  { name: 'XRP', ticker: 'XRP' },
  { name: 'Cardano', ticker: 'ADA' },
  { name: 'Polkadot', ticker: 'DOT' },
  { name: 'Litecoin', ticker: 'LTC' },
  { name: 'Cosmos', ticker: 'ATOM' },
];

export default function Carousels() {
  const [visible, setVisible] = useState(true);

  return (
    <Box lx={{ gap: 's32', width: 'full' }}>
      {visible && (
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
              {messages.map((message) => (
                <CarouselItem key={message}>
                  <BannerContent>
                    <BannerDescription>{message}</BannerDescription>
                  </BannerContent>
                </CarouselItem>
              ))}
            </CarouselContent>
            <BannerTrailing>
              <CarouselPlayPause />
            </BannerTrailing>
          </Carousel>
        </Banner>
      )}

      <Carousel accessibilityLabel='Explore assets' lx={{ gap: 's12' }}>
        <Box
          lx={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Text typography='heading4SemiBold' lx={{ color: 'base' }}>
            Explore assets
          </Text>
          <Box lx={{ flexDirection: 'row', gap: 's8' }}>
            <CarouselPrevious />
            <CarouselNext />
          </Box>
        </Box>
        <CarouselContent>
          {assets.map(({ name, ticker }) => (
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
        <CarouselPageIndicator />
      </Carousel>

      <Carousel
        loop
        itemsPerView={2}
        accessibilityLabel='Looping assets'
        lx={{ flexDirection: 'row', alignItems: 'center', gap: 's8' }}
      >
        <CarouselPrevious />
        <CarouselContent lx={{ flex: 1 }}>
          {assets.slice(0, 5).map(({ name, ticker }) => (
            <CarouselItem key={ticker}>
              <Tile appearance='card'>
                <TileContent>
                  <TileTitle>{name}</TileTitle>
                </TileContent>
              </Tile>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselNext />
      </Carousel>
    </Box>
  );
}
