import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { Box, Text } from '../../primitives';
import {
  Settings,
  Plus,
  User,
  Apps,
  ChevronRight,
  CheckmarkCircleFill,
} from '../../symbols';
import { Spot } from '../Spot';
import { Tag } from '../Tag/Tag';
import {
  Tile,
  TileContent,
  TileTitle,
  TileDescription,
  TileTrailingContent,
} from './Tile';

const meta = {
  component: Tile,
  subcomponents: {
    TileContent,
    TileTitle,
    TileDescription,
    TileTrailingContent,
  },
  id: 'rnative-tile',
  title: 'Core/Tile',
  parameters: {
    docs: {
      source: {
        language: 'tsx',
        format: true,
        type: 'code',
      },
    },
  },
  argTypes: {
    onPress: {
      action: 'pressed',
    },
    onLongPress: {
      action: 'long pressed',
    },
    appearance: {
      control: 'select',
      options: ['no-background', 'card'],
    },
    disabled: {
      control: 'boolean',
    },
    centered: {
      control: 'boolean',
    },
  },
} satisfies Meta<typeof Tile>;

export default meta;
type Story = StoryObj<typeof Tile>;

export const Base: Story = {
  args: {
    appearance: 'no-background',
    disabled: false,
    centered: false,
    children: null,
  },
  render: (args) => (
    <Tile {...args} lx={{ maxWidth: 's112' }}>
      <Spot icon={Settings} />
      <TileContent>
        <TileTitle>Item with Spot and Description</TileTitle>
        <TileDescription>Additional information</TileDescription>
      </TileContent>
    </Tile>
  ),
};

export const VariantsShowcase: Story = {
  args: {
    children: null,
  },
  render: () => (
    <Box lx={{ flexDirection: 'column', gap: 's16' }}>
      <Tile lx={{ maxWidth: 's176' }}>
        <Spot icon={User} />
        <TileContent>
          <TileTitle>User</TileTitle>
          <TileDescription>With description</TileDescription>
        </TileContent>
      </Tile>
      <Tile lx={{ maxWidth: 's176' }}>
        <Spot icon={Plus} />
        <TileContent>
          <TileTitle>Without Description</TileTitle>
        </TileContent>
      </Tile>
      <Tile lx={{ maxWidth: 's176' }}>
        <Spot icon={Settings} />
        <TileContent>
          <TileTitle>With Trailing Content</TileTitle>
          <TileDescription>Additional information</TileDescription>
          <TileTrailingContent>
            <Tag label='Custom' appearance='base' />
          </TileTrailingContent>
        </TileContent>
      </Tile>
      <Tile lx={{ maxWidth: 's176' }}>
        <Spot icon={Settings} />
        <TileContent>
          <TileTitle>With Trailing Content</TileTitle>
          <TileDescription>Additional information</TileDescription>
          <TileTrailingContent>
            <Text typography='body2SemiBold' lx={{ color: 'success' }}>
              +7.87%
            </Text>
          </TileTrailingContent>
        </TileContent>
      </Tile>
    </Box>
  ),
};

export const WithSecondaryAction: Story = {
  args: {
    children: null,
  },
  render: () => (
    <Tile
      onLongPress={() => alert('Long press - secondary action triggered!')}
      lx={{ maxWidth: 's176' }}
    >
      <Spot icon={Settings} />
      <TileContent>
        <TileTitle>Long Press Me</TileTitle>
        <TileDescription>Try long pressing this tile</TileDescription>
      </TileContent>
    </Tile>
  ),
};

