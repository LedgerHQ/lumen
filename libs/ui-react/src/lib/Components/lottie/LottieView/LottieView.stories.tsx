/// <reference types="vite/client" />
import { success } from '@ledgerhq/lumen-symbols/lotties/success';
import type { LottieViewRef } from '@ledgerhq/lumen-utils-shared';
import type { Meta, StoryContext, StoryObj } from '@storybook/react-vite';
import { useRef, useState } from 'react';
import { Button } from '../../core/Button';
import { LottieView } from './LottieView';
import type { LottieAnimation } from './types';

const animations: Record<string, LottieAnimation> = Object.fromEntries(
  Object.values(
    import.meta.glob<Record<string, LottieAnimation>>(
      [
        '../../../../../../symbols/src/lotties/*.ts',
        '!**/types.ts',
        '!**/*.d.ts',
      ],
      { eager: true },
    ),
  ).flatMap((exports) => Object.entries(exports)),
);

const meta = {
  id: 'react-lottieview',
  title: 'Symbols/Lottie/LottieView',
  tags: ['experimental'],
  component: LottieView,
  argTypes: {
    animation: {
      control: 'select',
      options: Object.keys(animations),
    },
  },
  parameters: {
    layout: 'centered',
    backgrounds: { default: 'light' },
    docs: { source: { language: 'tsx', format: true, type: 'code' } },
    chromatic: { disableSnapshot: true },
  },
} satisfies Meta<typeof LottieView>;

export default meta;
type Story = StoryObj<typeof LottieView>;

export const Base: Story = {
  parameters: {
    docs: {
      source: {
        type: 'dynamic',
        transform: (code: string, { args }: StoryContext): string =>
          code
            .replace(/\s*key="[^"]*"/, '')
            .replace(/\s*autoPlay(?=[\s/>])/, '')
            .replace(/\s*paused=\{false\}/, '')
            .replace(/\s*speed=\{1\}/, '')
            .replace(
              /animation=\{\{[\s\S]*?\}\}/,
              `animation={${String(args.animation)}}`,
            ),
      },
    },
  },
  render: ({ animation, ...args }) => (
    <LottieView
      key={[animation, args.loop, args.speed, args.autoPlay].join()}
      {...args}
      animation={animations[String(animation)]}
    />
  ),
  args: {
    animation: 'success',
    autoPlay: true,
    loop: true,
    paused: false,
    speed: 1,
    className: 'size-80',
  },
};

export const ColorSchemeShowcase: Story = {
  render: () => (
    <div className='flex gap-24'>
      <div className='flex flex-col items-center gap-8'>
        <LottieView
          animation={success}
          colorScheme='light'
          loop
          className='size-80'
        />
        <span className='body-3 text-muted'>light</span>
      </div>
      <div className='flex flex-col items-center gap-8'>
        <LottieView
          animation={success}
          colorScheme='dark'
          loop
          className='size-80'
        />
        <span className='body-3 text-muted'>dark</span>
      </div>
    </div>
  ),
};

export const WithRef: Story = {
  render: () => {
    const ref = useRef<LottieViewRef>(null);
    const [status, setStatus] = useState<'playing' | 'paused' | 'stopped'>(
      'playing',
    );

    const togglePlayback = (): void => {
      if (status === 'playing') {
        ref.current?.pause();
        setStatus('paused');
      } else {
        // eslint-disable-next-line storybook/context-in-play-function -- LottieViewRef.play, not a story play function
        ref.current?.play();
        setStatus('playing');
      }
    };

    const stop = (): void => {
      ref.current?.stop();
      setStatus('stopped');
    };

    const toggleLabel = {
      playing: 'Pause',
      paused: 'Resume',
      stopped: 'Start',
    }[status];

    return (
      <div className='flex flex-col items-center gap-16'>
        <LottieView ref={ref} animation={success} loop className='size-80' />
        <div className='flex gap-8'>
          <Button size='sm' onClick={togglePlayback}>
            {toggleLabel}
          </Button>
          <Button size='sm' onClick={stop}>
            Stop
          </Button>
        </div>
      </div>
    );
  },
};
