import type { ReactNode } from 'react';

type DocTableProps = {
  /** Column header cells, left to right. */
  headers: ReactNode[];
  /** Table body: an array of rows, each an array of cells aligned to `headers`. */
  rows: ReactNode[][];
  /** Optional fixed width per column (px number or CSS string). */
  columnWidths?: (string | number | undefined)[];
};

/**
 * A full-width documentation table for MDX guides.
 *
 * Cells are passed as JSX rather than written as `<td>` markup, because MDX
 * turns multi-line text inside a raw `<td>` into a paragraph, which renders in
 * a different font than single-line cells. Wrap mixed content in a fragment.
 *
 * @example
 * <DocTable
 *   headers={['Field', 'Description']}
 *   rows={[
 *     [<code>id</code>, 'Stable, unique identifier.'],
 *     [<code>data</code>, <>Array of <code>number</code>.</>],
 *   ]}
 * />
 */
export const DocTable = ({ headers, rows, columnWidths }: DocTableProps) => (
  <table style={{ width: '100%' }}>
    <thead>
      <tr>
        {headers.map((header, index) => (
          <th
            key={index}
            style={{ textAlign: 'start', width: columnWidths?.[index] }}
          >
            {header}
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
      {rows.map((row, rowIndex) => (
        <tr key={rowIndex}>
          {row.map((cell, cellIndex) => (
            <td key={cellIndex}>{cell}</td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
);
