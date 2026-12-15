import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { useTheme } from '../../../../styles';
import { Box } from '../../primitives/Box';
import { Text } from '../../primitives/Text';
import { Button } from '../Button';
import { ScopedColorScheme } from './ScopedColorScheme';

const meta = {
  component: ScopedColorScheme,
  id: 'rnative-scopedcolorscheme',
  title: 'Core/ScopedColorScheme',
  parameters: {
    docs: { source: { language: 'tsx', format: true, type: 'dynamic' } },
    actions: { disable: true },
  },
} satisfies Meta<typeof ScopedColorScheme>;

export default meta;
type Story = StoryObj<typeof ScopedColorScheme>;

const SchemeCard = ({ label }: { label: string }) => {
  const { colorScheme } = useTheme();
  return (
    <Box
      lx={{
        gap: 's12',
        padding: 's16',
        borderRadius: 'md',
        backgroundColor: 'canvas',
      }}
    >
      <Text typography='body2' lx={{ color: 'base' }}>
        {label}: useTheme() reports {colorScheme}
      </Text>
      <Button appearance='base' size='sm'>
        Action
      </Button>
    </Box>
  );
};

export const Base: Story = {
  args: {
    colorScheme: 'light',
  },
  render: (args) => (
    <Box lx={{ gap: 's16' }}>
      <SchemeCard label='App' />
      <ScopedColorScheme {...args}>
        <SchemeCard label='Scope' />
      </ScopedColorScheme>
    </Box>
  ),
};

export const ColorSchemeShowcase: Story = {
  render: () => (
    <Box lx={{ gap: 's16' }}>
      <ScopedColorScheme colorScheme='light'>
        <SchemeCard label='Light' />
      </ScopedColorScheme>
      <ScopedColorScheme colorScheme='dark'>
        <SchemeCard label='Dark' />
      </ScopedColorScheme>
    </Box>
  ),
};

export const Nested: Story = {
  render: () => (
    <ScopedColorScheme colorScheme='dark'>
      <SchemeCard label='Outer' />
      <ScopedColorScheme colorScheme='light'>
        <Box lx={{ marginTop: 's16' }}>
          <SchemeCard label='Inner' />
        </Box>
      </ScopedColorScheme>
    </ScopedColorScheme>
  ),
};
