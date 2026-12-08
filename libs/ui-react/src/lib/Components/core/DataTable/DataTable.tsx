import { cn } from '@ledgerhq/lumen-design-core/cn';
import { createSafeContext } from '@ledgerhq/lumen-utils-shared';
import type {
  Row,
  RowData,
  Table as TanstackTable,
} from '@tanstack/react-table';
import { flexRender } from '@tanstack/react-table';
import type { ChangeEvent, ReactNode } from 'react';
import { Fragment, useCallback, useRef } from 'react';
import { useCommonTranslation } from '../../../../translations';
import { Button } from '../Button';
import { Pagination } from '../Pagination';
import type { SearchInputProps } from '../SearchInput';
import { SearchInput } from '../SearchInput';

import {
  TableRoot,
  Table,
  TableColGroup,
  TableCol,
  TableHeader,
  TableHeaderRow,
  TableHeaderCell,
  TableSortButton,
  TableBody,
  TableRow,
  TableCell,
  TableGroupHeaderRow,
  TableLoadingRow,
} from '../Table';
import type {
  DataTableBodyProps,
  DataTableHeaderProps,
  DataTablePaginationProps,
  DataTableProps,
  DataTableRootProps,
  DataTableShowMoreProps,
} from './types';

type DataTableContextValue<TData extends RowData = RowData> = {
  table: TanstackTable<TData>;
  appearance: DataTableRootProps['appearance'];
  loading: DataTableRootProps['loading'];
  loadingIndicator: DataTableRootProps['loadingIndicator'];
  onScrollBottom: DataTableRootProps['onScrollBottom'];
  scrollBottomThreshold: DataTableRootProps['scrollBottomThreshold'];
  hideHeader: DataTableRootProps['hideHeader'];
  stickyHeader: DataTableRootProps['stickyHeader'];
  horizontalLayout: DataTableRootProps['horizontalLayout'];
  onRowClick?: (row: Row<TData>) => void;
  getRowProps: DataTableRootProps<TData>['getRowProps'];
  groupBy?: (row: Row<TData>) => string;
  renderGroupHeader?: (info: { row: Row<TData>; count: number }) => ReactNode;
};

const [DataTableProvider, useDataTableContext] =
  createSafeContext<DataTableContextValue<RowData>>('DataTableContext');

/**
 * Context provider for the DataTable compound.
 * Accepts a TanStack table instance and visual options, then makes them
 * available to `DataTable` and future children like `DataTableActionBar`.
 *
 * @example
 * <DataTableRoot table={table} appearance="plain">
 *   <DataTable />
 * </DataTableRoot>
 */
export const DataTableRoot = <TData extends RowData = RowData>({
  table,
  appearance = 'no-background',
  loading = false,
  loadingIndicator = 'spinner',
  onScrollBottom,
  scrollBottomThreshold,
  onRowClick,
  getRowProps,
  groupBy,
  renderGroupHeader,
  hideHeader = false,
  stickyHeader = true,
  horizontalLayout,
  children,
  className,
  ref,
  ...props
}: DataTableRootProps<TData>) => {
  return (
    <DataTableProvider
      value={
        {
          hideHeader,
          stickyHeader,
          horizontalLayout,
          table,
          appearance,
          loading,
          loadingIndicator,
          onScrollBottom,
          scrollBottomThreshold,
          onRowClick,
          getRowProps,
          groupBy,
          renderGroupHeader,
        } as DataTableContextValue
      }
    >
      <div ref={ref} className={cn('flex flex-col', className)} {...props}>
        {children}
      </div>
    </DataTableProvider>
  );
};

/**
 * Internal component that propagates `meta.className` width tokens to `<col>` elements
 * via `TableColGroup`, so `table-fixed` layout reserves the correct column widths even
 * when the header is hidden or the first body row is a colSpan group header row.
 */
const DataTableColGroup = () => {
  const { table } = useDataTableContext({
    consumerName: 'DataTableColGroup',
    contextRequired: true,
  });

  return (
    <TableColGroup>
      {table.getVisibleLeafColumns().map((column) => {
        const meta = column.columnDef.meta;

        return (
          <TableCol
            key={column.id}
            hideBelow={meta?.hideBelow}
            className={meta?.className}
          />
        );
      })}
    </TableColGroup>
  );
};

/**
 * Internal component that auto-renders the table header groups
 * from the TanStack table instance in context.
 */
