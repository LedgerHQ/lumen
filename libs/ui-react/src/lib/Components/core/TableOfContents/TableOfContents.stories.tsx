import type { Meta, StoryObj } from '@storybook/react-vite';
import { useRef, useState } from 'react';
import { Button } from '../Button';
import { SegmentedControl, SegmentedControlButton } from '../SegmentedControl';
import { useScrollSpy } from './hooks/useScrollSpy';
import {
  TableOfContents,
  TableOfContentsItem,
  TableOfContentsList,
  TableOfContentsTitle,
} from './TableOfContents';

const meta = {
  component: TableOfContents,
  id: 'react-tableofcontents',
  title: 'Core/TableOfContents',
  subcomponents: {
    TableOfContentsTitle,
    TableOfContentsList,
    TableOfContentsItem,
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
  argTypes: {
    onValueChange: { action: 'value changed' },
  },
} satisfies Meta<typeof TableOfContents>;

export default meta;
type Story = StoryObj<typeof TableOfContents>;

export const Base: Story = {
  args: {
    offset: 0,
  },
  render: (args) => {
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    return (
      <div className='flex gap-48'>
        <div
          ref={scrollContainerRef}
          className='h-560 scrollbar-custom w-480 overflow-y-auto pe-24 text-base'
        >
          <article className='flex flex-col gap-16 pb-24'>
            <p className='body-3 text-muted'>Getting started · 6 min read</p>
            <h1 className='heading-2-semi-bold'>Set up your Ledger device</h1>

            <h2 id='overview' className='mt-16 heading-4-semi-bold'>
              Overview
            </h2>
            <p className='body-2 text-muted'>
              Your Ledger device keeps the private keys of your crypto assets
              offline. Every transaction you send from Ledger Wallet must be
              confirmed on the device screen, so no one can move your assets
              without physical access to it.
            </p>
            <p className='body-2 text-muted'>
              Setting up takes about 20 minutes. Find a quiet place where no one
              can see your screen, and keep the recovery sheet from the box at
              hand.
            </p>

            <h2 id='setup' className='mt-16 heading-4-semi-bold'>
              Set up your device
            </h2>
            <p className='body-2 text-muted'>
              Download Ledger Wallet from the official website only, then
              connect your device with the cable from the box. The app walks you
              through each step.
            </p>
            <ol className='flex list-decimal flex-col gap-8 ps-24 body-2 text-muted'>
              <li>Open Ledger Wallet and choose your device model.</li>
              <li>Select Set up a new device.</li>
              <li>Follow the instructions on the device screen.</li>
            </ol>

            <h3 id='setup-pin' className='mt-8 heading-5-semi-bold'>
              Choose a PIN
            </h3>
            <p className='body-2 text-muted'>
              Pick a PIN of 4 to 8 digits and confirm it on the device. Avoid
              birthdays and simple sequences such as 1234.
            </p>
            <p className='body-2 text-muted'>
              After three wrong attempts, the device resets to protect your
              assets. You can then restore it with your recovery phrase.
            </p>

            <h3 id='setup-phrase' className='mt-8 heading-5-semi-bold'>
              Save your recovery phrase
            </h3>
            <p className='body-2 text-muted'>
              The device shows 24 words, one at a time. Write each one on the
              recovery sheet, in order, then confirm a few of them on the
              device.
            </p>
            <p className='body-2 text-muted'>
              These words are the only backup of your private keys. Never type
              them on a phone or a computer, never take a photo of them, and
              never share them.
            </p>

            <h4 id='setup-phrase-backup' className='mt-8 body-1-semi-bold'>
              Keep a backup
            </h4>
            <p className='body-2 text-muted'>
              Store the sheet somewhere safe and dry, away from your device.
              Some people keep a second copy in another place, such as a safe
              deposit box.
            </p>

            <h2 id='security' className='mt-16 heading-4-semi-bold'>
              Security tips
            </h2>
            <p className='body-2 text-muted'>
              Ledger will never ask for your recovery phrase, by email, phone or
              social media. Anyone who asks for it is trying to steal your
              assets.
            </p>
            <ul className='flex list-disc flex-col gap-8 ps-24 body-2 text-muted'>
              <li>
                Check the receiving address on the device before you confirm.
              </li>
              <li>Update Ledger Wallet and the firmware when prompted.</li>
              <li>
                Buy devices from the official store or authorized resellers.
              </li>
            </ul>

            <h2 id='faq' className='mt-16 heading-4-semi-bold'>
              FAQ
            </h2>
            <h3 className='body-1-semi-bold'>What if I lose my device?</h3>
            <p className='body-2 text-muted'>
              Your assets stay safe on the blockchain. Restore your recovery
              phrase on a new device to access them again.
            </p>
            <h3 className='body-1-semi-bold'>
              Can I use my device on several computers?
            </h3>
            <p className='body-2 text-muted'>
              Yes. Install Ledger Wallet on each computer and connect your
              device. The private keys never leave it.
            </p>
            <h3 className='body-1-semi-bold'>What if I forget my PIN?</h3>
            <p className='body-2 text-muted'>
              Enter three wrong PINs to reset the device, then restore it with
              your recovery phrase and choose a new PIN.
            </p>
            <h3 className='body-1-semi-bold'>
              Can I hold several cryptocurrencies?
            </h3>
            <p className='body-2 text-muted'>
              Yes. Install the app of each blockchain on your device, then add
              an account for it in Ledger Wallet. One recovery phrase backs up
              all of them.
            </p>
          </article>
        </div>
        <TableOfContents
          {...args}
          scrollContainerRef={scrollContainerRef}
          className='w-256'
        >
          <TableOfContentsTitle>On this page</TableOfContentsTitle>
          <TableOfContentsList>
            <TableOfContentsItem value='overview'>Overview</TableOfContentsItem>
            <TableOfContentsItem value='setup'>
              Set up your device
            </TableOfContentsItem>
            <TableOfContentsItem value='setup-pin' level={2}>
              Choose a PIN
            </TableOfContentsItem>
            <TableOfContentsItem value='setup-phrase' level={2}>
              Save your recovery phrase
            </TableOfContentsItem>
            <TableOfContentsItem value='setup-phrase-backup' level={3}>
              Keep a backup
            </TableOfContentsItem>
            <TableOfContentsItem value='security'>
              Security tips
            </TableOfContentsItem>
            <TableOfContentsItem value='faq'>FAQ</TableOfContentsItem>
          </TableOfContentsList>
        </TableOfContents>
      </div>
    );
  },
};

export const WithOffset: Story = {
  render: () => {
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    return (
      <div className='flex gap-48'>
        <div
          ref={scrollContainerRef}
          className='h-560 scrollbar-custom w-480 overflow-y-auto pe-24 text-base'
        >
          <div className='sticky top-0 flex h-64 items-center bg-base body-1-semi-bold'>
            Ledger Help Center
          </div>
          <article className='flex flex-col gap-16 pb-24'>
            <h1 className='heading-2-semi-bold'>Send crypto</h1>

            <h2 id='offset-before' className='mt-16 heading-4-semi-bold'>
              Before you send
            </h2>
            <p className='body-2 text-muted'>
              Make sure the account you send from holds enough funds to cover
              the amount and the network fees. Fees depend on how busy the
              network is, and are shown before you confirm.
            </p>
            <p className='body-2 text-muted'>
              Ask the recipient for their address on the same network as the
              asset you send. Funds sent on the wrong network can be lost.
            </p>

            <h2 id='offset-send' className='mt-16 heading-4-semi-bold'>
              Send from Ledger Wallet
            </h2>
            <ol className='flex list-decimal flex-col gap-8 ps-24 body-2 text-muted'>
              <li>Select Send, then choose the account to send from.</li>
              <li>Paste the recipient address and enter the amount.</li>
              <li>Choose a network fee, then select Continue.</li>
              <li>Review the details on your device and confirm.</li>
            </ol>
            <p className='body-2 text-muted'>
              The transaction then appears in your account history. It shows as
              pending until the network confirms it, which can take from a few
              seconds to an hour.
            </p>

            <h2 id='offset-verify' className='mt-16 heading-4-semi-bold'>
              Verify the address
            </h2>
            <p className='body-2 text-muted'>
              Malware can replace an address you copy with one it controls.
              Always compare the address on your device screen with the one the
              recipient gave you, character by character.
            </p>
            <p className='body-2 text-muted'>
              If the addresses do not match, reject the transaction on the
              device and contact the recipient through another channel.
            </p>

            <h2 id='offset-faq' className='mt-16 heading-4-semi-bold'>
              FAQ
            </h2>
            <h3 className='body-1-semi-bold'>Can I cancel a transaction?</h3>
            <p className='body-2 text-muted'>
              No. Once the network confirms a transaction, it cannot be
              reversed.
            </p>
            <h3 className='body-1-semi-bold'>Why is my transaction pending?</h3>
            <p className='body-2 text-muted'>
              The network may be busy, or the fee may be too low. Most
              transactions confirm within an hour.
            </p>
            <h3 className='body-1-semi-bold'>
              Why is the fee higher than expected?
            </h3>
            <p className='body-2 text-muted'>
              Fees rise when the network is busy. Choose a slower fee, or wait
              and send later when the network is calmer.
            </p>
            <h3 className='body-1-semi-bold'>
              Can I send to an exchange account?
            </h3>
            <p className='body-2 text-muted'>
              Yes. Copy the deposit address from the exchange, and check that it
              supports the network you send on.
            </p>
            <h3 className='body-1-semi-bold'>
              What if I sent to the wrong address?
            </h3>
            <p className='body-2 text-muted'>
              Contact the owner of that address if you know them. Otherwise, the
              funds cannot be recovered.
            </p>
          </article>
        </div>
        <TableOfContents
          offset={64}
          scrollContainerRef={scrollContainerRef}
          className='w-256'
        >
          <TableOfContentsTitle>On this page</TableOfContentsTitle>
          <TableOfContentsList>
            <TableOfContentsItem value='offset-before'>
              Before you send
            </TableOfContentsItem>
            <TableOfContentsItem value='offset-send'>
              Send from Ledger Wallet
            </TableOfContentsItem>
            <TableOfContentsItem value='offset-verify'>
              Verify the address
            </TableOfContentsItem>
            <TableOfContentsItem value='offset-faq'>FAQ</TableOfContentsItem>
          </TableOfContentsList>
        </TableOfContents>
      </div>
    );
  },
};

export const WithControlledValue: Story = {
  render: () => {
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [value, setValue] = useState('controlled-install');
    const ids = [
      'controlled-install',
      'controlled-update',
      'controlled-storage',
      'controlled-faq',
    ];
    const index = ids.indexOf(value);
    const scrollToSection = (id: string): void => {
      const container = scrollContainerRef.current;
      const section = document.getElementById(id);
      if (!container || !section) return;
      container.scrollBy({
        top:
          section.getBoundingClientRect().top -
          container.getBoundingClientRect().top,
        behavior: 'smooth',
      });
    };

    return (
      <div className='flex gap-48'>
        <div
          ref={scrollContainerRef}
          className='h-560 scrollbar-custom w-480 overflow-y-auto pe-24 text-base'
        >
          <article className='flex flex-col gap-16 pb-24'>
            <h1 className='heading-2-semi-bold'>Manage apps on your device</h1>

            <h2 id='controlled-install' className='mt-16 heading-4-semi-bold'>
              Install an app
            </h2>
            <p className='body-2 text-muted'>
              Each blockchain needs its own app on your device. Open My Ledger
              in Ledger Wallet, unlock your device, and allow the connection
              when asked.
            </p>
            <p className='body-2 text-muted'>
              Search the app catalog for the blockchain you want, then select
              Install. The app appears on your device a few seconds later.
            </p>

            <h2 id='controlled-update' className='mt-16 heading-4-semi-bold'>
              Update your apps
            </h2>
            <p className='body-2 text-muted'>
              Updates bring new features and security fixes. When one is
              available, My Ledger shows an Update all button above your
              installed apps.
            </p>
            <p className='body-2 text-muted'>
              Keep your device connected and unlocked until every update
              finishes. Your accounts and assets are not affected.
            </p>

            <h2 id='controlled-storage' className='mt-16 heading-4-semi-bold'>
              Free up storage
            </h2>
            <p className='body-2 text-muted'>
              Your device has limited space. Uninstalling an app frees it, and
              your assets stay safe on the blockchain: reinstall the app at any
              time to manage them again.
            </p>
            <p className='body-2 text-muted'>
              My Ledger shows how much space each app takes, so you can choose
              which ones to keep.
            </p>

            <h2 id='controlled-faq' className='mt-16 heading-4-semi-bold'>
              FAQ
            </h2>
            <h3 className='body-1-semi-bold'>
              Do I lose my assets if I uninstall an app?
            </h3>
            <p className='body-2 text-muted'>
              No. Your assets live on the blockchain, not in the app.
            </p>
            <h3 className='body-1-semi-bold'>Why can I not find an app?</h3>
            <p className='body-2 text-muted'>
              Some apps need the latest firmware. Update your device, then
              search the catalog again.
            </p>
            <h3 className='body-1-semi-bold'>How many apps can I install?</h3>
            <p className='body-2 text-muted'>
              It depends on your device model and the size of each app. My
              Ledger shows the space left before you install.
            </p>
            <h3 className='body-1-semi-bold'>Do updates erase my settings?</h3>
            <p className='body-2 text-muted'>
              No. App updates keep your device settings and your PIN. Only a
              reset erases them.
            </p>
          </article>
        </div>
        <div className='flex w-256 flex-col gap-16'>
          <TableOfContents
            value={value}
            onValueChange={setValue}
            scrollContainerRef={scrollContainerRef}
          >
            <TableOfContentsTitle>On this page</TableOfContentsTitle>
            <TableOfContentsList>
              <TableOfContentsItem value='controlled-install'>
                Install an app
              </TableOfContentsItem>
              <TableOfContentsItem value='controlled-update'>
                Update your apps
              </TableOfContentsItem>
              <TableOfContentsItem value='controlled-storage'>
                Free up storage
              </TableOfContentsItem>
              <TableOfContentsItem value='controlled-faq'>
                FAQ
              </TableOfContentsItem>
            </TableOfContentsList>
          </TableOfContents>
          <div className='flex gap-8'>
            <Button
              appearance='gray'
              size='sm'
              disabled={index <= 0}
              onClick={() => scrollToSection(ids[index - 1])}
            >
              Previous
            </Button>
            <Button
              appearance='gray'
              size='sm'
              disabled={index >= ids.length - 1}
              onClick={() => scrollToSection(ids[index + 1])}
            >
              Next
            </Button>
          </div>
        </div>
      </div>
    );
  },
};

export const WithScrollSpyHook: Story = {
  render: () => {
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const ids = ['hook-receive', 'hook-verify', 'hook-share', 'hook-faq'];
    const { activeId, scrollTo } = useScrollSpy({ ids, scrollContainerRef });

    return (
      <div className='flex w-480 flex-col gap-16'>
        <SegmentedControl
          tabLayout='fit'
          selectedValue={activeId ?? ids[0]}
          onSelectedChange={scrollTo}
          className='w-fit'
        >
          <SegmentedControlButton value='hook-receive'>
            Receive
          </SegmentedControlButton>
          <SegmentedControlButton value='hook-verify'>
            Verify
          </SegmentedControlButton>
          <SegmentedControlButton value='hook-share'>
            Share
          </SegmentedControlButton>
          <SegmentedControlButton value='hook-faq'>FAQ</SegmentedControlButton>
        </SegmentedControl>
        <div
          ref={scrollContainerRef}
          className='h-480 scrollbar-custom overflow-y-auto pe-24 text-base'
        >
          <article className='flex flex-col gap-16 pb-24'>
            <h1 className='heading-2-semi-bold'>Receive crypto</h1>

            <h2 id='hook-receive' className='mt-16 heading-4-semi-bold'>
              Get your address
            </h2>
            <p className='body-2 text-muted'>
              Open Ledger Wallet, select Receive, then choose the account that
              should get the funds. Each account has its own address.
            </p>
            <p className='body-2 text-muted'>
              Connect and unlock your device when asked, and open the app of the
              account's blockchain.
            </p>

            <h2 id='hook-verify' className='mt-16 heading-4-semi-bold'>
              Verify it on your device
            </h2>
            <p className='body-2 text-muted'>
              Compare the address on your screen with the one shown on your
              device. Only share it once both match, character by character.
            </p>
            <p className='body-2 text-muted'>
              If they differ, reject the address on your device and contact
              Ledger Support: your computer may be compromised.
            </p>

            <h2 id='hook-share' className='mt-16 heading-4-semi-bold'>
              Share it with the sender
            </h2>
            <p className='body-2 text-muted'>
              Copy the address or show its QR code to the sender. They need the
              same network as your account, or the funds may be lost.
            </p>
            <p className='body-2 text-muted'>
              Incoming funds appear in your account once the network confirms
              the transaction.
            </p>

            <h2 id='hook-faq' className='mt-16 heading-4-semi-bold'>
              FAQ
            </h2>
            <h3 className='body-1-semi-bold'>Can I reuse my address?</h3>
            <p className='body-2 text-muted'>
              Yes. Ledger Wallet shows a fresh address for some blockchains to
              protect your privacy, but older ones keep working.
            </p>
            <h3 className='body-1-semi-bold'>Why is my balance not updated?</h3>
            <p className='body-2 text-muted'>
              The transaction may still be waiting for confirmations. Check it
              in a block explorer from the account's history.
            </p>
            <h3 className='body-1-semi-bold'>
              Can I receive tokens on this address?
            </h3>
            <p className='body-2 text-muted'>
              Tokens on the same network use the account's address. Add the
              token's account first so it shows in Ledger Wallet.
            </p>
          </article>
        </div>
      </div>
    );
  },
};
