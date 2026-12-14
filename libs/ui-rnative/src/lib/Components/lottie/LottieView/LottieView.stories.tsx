/// <reference types="vite/client" />
import { success } from '@ledgerhq/lumen-symbols/lotties/success';
import type { LottieViewRef } from '@ledgerhq/lumen-utils-shared';
import type {
  Meta,
  StoryContext,
  StoryObj,
} from '@storybook/react-native-web-vite';
import { useRef, useState } from 'react';
import { Button } from '../../core/Button';
import { Box, Text } from '../../primitives';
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
  id: 'rnative-lottieview',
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
            // Props left at their default only add noise to the snippet.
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
    lx: { width: 's80', height: 's80' },
  },
};

export const ColorSchemeShowcase: Story = {
  render: () => (
    <Box lx={{ flexDirection: 'row', gap: 's24' }}>
      <Box lx={{ alignItems: 'center', gap: 's8' }}>
        <LottieView
          animation={success}
          colorScheme='light'
          loop
          lx={{ width: 's80', height: 's80' }}
        />
        <Text typography='body3' lx={{ color: 'muted' }}>
          light
        </Text>
      </Box>
      <Box lx={{ alignItems: 'center', gap: 's8' }}>
        <LottieView
          animation={success}
          colorScheme='dark'
          loop
          lx={{ width: 's80', height: 's80' }}
        />
        <Text typography='body3' lx={{ color: 'muted' }}>
          dark
        </Text>
      </Box>
    </Box>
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
      <Box lx={{ alignItems: 'center', gap: 's16' }}>
        <LottieView
          ref={ref}
          animation={success}
          loop
          lx={{ width: 's80', height: 's80' }}
        />
        <Box lx={{ flexDirection: 'row', gap: 's8' }}>
          <Button size='sm' onPress={togglePlayback}>
            {toggleLabel}
          </Button>
          <Button size='sm' onPress={stop}>
            Stop
          </Button>
        </Box>
      </Box>
    );
  },
};