const DataTableHeader = ({
  className,
  ref,
  ...props
}: DataTableHeaderProps) => {
  const { table, stickyHeader } = useDataTableContext({
    consumerName: 'DataTableHeader',
    contextRequired: true,
  });

  return (
    <TableHeader ref={ref} className={className} {...props}>
      {table.getHeaderGroups().map((headerGroup) => (
        <TableHeaderRow key={headerGroup.id} stickyHeader={stickyHeader}>
          {headerGroup.headers.map((header) => {
            const meta = header.column.columnDef.meta;

            return (
              <TableHeaderCell
                key={header.id}
                align={meta?.align}
                hideBelow={meta?.hideBelow}
                className={meta?.className}
                trailingContent={meta?.headerTrailingContent}
              >
                {header.isPlaceholder ? null : header.column.getCanSort() ? (
                  <TableSortButton
                    sortDirection={header.column.getIsSorted() || undefined}
                    onClick={header.column.getToggleSortingHandler()}
                    align={meta?.align}
                  >
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext(),
                    )}
                  </TableSortButton>
                ) : (
                  flexRender(
                    header.column.columnDef.header,
                    header.getContext(),
                  )
                )}
              </TableHeaderCell>
            );
          })}
        </TableHeaderRow>
      ))}
    </TableHeader>
  );
};

/**
 * Renders the full table (header + body) from the TanStack table instance
 * provided by `DataTableRoot`. Internally composes the pure-UI Table building blocks.
 *
 * @example
 * <DataTableRoot table={table}>
 *   <DataTable />
 * </DataTableRoot>
 */
export const DataTable = ({
  className,
  children,
  ref,
  ...props
}: DataTableProps) => {
  const {
    appearance,
    hideHeader,
    loading,
    onScrollBottom,
    scrollBottomThreshold,
    groupBy,
    horizontalLayout,
  } = useDataTableContext({
    consumerName: 'DataTable',
    contextRequired: true,
  });

  return (
    <TableRoot
      ref={ref}
      appearance={appearance}
      loading={loading}
      onScrollBottom={onScrollBottom}
      scrollBottomThreshold={scrollBottomThreshold}
      horizontalLayout={horizontalLayout}
      className={className}
      {...props}
    >
      <Table>
        <DataTableColGroup />
        {!hideHeader && <DataTableHeader />}
        {groupBy ? <DataTableGroupedBody /> : <DataTableBody />}
      </Table>
      <DataTableLoadingIndicator />
      {children}
    </TableRoot>
  );
};

/**
 * Internal component that renders the infinite-scroll loading indicator
 * selected by `loadingIndicator`, while `loading` is true.
 */
const DataTableLoadingIndicator = () => {
  const { loading, loadingIndicator, onScrollBottom } = useDataTableContext({
    consumerName: 'DataTableLoadingIndicator',
    contextRequired: true,
  });

  if (!onScrollBottom || !loading || loadingIndicator === 'none') {
    return null;
  }

  if (loadingIndicator === 'spinner') {
    return <TableLoadingRow />;
  }

  return loadingIndicator;
};

/**
 * Internal component that auto-renders the table body rows
 * from the TanStack table instance in context.
 */
const DataTableBody = ({ className, ref, ...props }: DataTableBodyProps) => {
  const { table } = useDataTableContext({
    consumerName: 'DataTableBody',
    contextRequired: true,
  });

  return (
    <TableBody ref={ref} className={className} {...props}>
      {table.getRowModel().rows.map((row) => (
        <DataTableRow key={row.id} row={row} />
      ))}
    </TableBody>
  );
};

type RowGroup<TData> = {
  key: string;
  rows: Row<TData>[];
  count: number;
};

/**
 * Groups an array of rows by a key extracted via `getGroupKey`.
 * Data must be pre-sorted by the grouping field; consecutive rows
 * with the same key are placed into the same group.
 */
const groupRows = <TData,>(
  rows: Row<TData>[],
  getGroupKey: (row: Row<TData>) => string,
): RowGroup<TData>[] => {
  const groups: RowGroup<TData>[] = [];
  let current: RowGroup<TData> | null = null;

  for (const row of rows) {
    const key = getGroupKey(row);
    if (!current || current.key !== key) {
      current = { key, rows: [], count: 0 };
      groups.push(current);
    }
    current.rows.push(row);
    current.count++;
  }

  return groups;
};

/**
 * Internal component that renders table body rows with group separator headers.
 * Data must be pre-sorted by the grouping field.
 */
const DataTableGroupedBody = ({
  className,
  ref,
  ...props
}: DataTableBodyProps) => {
  const { table, groupBy, renderGroupHeader } = useDataTableContext({
    consumerName: 'DataTableGroupedBody',
    contextRequired: true,
  });

  const groups = groupRows(
    table.getRowModel().rows,
    groupBy as (row: Row<RowData>) => string,
  );

  return (
    <TableBody ref={ref} className={className} {...props}>
      {groups.map((group) => (
        <Fragment key={group.key}>
          <TableGroupHeaderRow colSpan={group.rows[0].getVisibleCells().length}>
            {renderGroupHeader
              ? renderGroupHeader({ row: group.rows[0], count: group.count })
              : group.key}
          </TableGroupHeaderRow>
          {group.rows.map((row) => (
            <DataTableRow key={row.id} row={row} />
          ))}
        </Fragment>
      ))}
    </TableBody>
  );
};

