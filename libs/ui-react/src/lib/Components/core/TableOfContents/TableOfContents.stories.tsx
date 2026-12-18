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
            <h1 className='heading-2-semi-bold'>Set up your Ledger device</h1>

            <h2 id='overview' className='mt-16 heading-4-semi-bold'>
              Overview
            </h2>
            <div className='h-256 rounded-md bg-muted' />

            <h2 id='setup' className='mt-16 heading-4-semi-bold'>
              Set up your device
            </h2>
            <div className='h-256 rounded-md bg-muted' />

            <h3 id='setup-pin' className='mt-8 heading-5-semi-bold'>
              Choose a PIN
            </h3>
            <div className='h-128 rounded-md bg-muted' />

            <h3 id='setup-phrase' className='mt-8 heading-5-semi-bold'>
              Save your recovery phrase
            </h3>
            <div className='h-128 rounded-md bg-muted' />

            <h4 id='setup-phrase-backup' className='mt-8 body-1-semi-bold'>
              Keep a backup
            </h4>
            <div className='h-128 rounded-md bg-muted' />

            <h2 id='security' className='mt-16 heading-4-semi-bold'>
              Security tips
            </h2>
            <div className='h-256 rounded-md bg-muted' />

            <h2 id='faq' className='mt-16 heading-4-semi-bold'>
              FAQ
            </h2>
            <div className='h-256 rounded-md bg-muted' />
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
          <div className='sticky top-0 z-1 flex h-64 items-center bg-base body-1-semi-bold'>
            Ledger Help Center
          </div>
          <article className='flex flex-col gap-16 pb-24'>
            <h1 className='heading-2-semi-bold'>Send crypto</h1>

            <h2 id='offset-before' className='mt-16 heading-4-semi-bold'>
              Before you send
            </h2>
            <div className='h-256 rounded-md bg-muted' />

            <h2 id='offset-send' className='mt-16 heading-4-semi-bold'>
              Send from Ledger Wallet
            </h2>
            <div className='h-256 rounded-md bg-muted' />

            <h2 id='offset-verify' className='mt-16 heading-4-semi-bold'>
              Verify the address
            </h2>
            <div className='h-256 rounded-md bg-muted' />

            <h2 id='offset-faq' className='mt-16 heading-4-semi-bold'>
              FAQ
            </h2>
            <div className='h-256 rounded-md bg-muted' />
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
            <div className='h-256 rounded-md bg-muted' />

            <h2 id='controlled-update' className='mt-16 heading-4-semi-bold'>
              Update your apps
            </h2>
            <div className='h-256 rounded-md bg-muted' />

            <h2 id='controlled-storage' className='mt-16 heading-4-semi-bold'>
              Free up storage
            </h2>
            <div className='h-256 rounded-md bg-muted' />

            <h2 id='controlled-faq' className='mt-16 heading-4-semi-bold'>
              FAQ
            </h2>
            <div className='h-256 rounded-md bg-muted' />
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
            <div className='h-256 rounded-md bg-muted' />

            <h2 id='hook-verify' className='mt-16 heading-4-semi-bold'>
              Verify it on your device
            </h2>
            <div className='h-256 rounded-md bg-muted' />

            <h2 id='hook-share' className='mt-16 heading-4-semi-bold'>
              Share it with the sender
            </h2>
            <div className='h-256 rounded-md bg-muted' />

            <h2 id='hook-faq' className='mt-16 heading-4-semi-bold'>
              FAQ
            </h2>
            <div className='h-256 rounded-md bg-muted' />
          </article>
        </div>
      </div>
    );
  },
};