export const HorizontalList: Story = {
  args: {
    children: null,
  },
  render: () => (
    <Box lx={{ flexDirection: 'column', gap: 's16' }}>
      <Box
        lx={{
          position: 'relative',
          flexDirection: 'row',
          width: 's480',
          backgroundColor: 'base',
        }}
      >
        {Array.from({ length: 3 }).map((_, i) => (
          <Tile key={`list-1-${i}`}>
            <Spot icon={Apps} />
            <TileContent>
              <TileTitle>Item {i + 1}</TileTitle>
              <TileDescription>Description {i + 1}</TileDescription>
            </TileContent>
          </Tile>
        ))}
      </Box>
      <Box
        lx={{
          flexDirection: 'row',
          width: 's480',
          position: 'relative',
          backgroundColor: 'base',
          overflow: 'scroll',
        }}
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <Tile key={`list-2-${i}`} lx={{ width: 's128', flexShrink: 0 }}>
            <Spot icon={Apps} />
            <TileContent>
              <TileTitle>Item {i + 1}</TileTitle>
              <TileDescription>
                Long description that should truncate appropriately
              </TileDescription>
            </TileContent>
          </Tile>
        ))}
      </Box>
    </Box>
  ),
};

export const ResponsiveLayout: Story = {
  args: {
    children: null,
  },
  render: () => (
    <Box lx={{ width: 'full', flexDirection: 'column', gap: 's16' }}>
      <Box>
        <Tile>
          <Spot icon={Apps} />
          <TileContent>
            <TileTitle>Item fill width</TileTitle>
            <TileDescription>Description fill width</TileDescription>
          </TileContent>
        </Tile>
      </Box>
      <Box lx={{ alignItems: 'center', justifyContent: 'center' }}>
        <Tile lx={{ width: 's224' }}>
          <Spot icon={Plus} />
          <TileContent>
            <TileTitle>Long Item with fixed width</TileTitle>
            <TileDescription>
              lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam,
              quos.
            </TileDescription>
          </TileContent>
        </Tile>
      </Box>
    </Box>
  ),
};

export const NumberOfLinesShowcase: Story = {
  args: {
    children: null,
  },
  render: () => (
    <Box lx={{ flexDirection: 'row', alignItems: 'flex-start', gap: 's16' }}>
      <Tile lx={{ width: 's224' }} appearance='card'>
        <Spot icon={Apps} />
        <TileContent>
          <TileTitle>
            A very long tile title that is cut after one line
          </TileTitle>
          <TileDescription>
            A very long tile description that is cut after one line, the rest
            stays hidden
          </TileDescription>
        </TileContent>
      </Tile>
      <Tile lx={{ width: 's224' }} appearance='card'>
        <Spot icon={Apps} />
        <TileContent>
          <TileTitle numberOfLines={2}>
            A very long tile title that is cut after two lines, but not after
            three lines
          </TileTitle>
          <TileDescription numberOfLines={3}>
            A very long tile description that is cut after three lines, but not
            after two lines, so the rest of this text stays hidden
          </TileDescription>
        </TileContent>
      </Tile>
      <Tile lx={{ width: 's224' }} appearance='card'>
        <Spot icon={Apps} />
        <TileContent>
          <TileTitle numberOfLines={0}>
            A very long tile title that is never cut because numberOfLines is
            set to 0
          </TileTitle>
          <TileDescription numberOfLines={0}>
            A very long tile description that is never cut because numberOfLines
            is set to 0, so the whole text stays visible
          </TileDescription>
        </TileContent>
      </Tile>
    </Box>
  ),
};

export const AppearanceShowcase: Story = {
  args: {
    children: null,
  },
  render: () => (
    <Box lx={{ flexDirection: 'column', gap: 's24' }}>
      <Box>
        <Box lx={{ marginBottom: 's8' }}>
          <Text typography='body2SemiBold'>No Background</Text>
        </Box>
        <Box lx={{ flexDirection: 'row', gap: 's16' }}>
          <Tile appearance='no-background' lx={{ width: 's112' }}>
            <Spot icon={Settings} />
            <TileContent>
              <TileTitle>Press me</TileTitle>
              <TileDescription>Press state</TileDescription>
            </TileContent>
          </Tile>
          <Tile appearance='no-background' disabled lx={{ width: 's112' }}>
            <Spot icon={Settings} disabled />
            <TileContent>
              <TileTitle>Disabled</TileTitle>
              <TileDescription>Disabled state</TileDescription>
            </TileContent>
          </Tile>
        </Box>
      </Box>
      <Box>
        <Box lx={{ marginBottom: 's8' }}>
          <Text typography='body2SemiBold'>Card</Text>
        </Box>
        <Box lx={{ flexDirection: 'row', gap: 's16' }}>
          <Tile appearance='card' lx={{ width: 's112' }}>
            <Spot icon={User} />
            <TileContent>
              <TileTitle>Press me</TileTitle>
              <TileDescription>Press state</TileDescription>
            </TileContent>
          </Tile>
          <Tile appearance='card' disabled lx={{ width: 's112' }}>
            <Spot icon={User} disabled />
            <TileContent>
              <TileTitle>Disabled</TileTitle>
              <TileDescription>Disabled state</TileDescription>
            </TileContent>
          </Tile>
        </Box>
      </Box>
    </Box>
  ),
};

