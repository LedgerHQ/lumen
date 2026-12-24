import type { Meta, StoryObj } from '@storybook/react-vite';
import { SectionHeader } from '../shared';

const meta = {
  id: 'react-scrollbar',
  title: 'Foundations/Styles/Scrollbar',
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const PLACEHOLDER_ITEMS = Array.from({ length: 30 }, (_, i) => `Item ${i + 1}`);

const ScrollableBox = ({
  title,
  utilityClass,
  description,
}: {
  title: string;
  utilityClass: string;
  description?: string;
}) => (
  <div>
    <div
      tabIndex={0}
      className={`h-224 overflow-y-auto rounded-lg border border-muted-subtle bg-canvas p-16 ${utilityClass}`}
    >
      {PLACEHOLDER_ITEMS.map((item) => (
        <div
          key={item}
          className='border-b border-muted-subtle py-12 body-2 text-base'
        >
          {item}
        </div>
      ))}
    </div>
    <div className='mt-8 body-2 text-base'>{title}</div>
    <div className='mt-4 body-4 text-muted'>
      <code>{utilityClass}</code> {description}
    </div>
  </div>
);

export const Scrollbar: Story = {
  render: () => (
    <div className='p-24'>
      <SectionHeader
        title='Scrollbar'
        description='Every scrollable element gets the Lumen thin scrollbar by default, no class needed. Use scrollbar-none to hide it while keeping the element scrollable. scrollbar-custom is kept for compatibility but is no longer needed.'
      />
      <div className='grid grid-cols-1 gap-40 lg:grid-cols-2'>
        <ScrollableBox
          title='Default'
          utilityClass=''
          description='Lumen thin scrollbar, applied to every element'
        />
        <ScrollableBox title='None' utilityClass='scrollbar-none' />
      </div>
    </div>
  ),
};
