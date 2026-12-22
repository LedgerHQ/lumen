import type { Meta, StoryObj } from '@storybook/react-vite';
import { Fragment, useRef, useState } from 'react';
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

export const WithInitialSection: Story = {
  beforeEach: () => {
    window.history.replaceState(null, '', '#initial-fees');
    return () => {
      const { pathname, search } = window.location;
      window.history.replaceState(null, '', pathname + search);
    };
  },
  render: () => {
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const sections = [
      { id: 'initial-buy', title: 'Buy crypto' },
      { id: 'initial-pay', title: 'Choose a payment method' },
      { id: 'initial-fees', title: 'Understand the fees' },
      { id: 'initial-faq', title: 'FAQ' },
    ];

    return (
      <div className='flex gap-48'>
        <div
          ref={scrollContainerRef}
          className='h-560 scrollbar-custom w-480 overflow-y-auto pe-24 text-base'
        >
          <article className='flex flex-col gap-16 pb-24'>
            <h1 className='heading-2-semi-bold'>Buy crypto with Ledger</h1>
            {sections.map((section) => (
              <Fragment key={section.id}>
                <h2 id={section.id} className='mt-16 heading-4-semi-bold'>
                  {section.title}
                </h2>
                <div className='h-256 rounded-md bg-muted' />
              </Fragment>
            ))}
          </article>
        </div>
        <TableOfContents
          scrollContainerRef={scrollContainerRef}
          className='w-256'
        >
          <TableOfContentsTitle>On this page</TableOfContentsTitle>
          <TableOfContentsList>
            {sections.map((section) => (
              <TableOfContentsItem key={section.id} value={section.id}>
                {section.title}
              </TableOfContentsItem>
            ))}
          </TableOfContentsList>
        </TableOfContents>
      </div>
    );
  },
};

export const WithControlledValue: Story = {
  render: () => {
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const sections = [
      { id: 'controlled-install', title: 'Install an app' },
      { id: 'controlled-update', title: 'Update your apps' },
      { id: 'controlled-storage', title: 'Free up storage' },
      { id: 'controlled-faq', title: 'FAQ' },
    ];
    const [value, setValue] = useState(sections[0].id);
    const index = sections.findIndex((section) => section.id === value);

    return (
      <div className='flex gap-48'>
        <div
          ref={scrollContainerRef}
          className='h-560 scrollbar-custom w-480 overflow-y-auto pe-24 text-base'
        >
          <article className='flex flex-col gap-16 pb-24'>
            <h1 className='heading-2-semi-bold'>Manage apps on your device</h1>
            {sections.map((section) => (
              <Fragment key={section.id}>
                <h2 id={section.id} className='mt-16 heading-4-semi-bold'>
                  {section.title}
                </h2>
                <div className='h-256 rounded-md bg-muted' />
              </Fragment>
            ))}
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
              {sections.map((section) => (
                <TableOfContentsItem key={section.id} value={section.id}>
                  {section.title}
                </TableOfContentsItem>
              ))}
            </TableOfContentsList>
          </TableOfContents>
          <div className='flex gap-8'>
            <Button
              appearance='gray'
              size='sm'
              disabled={index <= 0}
              onClick={() => setValue(sections[index - 1].id)}
            >
              Previous
            </Button>
            <Button
              appearance='gray'
              size='sm'
              disabled={index >= sections.length - 1}
              onClick={() => setValue(sections[index + 1].id)}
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
    const sections = [
      { id: 'hook-receive', tab: 'Receive', title: 'Get your address' },
      { id: 'hook-verify', tab: 'Verify', title: 'Verify it on your device' },
      { id: 'hook-share', tab: 'Share', title: 'Share it with the sender' },
      { id: 'hook-faq', tab: 'FAQ', title: 'FAQ' },
    ];
    const { activeId, scrollTo } = useScrollSpy({
      ids: sections.map((section) => section.id),
      scrollContainerRef,
    });

    return (
      <div className='flex w-480 flex-col gap-16'>
        <SegmentedControl
          tabLayout='fit'
          selectedValue={activeId ?? sections[0].id}
          onSelectedChange={scrollTo}
          className='w-fit'
        >
          {sections.map((section) => (
            <SegmentedControlButton key={section.id} value={section.id}>
              {section.tab}
            </SegmentedControlButton>
          ))}
        </SegmentedControl>
        <div
          ref={scrollContainerRef}
          className='h-480 scrollbar-custom overflow-y-auto pe-24 text-base'
        >
          <article className='flex flex-col gap-16 pb-24'>
            <h1 className='heading-2-semi-bold'>Receive crypto</h1>
            {sections.map((section) => (
              <Fragment key={section.id}>
                <h2 id={section.id} className='mt-16 heading-4-semi-bold'>
                  {section.title}
                </h2>
                <div className='h-256 rounded-md bg-muted' />
              </Fragment>
            ))}
          </article>
        </div>
      </div>
    );
  },
};
