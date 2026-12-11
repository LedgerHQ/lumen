import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { useState } from 'react';
import { SymbolGallery } from '../../../../../.storybook/components';
import { useTheme } from '../../../../styles';
import { Box, Text, Pressable } from '../../primitives';
import * as Icons from '../../symbols';
import type { IconSize } from './types';

const meta = {
  parameters: { docs: { source: { type: 'code' } } },
  id: 'rnative-icon',
  title: 'Symbols/Interface Icons',
} satisfies Meta;

export default meta;

const sizes: IconSize[] = [12, 16, 20, 24, 32, 40, 48, 56];

type IconName = keyof typeof Icons;
const iconNames = Object.keys(Icons) as IconName[];

const sizeIconNames: IconName[] = [
  'Home',
  'Settings',
  'Heart',
  'Star',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowUp',
];

type IconStoryProps = {
  size: IconSize;
  name: IconName;
  color?: string;
  disabled?: boolean;
};

export const Base: StoryObj<IconStoryProps> = {
  args: {
    size: 24,
    name: 'Home',
  },
  argTypes: {
    size: {
      control: 'select',
      options: sizes,
      description: 'The size of the icon in pixels',
    },
    name: {
      control: 'select',
      options: iconNames,
      description: 'The name of the icon to display',
    },
    color: {
      control: 'color',
      description: 'The color of the icon',
    },
    disabled: {
      control: 'boolean',
    },
  },
  render: (args) => {
    const { theme } = useTheme();
    const IconComponent = Icons[args.name];
    const iconColor = args.color ?? theme.colors.text.base;

    return (
      <Box lx={{ padding: 's8' }}>
        <Box lx={{ flexDirection: 'column', alignItems: 'center', gap: 's4' }}>
          <IconComponent size={args.size} style={{ color: iconColor }} />
          <Text lx={{ color: 'base' }}>{args.name}</Text>
        </Box>
      </Box>
    );
  },
};

export const Sizes: StoryObj = {
  render: () => {
    const { theme } = useTheme();
    const [copiedName, setCopiedName] = useState<string | null>(null);

    return (
      <Box lx={{ flexDirection: 'column', gap: 's16' }}>
        {sizes.map((size) => (
          <Box key={size} lx={{ flexDirection: 'column' }}>
            <Text typography='heading4' lx={{ marginBottom: 's16' }}>
              Size {size}px
            </Text>
            <Box
              lx={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                gap: 's8',
                borderRadius: 'sm',
                padding: 's8',
              }}
              style={{
                borderWidth: 1,
                borderColor: theme.colors.border.mutedSubtle,
              }}
            >
              {sizeIconNames.map((iconName) => {
                const IconComponent = Icons[iconName];

                return (
                  <Pressable
                    key={iconName}
                    onPress={async () => {
                      try {
                        await navigator.clipboard.writeText(iconName);
                        setCopiedName(iconName);
                        setTimeout(() => setCopiedName(null), 1500);
                      } catch (err) {
                        console.error('Failed to copy:', err);
                      }
                    }}
                    lx={{
                      position: 'relative',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 's8',
                      borderRadius: 'sm',
                      padding: 's16',
                      width: 's96',
                    }}
                    style={({ pressed }) => ({
                      backgroundColor: pressed
                        ? theme.colors.bg.mutedPressed
                        : 'transparent',
                    })}
                  >
                    <IconComponent
                      size={size}
                      style={{ color: theme.colors.text.base }}
                    />
                    <Text typography='body4' lx={{ color: 'muted' }}>
                      {iconName}
                    </Text>
                    {copiedName === iconName && (
                      <Box
                        lx={{
                          position: 'absolute',
                          top: 's0',
                          left: 's0',
                          right: 's0',
                          bottom: 's0',
                          alignItems: 'center',
                          justifyContent: 'center',
                          borderRadius: 'sm',
                          backgroundColor: 'muted',
                        }}
                      >
                        <Text typography='body4' lx={{ color: 'onAccent' }}>
                          Copied!
                        </Text>
                      </Box>
                    )}
                  </Pressable>
                );
              })}
            </Box>
          </Box>
        ))}
      </Box>
    );
  },
};

export const Gallery: StoryObj = {
  parameters: { layout: 'fullscreen' },
  render: () => {
    const { theme } = useTheme();

    return (
      <SymbolGallery
        label='icons'
        items={Object.entries(Icons).map(([name, IconComponent]) => ({
          name,
          preview: (
            <IconComponent
              size={24}
              style={{ color: theme.colors.text.base }}
            />
          ),
          copyValue: name,
        }))}
      />
    );
  },
};
