import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  keepPreviousData,
  useInfiniteQuery,
  useQuery,
} from '@tanstack/react-query';
import {
  getPaginationRowModel,
  type PaginationState,
  type SortingState,
} from '@tanstack/react-table';
import { useMemo, useState } from 'react';
import { Android } from '../../symbols';
import { Button } from '../Button/Button';
import { Skeleton } from '../Skeleton/Skeleton';
import { Spot } from '../Spot';
import {
  TableActionBar,
  TableActionBarLeading,
  TableActionBarTrailing,
  TableCellItem,
  TableCellContent,
  TableCellContentTitle,
  TableCellContentDescription,
  TableCellContentRow,
  TableInfoIcon,
} from '../Table';
import { Tag } from '../Tag';
import { Tooltip, TooltipContent, TooltipTrigger } from '../Tooltip';
import {
  DataTableRoot,
  DataTable,
  DataTableGlobalSearchInput,
  DataTablePagination,
  DataTableShowMore,
} from './DataTable';
import { useLumenDataTable } from './useLumenDataTable/useLumenDataTable';

type CryptoAsset = {
  name: string;
  symbol: string;
  price: string;
  change: string;
  category: string;
};

const largeData: CryptoAsset[] = [
  {
    name: 'Bitcoin',
    symbol: 'BTC',
    price: '$43,250.00',
    change: '+2.5%',
    category: 'Layer One',
  },
  {
    name: 'Ethereum',
    symbol: 'ETH',
    price: '$2,650.00',
    change: '+1.8%',
    category: 'Layer One',
  },
  {
    name: 'Solana',
    symbol: 'SOL',
    price: '$98.50',
    change: '-0.5%',
    category: 'Layer One',
  },
  {
    name: 'Cardano',
    symbol: 'ADA',
    price: '$0.52',
    change: '+3.2%',
    category: 'Layer Two',
  },
  {
    name: 'Dogecoin',
    symbol: 'DOGE',
    price: '$0.08',
    change: '-1.2%',
    category: 'Layer Two',
  },
  {
    name: 'Ripple',
    symbol: 'XRP',
    price: '$0.32',
    change: '+0.8%',
    category: 'Layer Two',
  },
  {
    name: 'Litecoin',
    symbol: 'LTC',
    price: '$120.00',
    change: '+0.3%',
    category: 'Layer Two',
  },
  {
    name: 'Bitcoin Cash',
    symbol: 'BCH',
    price: '$350.00',
    change: '+1.1%',
    category: 'Layer Three',
  },
  {
    name: 'EOS',
    symbol: 'EOS',
    price: '$2.10',
    change: '-0.7%',
    category: 'Layer Three',
  },
  {
    name: 'Tron',
    symbol: 'TRX',
    price: '$0.06',
    change: '+0.5%',
    category: 'Layer Three',
  },
  {
    name: 'Bitcoin SV',
    symbol: 'BSV',
    price: '$100.00',
    change: '+0.2%',
    category: 'Layer Three',
  },
  {
    name: 'Stellar',
    symbol: 'XLM',
    price: '$0.12',
    change: '-0.3%',
    category: 'Infrastructure',
  },
  {
    name: 'Polkadot',
    symbol: 'DOT',
    price: '$10.00',
    change: '+0.1%',
    category: 'Infrastructure',
  },
  {
    name: 'Chainlink',
    symbol: 'LINK',
    price: '$15.00',
    change: '+0.2%',
    category: 'DeFi',
  },
  {
    name: 'Uniswap',
    symbol: 'UNI',
    price: '$12.00',
    change: '+0.3%',
    category: 'DeFi',
  },
  {
    name: 'Aave',
    symbol: 'AAVE',
    price: '$100.00',
    change: '+0.4%',
    category: 'DeFi',
  },
  {
    name: 'Sushi',
    symbol: 'SUSHI',
    price: '$100.00',
    change: '+0.5%',
    category: 'DeFi',
  },
  {
    name: 'Yearn',
    symbol: 'YFI',
    price: '$100.00',
    change: '+0.6%',
    category: 'DeFi',
  },
  {
    name: 'Maker',
    symbol: 'MKR',
    price: '$100.00',
    change: '+0.7%',
    category: 'DeFi',
  },
  {
    name: 'Compound',
    symbol: 'COMP',
    price: '$100.00',
    change: '+0.8%',
    category: 'DeFi',
  },
];

const data: CryptoAsset[] = [
  {
    name: 'Bitcoin',
    symbol: 'BTC',
    price: '$43,250.00',
    change: '+2.5%',
    category: 'Layer One',
  },
  {
    name: 'Ethereum',
    symbol: 'ETH',
    price: '$2,650.00',
    change: '+1.8%',
    category: 'Layer One',
  },
  {
    name: 'Solana',
    symbol: 'SOL',
    price: '$98.50',
    change: '-0.5%',
    category: 'Layer One',
  },
];