/**
 * Leaf component that renders a single data row (click handling + cells).
 */
const DataTableRow = ({ row }: { row: Row<RowData> }) => {
  const { onRowClick, getRowProps } = useDataTableContext({
    consumerName: 'DataTableRow',
    contextRequired: true,
  });
  const isClickable = Boolean(onRowClick);

  return (
    <TableRow
      {...getRowProps?.(row)}
      clickable={isClickable}
      onClick={isClickable ? () => onRowClick?.(row) : undefined}
      role={isClickable ? 'button' : undefined}
    >
      {row.getVisibleCells().map((cell) => {
        const meta = cell.column.columnDef.meta;
        return (
          <TableCell
            key={cell.id}
            align={meta?.align}
            hideBelow={meta?.hideBelow}
            className={meta?.className}
          >
            {flexRender(cell.column.columnDef.cell, cell.getContext())}
          </TableCell>
        );
      })}
    </TableRow>
  );
};

/**
 * A search input that connects to the TanStack table's `globalFilter` state
 * via the `DataTableRoot` context. No external state management is required.
 */
export const DataTableGlobalSearchInput = ({
  onChange,
  ...props
}: SearchInputProps) => {
  const { table } = useDataTableContext({
    consumerName: 'DataTableGlobalSearchInput',
    contextRequired: true,
  });

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      table.setGlobalFilter(e.target.value);
      onChange?.(e);
    },
    [table, onChange],
  );

  return (
    <SearchInput
      value={table.getState().globalFilter ?? ''}
      onChange={handleChange}
      {...props}
    />
  );
};

/**
 * `Pagination` wired to the TanStack pagination state of the `DataTableRoot` table.
 * Place it wherever the pages should appear: below `DataTable`, or inside a
 * `TableActionBar`. Accepts every `Pagination` prop except the page wiring.
 *
 * @example
 * const table = useLumenDataTable({
 *   data,
 *   columns,
 *   getPaginationRowModel: getPaginationRowModel(),
 * });
 *
 * <DataTableRoot table={table}>
 *   <DataTable />
 *   <DataTablePagination />
 * </DataTableRoot>
 */
export const DataTablePagination = (props: DataTablePaginationProps) => {
  const { table } = useDataTableContext({
    consumerName: 'DataTablePagination',
    contextRequired: true,
  });

  return (
    <Pagination
      page={table.getState().pagination.pageIndex + 1}
      totalPages={table.getPageCount()}
      onPageChange={(page) => table.setPageIndex(page - 1)}
      {...props}
    />
  );
};

/**
 * A "Show more" button rendered at the bottom of the table, as a `DataTable` child.
 * Client-side, it grows the page size (requires `getPaginationRowModel`).
 * Server-side, pass `onShowMore` and `hasMore`; the loading state comes from
 * `DataTableRoot`'s `loading` prop.
 *
 * @example
 * <DataTableRoot table={table} loading={isFetchingNextPage}>
 *   <DataTable>
 *     <DataTableShowMore onShowMore={fetchNextPage} hasMore={hasNextPage} />
 *   </DataTable>
 * </DataTableRoot>
 */
export const DataTableShowMore = ({
  step,
  onShowMore,
  hasMore,
  children,
  className,
  ref,
  ...props
}: DataTableShowMoreProps) => {
  const { t } = useCommonTranslation();
  const { table, loading } = useDataTableContext({
    consumerName: 'DataTableShowMore',
    contextRequired: true,
  });
  const initialPageSizeRef = useRef(table.getState().pagination.pageSize);

  if (!(hasMore ?? table.getCanNextPage())) {
    return null;
  }

  const handleClick = (): void => {
    if (loading) {
      return;
    }
    if (onShowMore) {
      onShowMore();
      return;
    }
    const increment = step ?? initialPageSizeRef.current;
    table.setPageSize((pageSize) => pageSize + increment);
  };

  return (
    <div
      ref={ref}
      className={cn(
        'sticky start-0 flex w-full justify-center p-12',
        className,
      )}
      {...props}
    >
      <Button
        type='button'
        size='sm'
        appearance='gray'
        loading={loading}
        onClick={handleClick}
      >
        {children ?? t('components.table.showMore')}
      </Button>
    </div>
  );
};
