import type { ReactNode } from 'react';
import { useState } from 'react';
import { SearchInput } from '../../src/lib/Components/core/SearchInput';

type SymbolGalleryItem = {
  /** Shown under the preview and matched by the search. */
  name: string;
  preview: ReactNode;
  /** Copied to the clipboard on click. */
  copyValue: string;
};

type SymbolGalleryProps = {
  items: SymbolGalleryItem[];
  /** Plural noun used in the placeholder and the count, e.g. `icons`. */
  label: string;
  /** Minimum tile width, in px. */
  minItemWidth?: number;
};

/**
 * A searchable grid of symbols for docs pages. Clicking a tile copies its
 * `copyValue`.
 *
 * @example
 * <SymbolGallery
 *   label='icons'
 *   items={[{ name: 'Home', preview: <Home size={24} />, copyValue: 'Home' }]}
 * />
 */
export const SymbolGallery = ({
  items,
  label,
  minItemWidth = 120,
}: SymbolGalleryProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedName, setCopiedName] = useState<string | null>(null);

  const filtered = items.filter(({ name }) =>
    name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const copy = async ({ name, copyValue }: SymbolGalleryItem) => {
    try {
      await navigator.clipboard.writeText(copyValue);
      setCopiedName(name);
      setTimeout(() => setCopiedName(null), 1500);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className='p-8'>
      <div className='mb-32'>
        <div className='mb-8 max-w-md'>
          <SearchInput
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={`Search ${label}...`}
            className='w-full'
          />
        </div>
        <span className='ms-8 body-3 text-muted'>
          {filtered.length} of {items.length} {label}
          {searchTerm && ` matching "${searchTerm}"`}
        </span>
      </div>

      <div
        className='grid gap-8'
        style={{
          gridTemplateColumns: `repeat(auto-fill, minmax(${minItemWidth}px, 1fr))`,
        }}
      >
        {filtered.map((item) => (
          <button
            key={item.name}
            type='button'
            className='relative flex cursor-pointer flex-col items-center gap-8 rounded-lg p-16 transition-colors hover:bg-muted-pressed'
            onClick={() => copy(item)}
          >
            {item.preview}
            <span className='body-4 text-muted'>{item.name}</span>
            {copiedName === item.name && (
              <div className='absolute inset-0 flex items-center justify-center rounded-lg bg-muted'>
                <span className='body-4 text-on-accent'>Copied!</span>
              </div>
            )}
          </button>
        ))}
      </div>

      {filtered.length === 0 && searchTerm && (
        <div className='flex flex-col items-center justify-center py-16'>
          <p className='body-2 text-muted'>
            No {label} found matching "{searchTerm}"
          </p>
          <button
            type='button'
            onClick={() => setSearchTerm('')}
            className='mt-4 body-2 text-interactive hover:text-interactive-hover'
          >
            Clear search
          </button>
        </div>
      )}
    </div>
  );
};