const meta = {
  component: DataTableRoot,
  id: 'react-datatable',
  title: 'Core/DataTable',
  argTypes: {
    appearance: {
      control: 'radio',
      options: ['no-background', 'plain'],
      description: 'Visual appearance of the table',
      table: {
        defaultValue: { summary: 'no-background' },
      },
    },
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
  decorators: [
    (Story) => (
      <div className='mx-auto w-3xl max-w-full text-base'>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DataTableRoot>;

export default meta;
type Story = StoryObj<typeof DataTableRoot>;

export const Base: Story = {
  args: {
    appearance: 'no-background',
  },
  render: (args) => {
    const table = useLumenDataTable({
      data,
      columns: [
        {
          accessorKey: 'name',
          header: 'Asset',
          enableSorting: false,
          cell: ({ row }) => (
            <TableCellItem>
              <Spot icon={Android} />
              <TableCellContent>
                <TableCellContentTitle>
                  {row.original.name}
                </TableCellContentTitle>
                <TableCellContentRow>
                  <TableCellContentDescription>
                    {row.original.symbol}
                  </TableCellContentDescription>
                  <Tag appearance='success' size='sm' label='New' />
                </TableCellContentRow>
              </TableCellContent>
            </TableCellItem>
          ),
          meta: { className: 'w-224' },
        },
        {
          accessorKey: 'symbol',
          header: 'Symbol',
          enableSorting: false,
        },
        {
          accessorKey: 'price',
          header: 'Price',
          enableSorting: false,
          meta: { align: 'end' },
        },
        {
          accessorKey: 'change',
          header: 'Performance',
          enableSorting: false,
          cell: ({ row }) => (
            <TableCellItem align='end'>
              <TableCellContent>
                <TableCellContentTitle>
                  {row.original.price}
                </TableCellContentTitle>
                <TableCellContentDescription>
                  {row.original.change}
                </TableCellContentDescription>
              </TableCellContent>
            </TableCellItem>
          ),
          meta: { align: 'end', className: 'w-144' },
        },
      ],
    });

    return (
      <DataTableRoot {...args} table={table}>
        <DataTable className='max-h-400' />
      </DataTableRoot>
    );
  },
};

export const AppearanceShowcase: Story = {
  render: () => {
    const noBackgroundTable = useLumenDataTable({
      data,
      columns: [
        { accessorKey: 'name', header: 'Asset', enableSorting: false },
        {
          accessorKey: 'price',
          header: 'Price',
          enableSorting: false,
          meta: { align: 'end' },
        },
      ],
    });

    const plainTable = useLumenDataTable({
      data,
      columns: [
        { accessorKey: 'name', header: 'Asset', enableSorting: false },
        {
          accessorKey: 'price',
          header: 'Price',
          enableSorting: false,
          meta: { align: 'end' },
        },
      ],
    });

    return (
      <div className='flex gap-24 text-base'>
        <div className='w-400'>
          <DataTableRoot table={noBackgroundTable} appearance='no-background'>
            <DataTable className='max-h-400' />
          </DataTableRoot>
        </div>
        <div className='w-400'>
          <DataTableRoot table={plainTable} appearance='plain'>
            <DataTable className='max-h-400' />
          </DataTableRoot>
        </div>
      </div>
    );
  },
};

export const WithClickableRow: Story = {
  render: (args) => {
    const table = useLumenDataTable({
      data,
      columns: [
        {
          accessorKey: 'name',
          header: 'Asset',
          enableSorting: false,
          cell: ({ row }) => (
            <TableCellItem>
              <Spot icon={Android} />
              <TableCellContent>
                <TableCellContentTitle>
                  {row.original.name}
                </TableCellContentTitle>
                <TableCellContentDescription>
                  {row.original.symbol}
                </TableCellContentDescription>
              </TableCellContent>
            </TableCellItem>
          ),
          meta: { className: 'w-224' },
        },
        {
          accessorKey: 'symbol',
          header: 'Symbol',
          enableSorting: false,
        },
        {
          accessorKey: 'price',
          header: 'Price',
          enableSorting: false,
          meta: { align: 'end', className: 'w-144' },
        },
        {
          accessorKey: 'change',
          header: 'Performance',
          enableSorting: false,
          cell: ({ row }) => (
            <TableCellItem align='end'>
              <TableCellContent>
                <TableCellContentTitle>
                  {row.original.price}
                </TableCellContentTitle>
                <TableCellContentDescription>
                  {row.original.change}
                </TableCellContentDescription>
              </TableCellContent>
            </TableCellItem>
          ),
          meta: { align: 'end', className: 'w-144' },
        },
      ],
    });

    return (
      <DataTableRoot
        {...args}
        table={table}
        onRowClick={(row) => console.log(row)}
      >
        <DataTable className='max-h-400' />
      </DataTableRoot>
    );
  },
};

export const WithRowProps: Story = {
  render: (args) => {
    const table = useLumenDataTable({
      data,
      columns: [
        {
          accessorKey: 'name',
          header: 'Asset',
          enableSorting: false,
        },
        {
          accessorKey: 'symbol',
          header: 'Symbol',
          enableSorting: false,
        },
        {
          accessorKey: 'price',
          header: 'Price',
          enableSorting: false,
          meta: { align: 'end' },
        },
      ],
    });

    return (
      <DataTableRoot
        {...args}
        table={table}
        getRowProps={(row) => ({
          'data-testid': `asset-row-${row.original.symbol}`,
          'aria-label': `${row.original.name} asset`,
        })}
      >
        <DataTable className='max-h-400' />
      </DataTableRoot>
    );
  },
};

export const WithActiveRow: Story = {
  render: (args) => {
    const [activeSymbol, setActiveSymbol] = useState(data[1].symbol);
    const table = useLumenDataTable({
      data,
      columns: [
        {
          accessorKey: 'name',
          header: 'Asset',
          enableSorting: false,
        },
        {
          accessorKey: 'symbol',
          header: 'Symbol',
          enableSorting: false,
        },
        {
          accessorKey: 'price',
          header: 'Price',
          enableSorting: false,
          meta: { align: 'end' },
        },
      ],
    });

    return (
      <DataTableRoot
        {...args}
        table={table}
        onRowClick={(row) => setActiveSymbol(row.original.symbol)}
        getRowProps={(row) => ({
          active: row.original.symbol === activeSymbol,
        })}
      >
        <DataTable className='max-h-400' />
      </DataTableRoot>
    );
  },
};

export const ColumnsLayout: Story = {
  parameters: {
    chromatic: { viewports: [800, 1280] },
    viewport: { defaultViewport: 'tablet' },
  },
  render: (args) => {
    const table = useLumenDataTable({
      data,
      columns: [
        {
          accessorKey: 'name',
          header: 'w-256 column',
          enableSorting: false,
          cell: ({ row }) => (
            <TableCellItem>
              <Spot icon={Android} />
              <TableCellContent>
                <TableCellContentTitle>
                  {row.original.name}
                </TableCellContentTitle>
                <TableCellContentDescription>
                  Very long description that should be truncated in the table
                  cell
                </TableCellContentDescription>
              </TableCellContent>
            </TableCellItem>
          ),
          meta: { className: 'w-256' },
        },
        {
          accessorKey: 'price',
          header: 'w-80 column',
          enableSorting: false,
          meta: { align: 'end', className: 'w-80' },
        },
        {
          accessorKey: 'change',
          header: 'Hide column below lg',
          enableSorting: false,
          meta: { align: 'end', hideBelow: 'lg' },
        },
        {
          id: 'marketCap',
          header: 'Hide column below md',
          enableSorting: false,
          cell: () => '$1.2B',
          meta: { align: 'end', hideBelow: 'md' },
        },
      ],
    });

    return (
      <DataTableRoot
        {...args}
        table={table}
        appearance={args.appearance ?? 'plain'}
      >
        <DataTable className='max-h-400' />
      </DataTableRoot>
    );
  },
};

export const WithGroupHeader: Story = {
  render: (args) => {
    const table = useLumenDataTable({
      data: largeData,
      columns: [
        {
          accessorKey: 'name',
          header: 'Asset',
          enableSorting: false,
          cell: ({ row }) => (
            <TableCellItem>
              <Spot icon={Android} />
              <TableCellContent>
                <TableCellContentTitle>
                  {row.original.name}
                </TableCellContentTitle>
                <TableCellContentDescription>
                  {row.original.symbol}
                </TableCellContentDescription>
              </TableCellContent>
            </TableCellItem>
          ),
          meta: { className: 'w-224' },
        },
        {
          accessorKey: 'price',
          header: 'Price',
          enableSorting: false,
          meta: { align: 'end', className: 'w-80' },
        },
        {
          accessorKey: 'change',
          header: 'Performance',
          enableSorting: false,
          cell: ({ row }) => (
            <TableCellItem align='end'>
              <TableCellContent>
                <TableCellContentTitle>
                  {row.original.price}
                </TableCellContentTitle>
                <TableCellContentDescription>
                  {row.original.change}
                </TableCellContentDescription>
              </TableCellContent>
            </TableCellItem>
          ),
          meta: { align: 'end', className: 'w-144' },
        },
      ],
    });

    return (
      <DataTableRoot
        {...args}
        table={table}
        hideHeader
        groupBy={(row) => row.original.category}
        renderGroupHeader={({ row, count }) => (
          <>
            {row.original.category} ({count})
          </>
        )}
      >
        <DataTable className='max-h-480' tabIndex={0} />
      </DataTableRoot>
    );
  },
};

export const WithHorizontalScroll: Story = {
  parameters: { layout: 'padded' },
  render: () => {
    const table = useLumenDataTable({
      data: largeData,
      columns: [
        {
          accessorKey: 'name',
          header: 'Asset',
          cell: ({ row }) => (
            <TableCellItem>
              <Spot icon={Android} />
              <TableCellContent>
                <TableCellContentTitle>
                  {row.original.name}
                </TableCellContentTitle>
                <TableCellContentDescription>
                  {row.original.symbol}
                </TableCellContentDescription>
              </TableCellContent>
            </TableCellItem>
          ),
          meta: { className: 'w-224' },
        },
        {
          accessorKey: 'category',
          header: 'Category',
          meta: { className: undefined },
        },
        {
          accessorKey: 'price',
          header: 'Price',
          meta: { align: 'end', className: undefined },
        },
        {
          accessorKey: 'change',
          header: '24h change',
          meta: { align: 'end', className: undefined },
        },
      ],
    });

    return (
      <DataTableRoot
        table={table}
        horizontalLayout={{ type: 'scroll', minWidth: 1024 }}
        groupBy={(row) => row.original.category}
      >
        <DataTable className='max-h-320' aria-label='Assets' />
      </DataTableRoot>
    );
  },
};

export const WithHorizontalScrollFromColumnWidths: Story = {
  parameters: { layout: 'padded' },
  render: () => {
    const table = useLumenDataTable({
      data: largeData,
      columns: [
        {
          accessorKey: 'name',
          header: 'Asset',
          cell: ({ row }) => (
            <TableCellItem>
              <Spot icon={Android} />
              <TableCellContent>
                <TableCellContentTitle>
                  {row.original.name}
                </TableCellContentTitle>
                <TableCellContentDescription>
                  {row.original.symbol}
                </TableCellContentDescription>
              </TableCellContent>
            </TableCellItem>
          ),
          meta: { className: 'w-288' },
        },
        {
          accessorKey: 'category',
          header: 'Category',
          meta: { className: 'w-224' },
        },
        {
          accessorKey: 'price',
          header: 'Price',
          meta: { align: 'end', className: 'w-192' },
        },
        {
          accessorKey: 'change',
          header: '24h change',
          meta: { align: 'end', className: 'w-192' },
        },
      ],
    });

    return (
      <DataTableRoot
        table={table}
        horizontalLayout={{ type: 'scroll' }}
        groupBy={(row) => row.original.category}
      >
        <DataTable className='max-h-320' aria-label='Assets' />
      </DataTableRoot>
    );
  },
};

export const WithResponsiveHorizontalScroll: Story = {
  parameters: { layout: 'padded', chromatic: { viewports: [800, 1280] } },
  render: () => {
    const table = useLumenDataTable({
      data: largeData,
      columns: [
        {
          accessorKey: 'name',
          header: 'Asset',
          cell: ({ row }) => (
            <TableCellItem>
              <Spot icon={Android} />
              <TableCellContent>
                <TableCellContentTitle>
                  {row.original.name}
                </TableCellContentTitle>
                <TableCellContentDescription>
                  {row.original.symbol}
                </TableCellContentDescription>
              </TableCellContent>
            </TableCellItem>
          ),
          meta: { className: 'w-224' },
        },
        {
          accessorKey: 'category',
          header: 'Category',
          meta: { className: undefined },
        },
        {
          accessorKey: 'price',
          header: 'Price',
          meta: { align: 'end', className: undefined },
        },
        {
          accessorKey: 'change',
          header: '24h change',
          meta: { align: 'end', className: undefined },
        },
      ],
    });

    return (
      <DataTableRoot
        table={table}
        horizontalLayout={{
          base: { type: 'scroll', minWidth: 1024 },
          lg: { type: 'shrink' },
        }}
        groupBy={(row) => row.original.category}
      >
        <DataTable className='max-h-320' aria-label='Assets' />
      </DataTableRoot>
    );
  },
};

export const WithCustomHeader: Story = {
  render: (args) => {
    const table = useLumenDataTable({
      data,
      columns: [
        {
          accessorKey: 'name',
          header: 'Asset',
          enableSorting: false,
          cell: ({ row }) => (
            <TableCellItem>
              <Spot icon={Android} />
              <TableCellContent>
                <TableCellContentTitle>
                  {row.original.name}
                </TableCellContentTitle>
                <TableCellContentDescription>
                  {row.original.symbol}
                </TableCellContentDescription>
              </TableCellContent>
            </TableCellItem>
          ),
          meta: { className: 'w-224' },
        },
        {
          accessorKey: 'price',
          header: 'Market cap long text that should be truncated',
          enableSorting: false,
          meta: {
            align: 'end',
            headerTrailingContent: (
              <Tooltip>
                <TooltipTrigger
                  aria-label='Open tooltip'
                  render={<TableInfoIcon />}
                />
                <TooltipContent>Total market capitalization</TooltipContent>
              </Tooltip>
            ),
          },
        },
        {
          accessorKey: 'change',
          header: 'Price',
          enableSorting: false,
          meta: {
            align: 'end',
            headerTrailingContent: (
              <Tooltip>
                <TooltipTrigger
                  aria-label='Open tooltip'
                  render={<TableInfoIcon />}
                />
                <TooltipContent>
                  Price evolution of the last 7 days
                </TooltipContent>
              </Tooltip>
            ),
          },
        },
      ],
    });

    return (
      <DataTableRoot {...args} table={table}>
        <DataTable className='max-h-400' />
      </DataTableRoot>
    );
  },
};

export const WithoutStickyHeader: Story = {
  args: {
    appearance: 'no-background',
    stickyHeader: false,
  },
  render: (args) => {
    const table = useLumenDataTable({
      data: largeData,
      columns: [
        {
          accessorKey: 'name',
          header: 'Asset',
          enableSorting: false,
          cell: ({ row }) => (
            <TableCellItem>
              <Spot icon={Android} />
              <TableCellContent>
                <TableCellContentTitle>
                  {row.original.name}
                </TableCellContentTitle>
                <TableCellContentDescription>
                  {row.original.symbol}
                </TableCellContentDescription>
              </TableCellContent>
            </TableCellItem>
          ),
          meta: { className: 'w-224' },
        },
        {
          accessorKey: 'symbol',
          header: 'Symbol',
          enableSorting: false,
        },
        {
          accessorKey: 'price',
          header: 'Price',
          enableSorting: false,
          meta: { align: 'end' },
        },
        {
          accessorKey: 'change',
          header: 'Performance',
          enableSorting: false,
          cell: ({ row }) => (
            <TableCellItem align='end'>
              <TableCellContent>
                <TableCellContentTitle>
                  {row.original.price}
                </TableCellContentTitle>
                <TableCellContentDescription>
                  {row.original.change}
                </TableCellContentDescription>
              </TableCellContent>
            </TableCellItem>
          ),
          meta: { align: 'end', className: 'w-144' },
        },
      ],
    });

    return (
      <DataTableRoot {...args} table={table}>
        <DataTable className='max-h-400' tabIndex={0} />
      </DataTableRoot>
    );
  },
};

export const WithSorting: Story = {
  render: (args) => {
    const [sorting, setSorting] = useState<SortingState>([
      { id: 'name', desc: true },
    ]);

    const table = useLumenDataTable({
      data: largeData,
      columns: [
        {
          accessorKey: 'name',
          header: 'Asset',
          cell: ({ row }) => (
            <TableCellItem>
              <Spot icon={Android} />
              <TableCellContent>
                <TableCellContentTitle>
                  {row.original.name}
                </TableCellContentTitle>
                <TableCellContentDescription>
                  {row.original.symbol}
                </TableCellContentDescription>
              </TableCellContent>
            </TableCellItem>
          ),
          meta: { className: 'w-224' },
        },
        {
          accessorKey: 'symbol',
          header: 'Symbol',
          enableSorting: false,
        },
        {
          accessorKey: 'price',
          header: 'Price',
          meta: { align: 'end' },
        },
        {
          sortingFn: (rowA, rowB) => {
            return rowA.original.price.localeCompare(rowB.original.price);
          },
          accessorKey: 'change',
          header: 'Performance',
          cell: ({ row }) => (
            <TableCellItem align='end'>
              <TableCellContent>
                <TableCellContentTitle>
                  {row.original.price}
                </TableCellContentTitle>
                <TableCellContentDescription>
                  {row.original.change}
                </TableCellContentDescription>
              </TableCellContent>
            </TableCellItem>
          ),
          meta: { align: 'end', className: 'w-144' },
        },
      ],
      onSortingChange: setSorting,
      state: { sorting },
    });

    return (
      <DataTableRoot {...args} table={table}>
        <DataTable className='max-h-400' />
      </DataTableRoot>
    );
  },
};

export const WithGlobalFilter: Story = {
  render: (args) => {
    const [globalFilter, setGlobalFilter] = useState();

    const table = useLumenDataTable({
      data: largeData,
      columns: [
        {
          accessorKey: 'name',
          header: 'Asset',
          enableSorting: false,
          cell: ({ row }) => (
            <TableCellItem>
              <Spot icon={Android} />
              <TableCellContent>
                <TableCellContentTitle>
                  {row.original.name}
                </TableCellContentTitle>
                <TableCellContentDescription>
                  {row.original.symbol}
                </TableCellContentDescription>
              </TableCellContent>
            </TableCellItem>
          ),
          meta: { className: 'w-224' },
        },
        {
          accessorKey: 'symbol',
          header: 'Symbol',
          enableSorting: false,
        },
        {
          accessorKey: 'price',
          header: 'Price',
          enableSorting: false,
          meta: { align: 'end' },
        },
        {
          accessorKey: 'change',
          header: 'Performance',
          enableSorting: false,
          cell: ({ row }) => (
            <TableCellItem align='end'>
              <TableCellContent>
                <TableCellContentTitle>
                  {row.original.price}
                </TableCellContentTitle>
                <TableCellContentDescription>
                  {row.original.change}
                </TableCellContentDescription>
              </TableCellContent>
            </TableCellItem>
          ),
          meta: { align: 'end', className: 'w-144' },
        },
      ],
      onGlobalFilterChange: setGlobalFilter,
      state: { globalFilter },
    });

    return (
      <DataTableRoot {...args} table={table}>
        <TableActionBar>
          <TableActionBarLeading>
            <DataTableGlobalSearchInput placeholder='Search assets...' />
          </TableActionBarLeading>
          <TableActionBarTrailing>
            <Button appearance='base' size='md'>
              Export
            </Button>
          </TableActionBarTrailing>
        </TableActionBar>
        <DataTable className='max-h-400' tabIndex={0} />
      </DataTableRoot>
    );
  },
};

type CryptoPage = {
  data: CryptoAsset[];
  nextCursor: string | null;
};

const PAGE_SIZE = 4;

const fetchCryptos = (cursor: string | null): Promise<CryptoPage> =>
  new Promise((resolve) => {
    setTimeout(() => {
      const start = cursor ? Number(cursor) : 0;
      const end = Math.min(start + PAGE_SIZE, largeData.length);

      resolve({
        data: largeData.slice(start, end),
        nextCursor: end < largeData.length ? String(end) : null,
      });
    }, 1000);
  });

type CryptoPageResult = {
  data: CryptoAsset[];
  total: number;
};

const fetchCryptoPage = ({
  pageIndex,
  pageSize,
}: PaginationState): Promise<CryptoPageResult> =>
  new Promise((resolve) => {
    setTimeout(() => {
      const start = pageIndex * pageSize;

      resolve({
        data: largeData.slice(start, start + pageSize),
        total: largeData.length,
      });
    }, 1000);
  });

const DATA_TABLE_PAGE_SIZE = 5;

export const WithInfiniteScrollPagination: Story = {
  render: (args) => {
    const query = useInfiniteQuery({
      queryKey: ['crypto-assets'],
      queryFn: ({ pageParam }) => fetchCryptos(pageParam),
      initialPageParam: null as string | null,
      getNextPageParam: (lastPage) => lastPage.nextCursor,
    });

    const flatData = useMemo(
      () => query.data?.pages.flatMap((page) => page.data) ?? [],
      [query.data],
    );

    const table = useLumenDataTable({
      data: flatData,
      columns: [
        {
          accessorKey: 'name',
          header: 'Asset',
          cell: ({ row }) => (
            <TableCellItem>
              <Spot icon={Android} />
              <TableCellContent>
                <TableCellContentTitle>
                  {row.original.name}
                </TableCellContentTitle>
                <TableCellContentDescription>
                  {row.original.symbol}
                </TableCellContentDescription>
              </TableCellContent>
            </TableCellItem>
          ),
          meta: { className: 'w-224' },
        },
        {
          accessorKey: 'symbol',
          header: 'Symbol',
        },
        {
          accessorKey: 'price',
          header: 'Price',
          meta: { align: 'end' },
        },
        {
          accessorKey: 'change',
          header: 'Performance',
          cell: ({ row }) => (
            <TableCellItem align='end'>
              <TableCellContent>
                <TableCellContentTitle>
                  {row.original.price}
                </TableCellContentTitle>
                <TableCellContentDescription>
                  {row.original.change}
                </TableCellContentDescription>
              </TableCellContent>
            </TableCellItem>
          ),
          meta: { align: 'end', className: 'w-144' },
        },
      ],
    });

    if (query.isLoading) {
      return <Skeleton component='table' />;
    }

    return (
      <DataTableRoot
        {...args}
        table={table}
        loading={query.isFetchingNextPage}
        onScrollBottom={() => {
          if (query.hasNextPage) {
            query.fetchNextPage();
          }
        }}
      >
        <DataTable className='max-h-320' />
      </DataTableRoot>
    );
  },
};

export const WithPagination: Story = {
  render: (args) => {
    const table = useLumenDataTable({
      data: largeData,
      columns: [
        {
          accessorKey: 'name',
          header: 'Asset',
          enableSorting: false,
          cell: ({ row }) => (
            <TableCellItem>
              <Spot icon={Android} />
              <TableCellContent>
                <TableCellContentTitle>
                  {row.original.name}
                </TableCellContentTitle>
                <TableCellContentDescription>
                  {row.original.symbol}
                </TableCellContentDescription>
              </TableCellContent>
            </TableCellItem>
          ),
          meta: { className: 'w-224' },
        },
        {
          accessorKey: 'symbol',
          header: 'Symbol',
          enableSorting: false,
        },
        {
          accessorKey: 'price',
          header: 'Price',
          enableSorting: false,
          meta: { align: 'end' },
        },
        {
          accessorKey: 'change',
          header: 'Performance',
          enableSorting: false,
          cell: ({ row }) => (
            <TableCellItem align='end'>
              <TableCellContent>
                <TableCellContentTitle>
                  {row.original.price}
                </TableCellContentTitle>
                <TableCellContentDescription>
                  {row.original.change}
                </TableCellContentDescription>
              </TableCellContent>
            </TableCellItem>
          ),
          meta: { align: 'end', className: 'w-144' },
        },
      ],
      getPaginationRowModel: getPaginationRowModel(),
      initialState: {
        pagination: {
          pageSize: DATA_TABLE_PAGE_SIZE,
        },
      },
    });

    return (
      <DataTableRoot {...args} table={table} className='gap-16'>
        <DataTable />
        <DataTablePagination className='self-center' />
      </DataTableRoot>
    );
  },
};

export const WithServerSidePagination: Story = {
  render: (args) => {
    const [pagination, setPagination] = useState<PaginationState>({
      pageIndex: 0,
      pageSize: 5,
    });

    const query = useQuery({
      queryKey: ['crypto-assets-page', pagination],
      queryFn: () => fetchCryptoPage(pagination),
      placeholderData: keepPreviousData,
    });

    const table = useLumenDataTable({
      data: query.data?.data ?? [],
      columns: [
        {
          accessorKey: 'name',
          header: 'Asset',
          enableSorting: false,
          cell: ({ row }) => (
            <TableCellItem>
              <Spot icon={Android} />
              <TableCellContent>
                <TableCellContentTitle>
                  {row.original.name}
                </TableCellContentTitle>
                <TableCellContentDescription>
                  {row.original.symbol}
                </TableCellContentDescription>
              </TableCellContent>
            </TableCellItem>
          ),
          meta: { className: 'w-224' },
        },
        {
          accessorKey: 'symbol',
          header: 'Symbol',
          enableSorting: false,
        },
        {
          accessorKey: 'price',
          header: 'Price',
          enableSorting: false,
          meta: { align: 'end' },
        },
        {
          accessorKey: 'change',
          header: 'Performance',
          enableSorting: false,
          cell: ({ row }) => (
            <TableCellItem align='end'>
              <TableCellContent>
                <TableCellContentTitle>
                  {row.original.price}
                </TableCellContentTitle>
                <TableCellContentDescription>
                  {row.original.change}
                </TableCellContentDescription>
              </TableCellContent>
            </TableCellItem>
          ),
          meta: { align: 'end', className: 'w-144' },
        },
      ],
      manualPagination: true,
      rowCount: query.data?.total,
      state: { pagination },
      onPaginationChange: setPagination,
    });

    if (query.isLoading) {
      return <Skeleton component='table' />;
    }

    return (
      <DataTableRoot {...args} table={table}>
        <TableActionBar>
          <TableActionBarTrailing>
            <DataTablePagination density='compact' />
          </TableActionBarTrailing>
        </TableActionBar>
        <DataTable />
      </DataTableRoot>
    );
  },
};

export const WithServerSideShowMorePagination: Story = {
  render: (args) => {
    const query = useInfiniteQuery({
      queryKey: ['crypto-assets-show-more'],
      queryFn: ({ pageParam }) => fetchCryptos(pageParam),
      initialPageParam: null as string | null,
      getNextPageParam: (lastPage) => lastPage.nextCursor,
    });

    const flatData = useMemo(
      () => query.data?.pages.flatMap((page) => page.data) ?? [],
      [query.data],
    );

    const table = useLumenDataTable({
      data: flatData,
      columns: [
        {
          accessorKey: 'name',
          header: 'Asset',
          enableSorting: false,
          cell: ({ row }) => (
            <TableCellItem>
              <Spot icon={Android} />
              <TableCellContent>
                <TableCellContentTitle>
                  {row.original.name}
                </TableCellContentTitle>
                <TableCellContentDescription>
                  {row.original.symbol}
                </TableCellContentDescription>
              </TableCellContent>
            </TableCellItem>
          ),
          meta: { className: 'w-224' },
        },
        {
          accessorKey: 'symbol',
          header: 'Symbol',
          enableSorting: false,
        },
        {
          accessorKey: 'price',
          header: 'Price',
          enableSorting: false,
          meta: { align: 'end' },
        },
        {
          accessorKey: 'change',
          header: 'Performance',
          enableSorting: false,
          cell: ({ row }) => (
            <TableCellItem align='end'>
              <TableCellContent>
                <TableCellContentTitle>
                  {row.original.price}
                </TableCellContentTitle>
                <TableCellContentDescription>
                  {row.original.change}
                </TableCellContentDescription>
              </TableCellContent>
            </TableCellItem>
          ),
          meta: { align: 'end', className: 'w-144' },
        },
      ],
    });

    if (query.isLoading) {
      return <Skeleton component='table' />;
    }

    return (
      <DataTableRoot {...args} table={table} loading={query.isFetchingNextPage}>
        <DataTable>
          <DataTableShowMore
            onShowMore={() => query.fetchNextPage()}
            hasMore={query.hasNextPage}
          />
        </DataTable>
      </DataTableRoot>
    );
  },
};

export const WithShowMorePagination: Story = {
  render: (args) => {
    const table = useLumenDataTable({
      data: largeData,
      columns: [
        {
          accessorKey: 'name',
          header: 'Asset',
          cell: ({ row }) => (
            <TableCellItem>
              <Spot icon={Android} />
              <TableCellContent>
                <TableCellContentTitle>
                  {row.original.name}
                </TableCellContentTitle>
                <TableCellContentDescription>
                  {row.original.symbol}
                </TableCellContentDescription>
              </TableCellContent>
            </TableCellItem>
          ),
          meta: { className: 'w-224' },
        },
        {
          accessorKey: 'symbol',
          header: 'Symbol',
        },
        {
          accessorKey: 'price',
          header: 'Price',
          meta: { align: 'end' },
        },
        {
          accessorKey: 'change',
          header: 'Performance',
          cell: ({ row }) => (
            <TableCellItem align='end'>
              <TableCellContent>
                <TableCellContentTitle>
                  {row.original.price}
                </TableCellContentTitle>
                <TableCellContentDescription>
                  {row.original.change}
                </TableCellContentDescription>
              </TableCellContent>
            </TableCellItem>
          ),
          meta: { align: 'end', className: 'w-144' },
        },
      ],
      getPaginationRowModel: getPaginationRowModel(),
      initialState: {
        pagination: {
          pageSize: 5,
        },
      },
    });

    return (
      <DataTableRoot {...args} table={table}>
        <DataTable>
          <DataTableShowMore />
        </DataTable>
      </DataTableRoot>
    );
  },
};

export const WithServerSideState: Story = {
  render: (args) => {
    const fetchApiBackend = async (...args: any) => {
      return args;
    };

    const table = useLumenDataTable({
      data: largeData,
      columns: [
        {
          accessorKey: 'name',
          header: 'Asset',
          cell: ({ row }) => (
            <TableCellItem>
              <Spot icon={Android} />
              <TableCellContent>
                <TableCellContentTitle>
                  {row.original.name}
                </TableCellContentTitle>
                <TableCellContentDescription>
                  {row.original.symbol}
                </TableCellContentDescription>
              </TableCellContent>
            </TableCellItem>
          ),
          meta: { className: 'w-224' },
        },
        {
          accessorKey: 'symbol',
          header: 'Symbol',
        },
        {
          accessorKey: 'price',
          header: 'Price',
          meta: { align: 'end' },
        },
        {
          accessorKey: 'change',
          header: 'Performance',
          cell: ({ row }) => (
            <TableCellItem align='end'>
              <TableCellContent>
                <TableCellContentTitle>
                  {row.original.price}
                </TableCellContentTitle>
                <TableCellContentDescription>
                  {row.original.change}
                </TableCellContentDescription>
              </TableCellContent>
            </TableCellItem>
          ),
          meta: { align: 'end', className: 'w-144' },
        },
      ],
      onSortingChange: (sortingState) =>
        fetchApiBackend({ sort: sortingState }),

      onGlobalFilterChange: (globalFilterState) =>
        fetchApiBackend({ globalFilter: globalFilterState }),

      onPaginationChange: (paginationState) =>
        fetchApiBackend({ pagination: paginationState }),

      manualFiltering: true,
      manualPagination: true,
      manualSorting: true,
    });

    return (
      <DataTableRoot {...args} table={table}>
        <DataTable className='max-h-400' />
      </DataTableRoot>
    );
  },
};
