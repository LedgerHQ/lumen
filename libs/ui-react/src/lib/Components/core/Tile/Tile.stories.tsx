import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Settings,
  Plus,
  User,
  Apps,
  MoreVertical,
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
  TileSecondaryAction,
} from './Tile';

const meta = {
  component: Tile,
  subcomponents: {
    TileSecondaryAction,
    Spot,
    TileContent,
    TileTitle,
    TileDescription,
    TileTrailingContent,
  },
  id: 'react-tile',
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
    onClick: {
      action: 'clicked',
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

const tileSecondaryAction = (
  <TileSecondaryAction
    aria-label='More actions'
    icon={MoreVertical}
    onClick={() => console.log('secondary action clicked')}
  />
);

export const Base: Story = {
  args: {
    appearance: 'no-background',
    disabled: false,
    centered: false,
  },
  render: (args) => (
    <Tile {...args} className='w-112' secondaryAction={tileSecondaryAction}>
      <Spot icon={Settings} />
      <TileContent>
        <TileTitle>Item with Spot and Description</TileTitle>
        <TileDescription>Additional information</TileDescription>
      </TileContent>
    </Tile>
  ),
};

export const VariantsShowcase: Story = {
  render: () => (
    <div className='flex flex-col gap-16'>
      <Tile className='max-w-160' secondaryAction={tileSecondaryAction}>
        <Spot icon={User} />
        <TileContent>
          <TileTitle>User</TileTitle>
          <TileDescription>With description</TileDescription>
        </TileContent>
      </Tile>
      <Tile className='max-w-160' secondaryAction={tileSecondaryAction}>
        <Spot icon={Plus} />
        <TileContent>
          <TileTitle>Without Description</TileTitle>
        </TileContent>
      </Tile>
      <Tile className='max-w-160'>
        <Spot icon={Settings} />
        <TileContent>
          <TileTitle>Without secondary action</TileTitle>
          <TileDescription>Additional information</TileDescription>
        </TileContent>
      </Tile>
      <Tile className='max-w-160' secondaryAction={tileSecondaryAction}>
        <Spot icon={Settings} />
        <TileContent>
          <TileTitle>With Trailing Content</TileTitle>
          <TileDescription>Additional information</TileDescription>
          <TileTrailingContent>
            <Tag label='Custom' appearance='base' />
          </TileTrailingContent>
        </TileContent>
      </Tile>
      <Tile className='max-w-160' secondaryAction={tileSecondaryAction}>
        <Spot icon={Settings} />
        <TileContent>
          <TileTitle>With Trailing Content</TileTitle>
          <TileDescription>Additional information</TileDescription>
          <TileTrailingContent>
            <div className='body-2-semi-bold text-success'>+7.87%</div>
          </TileTrailingContent>
        </TileContent>
      </Tile>

      <Tile className='max-w-160' secondaryAction={tileSecondaryAction}>
        <Spot icon={Settings} />
        <TileContent>
          <TileTitle>With Trailing Content</TileTitle>
          <TileTrailingContent>
            <div className='body-2-semi-bold text-success'>+7.87%</div>
          </TileTrailingContent>
        </TileContent>
      </Tile>
    </div>
  ),
};

export const HorizontalList: Story = {
  render: () => (
    <div className='flex flex-col gap-16'>
      <div className='flex w-480 bg-base'>
        {Array.from({ length: 3 }).map((_, i) => (
          <Tile key={`list-1-${i}`} secondaryAction={tileSecondaryAction}>
            <Spot icon={Apps} />
            <TileContent>
              <TileTitle>Item {i + 1}</TileTitle>
              <TileDescription>Description {i + 1}</TileDescription>
            </TileContent>
          </Tile>
        ))}
      </div>
      <div className='flex w-480 overflow-x-auto bg-base'>
        {Array.from({ length: 5 }).map((_, i) => (
          <Tile
            key={`list-2-${i}`}
            className='w-128 shrink-0'
            secondaryAction={tileSecondaryAction}
          >
            <Spot icon={Apps} />
            <TileContent>
              <TileTitle>{`Item ${i + 1}`}</TileTitle>
              <TileDescription>
                Long description that should truncate appropriately
              </TileDescription>
            </TileContent>
          </Tile>
        ))}
      </div>
    </div>
  ),
};

export const ResponsiveLayout: Story = {
  render: () => (
    <div className='flex w-full flex-col gap-16'>
      <div>
        <Tile>
          <Spot icon={Apps} />
          <TileContent>
            <TileTitle>Item fill width</TileTitle>
            <TileDescription>Description fill width</TileDescription>
          </TileContent>
        </Tile>
      </div>
      <div className='flex'>
        <Tile className='w-224'>
          <Spot icon={Plus} />
          <TileContent>
            <TileTitle>Long Item with fixed width</TileTitle>
            <TileDescription>
              lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam,
              quos.
            </TileDescription>
          </TileContent>
        </Tile>
      </div>
    </div>
  ),
};

export const NumberOfLinesShowcase: Story = {
  render: () => (
    <div className='flex items-start gap-16'>
      <Tile className='w-224' appearance='card'>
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
      <Tile className='w-224' appearance='card'>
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
      <Tile className='w-224' appearance='card'>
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
    </div>
  ),
};

export const AppearanceShowcase: Story = {
  render: () => (
    <div className='flex flex-col gap-24'>
      <div>
        <h3 className='mb-8 heading-4'>No Background</h3>
        <div className='flex gap-16'>
          <Tile appearance='no-background' className='w-112'>
            <Spot icon={Settings} />
            <TileContent>
              <TileTitle>Hover me</TileTitle>
              <TileDescription>Hover state</TileDescription>
            </TileContent>
          </Tile>
          <Tile appearance='no-background' disabled className='w-112'>
            <Spot icon={Settings} />
            <TileContent>
              <TileTitle>Disabled</TileTitle>
              <TileDescription>Disabled state</TileDescription>
            </TileContent>
          </Tile>
        </div>
      </div>
      <div>
        <h3 className='mb-8 heading-4'>Card</h3>
        <div className='flex gap-16'>
          <Tile appearance='card' className='w-112'>
            <Spot icon={User} />
            <TileContent>
              <TileTitle>Hover me</TileTitle>
              <TileDescription>Hover state</TileDescription>
            </TileContent>
          </Tile>
          <Tile appearance='card' disabled className='w-112'>
            <Spot icon={User} />
            <TileContent>
              <TileTitle>Disabled</TileTitle>
              <TileDescription>Disabled state</TileDescription>
            </TileContent>
          </Tile>
        </div>
      </div>
    </div>
  ),
};

export const CenteredShowcase: Story = {
  render: () => (
    <div className='flex gap-8'>
      <Tile appearance='card' className='w-128'>
        <Spot icon={Apps} />
        <TileContent>
          <TileTitle>Title</TileTitle>
          <TileDescription>Description</TileDescription>
          <TileTrailingContent>
            <Tag label='Label' appearance='base' />
          </TileTrailingContent>
        </TileContent>
      </Tile>
      <Tile appearance='card' className='w-128'>
        <Spot icon={Apps} />
        <TileContent>
          <TileTitle>Title</TileTitle>
          <TileDescription>Description</TileDescription>
          <TileTrailingContent>
            <Tag label='Label' appearance='base' />
          </TileTrailingContent>
        </TileContent>
      </Tile>
      <Tile appearance='card' className='w-128'>
        <Spot icon={Apps} />
        <TileContent>
          <TileTitle>Title</TileTitle>
          <TileTrailingContent>
            <Tag label='Label' appearance='base' />
          </TileTrailingContent>
        </TileContent>
      </Tile>
      <Tile appearance='card' centered className='w-128'>
        <Spot icon={ChevronRight} />
        <TileContent>
          <TileTitle>Show more</TileTitle>
        </TileContent>
      </Tile>
    </div>
  ),
};

export const SizeShowcase: Story = {
  render: () => (
    <div className='flex flex-col gap-24'>
      <div>
        <h3 className='mb-8 heading-4'>Size 48 (default)</h3>
        <div className='flex gap-16'>
          <Tile appearance='card' className='w-112'>
            <Spot icon={Settings} size={48} />
            <TileContent>
              <TileTitle>Settings</TileTitle>
              <TileDescription>Size 48</TileDescription>
            </TileContent>
          </Tile>
          <Tile appearance='card' className='w-112'>
            <Spot appearance='success' icon={CheckmarkCircleFill} size={48} />
            <TileContent>
              <TileTitle>Check</TileTitle>
              <TileDescription>Size 48</TileDescription>
            </TileContent>
          </Tile>
        </div>
      </div>
      <div>
        <h3 className='mb-8 heading-4'>Size 40</h3>
        <div className='flex gap-16'>
          <Tile appearance='card' className='w-112'>
            <Spot icon={Settings} size={40} />
            <TileContent>
              <TileTitle>Settings</TileTitle>
              <TileDescription>Size 40</TileDescription>
            </TileContent>
          </Tile>
          <Tile appearance='card' className='w-112'>
            <Spot appearance='success' icon={CheckmarkCircleFill} size={40} />
            <TileContent>
              <TileTitle>Check</TileTitle>
              <TileDescription>Size 40</TileDescription>
            </TileContent>
          </Tile>
        </div>
      </div>
    </div>
  ),
};
