import { Box, Slider, Text } from '@ledgerhq/lumen-ui-rnative';
import { useState } from 'react';

const slippageMarks = [
  { value: 0.1, label: '0.1%' },
  { value: 0.5, label: '0.5%' },
  { value: 1, label: '1%' },
  { value: 3, label: '3%' },
];

export default function Sliders() {
  const [volume, setVolume] = useState(40);
  const [saved, setSaved] = useState(40);
  const [slippage, setSlippage] = useState(0.5);

  return (
    <Box lx={{ flexDirection: 'column', gap: 's32', width: 'full' }}>
      <Box lx={{ gap: 's8' }}>
        <Box lx={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text typography='body2' lx={{ color: 'base' }}>
            Volume
          </Text>
          <Text typography='body2' lx={{ color: 'base' }}>
            {volume}
          </Text>
        </Box>
        <Slider
          accessibilityLabel='Volume'
          value={volume}
          onLiveChange={setVolume}
          onValueChange={setSaved}
          valueLabelDisplay='auto'
        />
        <Text typography='body3' lx={{ color: 'muted' }}>
          Saved on release: {saved}
        </Text>
      </Box>

      <Box lx={{ gap: 's8' }}>
        <Box lx={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text typography='body2' lx={{ color: 'base' }}>
            Slippage
          </Text>
          <Text typography='body2' lx={{ color: 'base' }}>
            {slippage}%
          </Text>
        </Box>
        <Slider
          accessibilityLabel='Slippage'
          min={0.1}
          max={3}
          step={null}
          marks={slippageMarks}
          value={slippage}
          onLiveChange={setSlippage}
          valueLabelDisplay='auto'
          valueLabelFormat={(value) => `${value}%`}
        />
      </Box>

      <Slider
        accessibilityLabel='Level'
        min={0}
        max={4}
        step={1}
        marks
        defaultValue={2}
      />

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

      <Slider accessibilityLabel='Disabled' defaultValue={50} disabled />
    </Box>
  );
}
