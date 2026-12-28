import {
  Banner,
  BannerActions,
  BannerContent,
  BannerDescription,
  BannerTitle,
  BannerTrailing,
  Box,
  Button,
  Link,
} from '@ledgerhq/lumen-ui-rnative';
import type { BannerAppearance } from '@ledgerhq/lumen-ui-rnative';
import {
  CheckmarkCircleFill,
  DeleteCircleFill,
  Gift,
  InformationFill,
  WarningFill,
} from '@ledgerhq/lumen-ui-rnative/symbols';
import { useState } from 'react';

const appearances: BannerAppearance[] = [
  'base',
  'gray',
  'accent',
  'red',
  'green',
  'yellow',
];

const noop = (): void => undefined;

export default function Banners() {
  const [showCard, setShowCard] = useState(true);
  const [showBar, setShowBar] = useState(true);

  return (
    <Box lx={{ flexDirection: 'column', gap: 's16', width: 'full' }}>
      {/* Card */}
      <Banner appearance='gray' icon={InformationFill}>
        <BannerContent>
          <BannerTitle>Network congestion</BannerTitle>
          <BannerDescription>
            Transactions may take longer than usual.
          </BannerDescription>
        </BannerContent>
      </Banner>
      <Banner appearance='green' icon={CheckmarkCircleFill}>
        <BannerContent>
          <BannerDescription>Your accounts are synced.</BannerDescription>
        </BannerContent>
      </Banner>
      <Banner appearance='yellow' icon={WarningFill} onClose={noop}>
        <BannerContent>
          <BannerTitle>Verify your email</BannerTitle>
          <BannerDescription>
            Verify your email address to keep using every feature.
          </BannerDescription>
          <BannerActions>
            <Button appearance='base' size='sm' onPress={noop}>
              Verify now
            </Button>
            <Button appearance='transparent' size='sm' onPress={noop}>
              Later
            </Button>
          </BannerActions>
        </BannerContent>
      </Banner>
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
        <BannerTrailing>
          <Button appearance='base' size='sm' onPress={noop}>
            Invite
          </Button>
        </BannerTrailing>
      </Banner>
      {showCard ? (
        <Banner appearance='base' onClose={() => setShowCard(false)}>
          <BannerContent>
            <BannerTitle>Backup complete</BannerTitle>
            <BannerDescription>Close me, then bring me back.</BannerDescription>
          </BannerContent>
        </Banner>
      ) : (
        <Button appearance='gray' size='sm' onPress={() => setShowCard(true)}>
          Show the card again
        </Button>
      )}

      {/* Bar */}
      <Banner layout='bar'>
        <BannerContent>
          <BannerDescription>Ledger Live 3.0 is out.</BannerDescription>
          <BannerActions>
            <Link appearance='base' size='sm' underline onPress={noop}>
              Update
            </Link>
          </BannerActions>
        </BannerContent>
      </Banner>
      <Banner layout='bar' appearance='accent'>
        <BannerContent>
          <BannerDescription>Ledger Live 3.0 is out.</BannerDescription>
          <BannerActions>
            <Button appearance='base' size='sm' onPress={noop}>
              Update
            </Button>
          </BannerActions>
        </BannerContent>
      </Banner>
      <Banner layout='bar' appearance='yellow' icon={WarningFill}>
        <BannerContent>
          <BannerTitle>Scheduled maintenance</BannerTitle>
          <BannerDescription>
            Swaps are paused on Sunday from 2 to 4 AM.
          </BannerDescription>
        </BannerContent>
      </Banner>
      <Banner layout='bar' appearance='accent' onClose={noop}>
        <BannerContent>
          <BannerDescription>Ledger Live 3.0 is out.</BannerDescription>
          <BannerActions>
            <Button appearance='base' size='sm' onPress={noop}>
              Update
            </Button>
            <Button appearance='transparent' size='sm' onPress={noop}>
              Release notes
            </Button>
          </BannerActions>
        </BannerContent>
      </Banner>
      {showBar ? (
        <Banner
          layout='bar'
          appearance='green'
          icon={CheckmarkCircleFill}
          onClose={() => setShowBar(false)}
        >
          <BannerContent>
            <BannerDescription>Your accounts are synced.</BannerDescription>
          </BannerContent>
          <BannerTrailing>
            <Link appearance='base' size='sm' underline onPress={noop}>
              Details
            </Link>
          </BannerTrailing>
        </Banner>
      ) : (
        <Button appearance='gray' size='sm' onPress={() => setShowBar(true)}>
          Show the bar again
        </Button>
      )}

      {/* Bar colors */}
      {appearances.map((appearance) => (
        <Banner key={appearance} layout='bar' appearance={appearance}>
          <BannerContent>
            <BannerDescription>{`Bar in ${appearance}`}</BannerDescription>
          </BannerContent>
        </Banner>
      ))}
    </Box>
  );
}
