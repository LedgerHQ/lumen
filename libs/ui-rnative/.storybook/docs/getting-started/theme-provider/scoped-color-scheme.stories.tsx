import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import {
  Box,
  Button,
  ScopedColorScheme,
  Text,
} from '../../../../src/lib/Components';

const meta = {
  component: ScopedColorScheme,
  id: 'rnative-scopedcolorscheme',
  title: 'Getting Started/Theme Provider/Scoped Color Scheme',
  parameters: {
    docs: { source: { language: 'tsx', format: true, type: 'dynamic' } },
    actions: { disable: true },
  },
} satisfies Meta<typeof ScopedColorScheme>;

export default meta;
type Story = StoryObj<typeof ScopedColorScheme>;

export const Base: Story = {
  parameters: {
    layout: 'centered',
    backgrounds: { default: 'light' },
  },
  args: {
    colorScheme: 'dark',
  },
  render: (args) => (
    <Box lx={{ gap: 's16' }}>
      <Box
        lx={{
          gap: 's12',
          padding: 's16',
          borderRadius: 'md',
          backgroundColor: 'surface',
        }}
      >
        <Text typography='body2' lx={{ color: 'base' }}>
          Follows the app
        </Text>
        <Button appearance='base' size='sm'>
          Action
        </Button>
      </Box>
      <ScopedColorScheme {...args}>
        <Box
          lx={{
            gap: 's12',
            padding: 's16',
            borderRadius: 'md',
            backgroundColor: 'surface',
          }}
        >
          <Text typography='body2' lx={{ color: 'base' }}>
            Forced by the scope
          </Text>
          <Button appearance='base' size='sm'>
            Action
          </Button>
        </Box>
      </ScopedColorScheme>
    </Box>
  ),
};
