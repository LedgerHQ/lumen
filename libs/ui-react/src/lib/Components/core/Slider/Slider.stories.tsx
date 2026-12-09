import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Slider } from './Slider';

const meta = {
  id: 'react-slider',
  title: 'Core/Slider',
  component: Slider,
  argTypes: {
    min: { control: 'number' },
    max: { control: 'number' },
    step: { control: 'number' },
    marks: { control: 'boolean' },
    valueLabelDisplay: { control: 'inline-radio', options: ['auto', 'off'] },
    disabled: { control: 'boolean' },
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
    <div className='w-320'>
      <Slider aria-label='Volume' {...args} />
    </div>
  ),
};

export const StatesShowcase: Story = {
  parameters: { docs: { source: { type: 'dynamic' } } },
  render: () => (
    <div className='flex w-320 flex-col gap-32'>
      <Slider aria-label='Enabled' defaultValue={50} />
      <Slider aria-label='Disabled' defaultValue={50} disabled />
    </div>
  ),
};

export const WithSteps: Story = {
  parameters: { docs: { source: { type: 'dynamic' } } },
  render: () => (
    <div className='w-320'>
      <Slider
        aria-label='Level'
        min={0}
        max={4}
        step={1}
        marks
        defaultValue={2}
      />
    </div>
  ),
};

export const WithCustomMarks: Story = {
  render: () => {
    const [value, setValue] = useState(0.5);

    return (
      <div className='flex w-320 flex-col gap-8'>
        <div className='flex justify-between body-2 text-base'>
          <span id='slippage-title'>Slippage</span>
          <span>{value}%</span>
        </div>
        <Slider
          aria-labelledby='slippage-title'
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
      </div>
    );
  },
};

export const WithMinMaxLabels: Story = {
  parameters: { docs: { source: { type: 'dynamic' } } },
  render: () => (
    <div className='w-320'>
      <Slider
        aria-label='Leverage'
        min={1}
        max={10}
        defaultValue={3}
        marks={[
          { value: 1, label: '1x' },
          { value: 10, label: '10x' },
        ]}
      />
    </div>
  ),
};

export const WithCommittedValue: Story = {
  render: () => {
    const [value, setValue] = useState(30);
    const [saved, setSaved] = useState(30);

    return (
      <div className='flex w-320 flex-col gap-8 body-3 text-muted'>
        <Slider
          aria-label='Volume'
          value={value}
          onLiveChange={setValue}
          onValueChange={setSaved}
        />
        <span>
          Live: {value} · Saved on release: {saved}
        </span>
      </div>
    );
  },
};
