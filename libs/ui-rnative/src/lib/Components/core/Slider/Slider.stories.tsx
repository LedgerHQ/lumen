import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { useState } from 'react';
import { Box, Text } from '../../primitives';
import { Slider } from './Slider';

const meta = {
  id: 'rnative-slider',
  title: 'Core/Slider',
  component: Slider,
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
    min: { control: 'number' },
    max: { control: 'number' },
    step: { control: 'number' },
    marks: { control: 'boolean' },
    valueLabelDisplay: { control: 'inline-radio', options: ['auto', 'off'] },
    disabled: { control: 'boolean' },
  },
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof Slider>;

export const Base: Story = {
  parameters: { docs: { source: { type: 'dynamic' } } },
  args: {
    min: 0,
    max: 100,
    step: 1,
    defaultValue: 40,
    marks: false,
    valueLabelDisplay: 'auto',
    disabled: false,
  },
  render: (args) => (
    <Box lx={{ width: 's320' }}>
      <Slider accessibilityLabel='Volume' {...args} />
    </Box>
  ),
};

export const StatesShowcase: Story = {
  parameters: { docs: { source: { type: 'dynamic' } } },
  render: () => (
    <Box lx={{ width: 's320', gap: 's32' }}>
      <Slider accessibilityLabel='Enabled' defaultValue={50} />
      <Slider accessibilityLabel='Disabled' defaultValue={50} disabled />
    </Box>
  ),
};

export const WithSteps: Story = {
  parameters: { docs: { source: { type: 'dynamic' } } },
  render: () => (
    <Box lx={{ width: 's320' }}>
      <Slider
        accessibilityLabel='Level'
        min={0}
        max={4}
        step={1}
        marks
        defaultValue={2}
      />
    </Box>
  ),
};

export const WithCustomMarks: Story = {
  render: () => {
    const [value, setValue] = useState(0.5);

    return (
      <Box lx={{ width: 's320', gap: 's8' }}>
        <Box lx={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text typography='body2' lx={{ color: 'base' }}>
            Slippage
          </Text>
          <Text typography='body2' lx={{ color: 'base' }}>
            {value}%
          </Text>
        </Box>
        <Slider
          accessibilityLabel='Slippage'
          min={0.1}
          max={3}
          step={null}
          value={value}
          onLiveChange={setValue}
          valueLabelDisplay='auto'
          valueLabelFormat={(v) => `${v}%`}
          marks={[
            { value: 0.1, label: '0.1%' },
            { value: 0.5, label: '0.5%' },
            { value: 1, label: '1%' },
            { value: 3, label: '3%' },
          ]}
        />
      </Box>
    );
  },
};

export const WithMinMaxLabels: Story = {
  parameters: { docs: { source: { type: 'dynamic' } } },
  render: () => (
    <Box lx={{ width: 's320' }}>
      <Slider
        accessibilityLabel='Leverage'
        min={1}
        max={10}
        defaultValue={3}
        marks={[
          { value: 1, label: '1x' },
          { value: 10, label: '10x' },
        ]}
      />
    </Box>
  ),
};

export const WithCommittedValue: Story = {
  render: () => {
    const [value, setValue] = useState(30);
    const [saved, setSaved] = useState(30);

    return (
      <Box lx={{ width: 's320', gap: 's8' }}>
        <Slider
          accessibilityLabel='Volume'
          value={value}
          onLiveChange={setValue}
          onValueChange={setSaved}
        />
        <Text typography='body3' lx={{ color: 'muted' }}>
          Live: {value} · Saved on release: {saved}
        </Text>
      </Box>
    );
  },
};