export const CenteredShowcase: Story = {
  args: {
    children: null,
  },
  render: () => (
    <Box lx={{ flexDirection: 'row', gap: 's8' }}>
      <Tile appearance='card' lx={{ width: 's128' }}>
        <Spot icon={Apps} />
        <TileContent>
          <TileTitle>Title</TileTitle>
          <TileDescription>Description</TileDescription>
          <TileTrailingContent>
            <Tag label='Label' appearance='base' />
          </TileTrailingContent>
        </TileContent>
      </Tile>
      <Tile appearance='card' lx={{ width: 's128' }}>
        <Spot icon={Apps} />
        <TileContent>
          <TileTitle>Title</TileTitle>
          <TileDescription>Description</TileDescription>
          <TileTrailingContent>
            <Tag label='Label' appearance='base' />
          </TileTrailingContent>
        </TileContent>
      </Tile>
      <Tile appearance='card' lx={{ width: 's128' }}>
        <Spot icon={Apps} />
        <TileContent>
          <TileTitle>Title</TileTitle>
          <TileDescription>Description</TileDescription>
          <TileTrailingContent>
            <Tag label='Label' appearance='base' />
          </TileTrailingContent>
        </TileContent>
      </Tile>
      <Tile appearance='card' centered lx={{ width: 's128' }}>
        <Spot icon={ChevronRight} />
        <TileContent>
          <TileTitle>Show more</TileTitle>
        </TileContent>
      </Tile>
    </Box>
  ),
};

export const SizeShowcase: Story = {
  args: {
    children: null,
  },
  render: () => (
    <Box lx={{ flexDirection: 'column', gap: 's24' }}>
      <Box>
        <Box lx={{ marginBottom: 's8' }}>
          <Text typography='body2SemiBold'>Size 48 (default)</Text>
        </Box>
        <Box lx={{ flexDirection: 'row', gap: 's16' }}>
          <Tile appearance='card' lx={{ width: 's112' }}>
            <Spot icon={Settings} size={48} />
            <TileContent>
              <TileTitle>Settings</TileTitle>
              <TileDescription>Size 48</TileDescription>
            </TileContent>
          </Tile>
          <Tile appearance='card' lx={{ width: 's112' }}>
            <Spot appearance='success' icon={CheckmarkCircleFill} size={48} />
            <TileContent>
              <TileTitle>Check</TileTitle>
              <TileDescription>Size 48</TileDescription>
            </TileContent>
          </Tile>
        </Box>
      </Box>
      <Box>
        <Box lx={{ marginBottom: 's8' }}>
          <Text typography='body2SemiBold'>Size 40</Text>
        </Box>
        <Box lx={{ flexDirection: 'row', gap: 's16' }}>
          <Tile appearance='card' lx={{ width: 's112' }}>
            <Spot icon={Settings} size={40} />
            <TileContent>
              <TileTitle>Settings</TileTitle>
              <TileDescription>Size 40</TileDescription>
            </TileContent>
          </Tile>
          <Tile appearance='card' lx={{ width: 's112' }}>
            <Spot appearance='success' icon={CheckmarkCircleFill} size={40} />
            <TileContent>
              <TileTitle>Check</TileTitle>
              <TileDescription>Size 40</TileDescription>
            </TileContent>
          </Tile>
        </Box>
      </Box>
    </Box>
  ),
};
