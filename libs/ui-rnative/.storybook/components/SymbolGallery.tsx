import type { ReactNode } from 'react';
import { useState } from 'react';
import { SearchInput } from '../../src/lib/Components/core/SearchInput';
import { Box, Pressable, Text } from '../../src/lib/Components/primitives';
import { useTheme } from '../../src/styles';

type SymbolGalleryItem = {
  /** Shown under the preview and matched by the search. */
  name: string;
  preview: ReactNode;
  /** Copied to the clipboard on press. */
  copyValue: string;
};

type SymbolGalleryProps = {
  items: SymbolGalleryItem[];
  /** Plural noun used in the placeholder and the count, e.g. `icons`. */
  label: string;
  /** Tile width, in px. */
  itemWidth?: number;
};

/**
 * A searchable grid of symbols for docs pages. Pressing a tile copies its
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
  itemWidth = 120,
}: SymbolGalleryProps) => {
  const { theme } = useTheme();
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
    <Box
      lx={{
        width: 'full',
        flexDirection: 'column',
        alignItems: 'stretch',
        padding: 's8',
      }}
    >
      <Box lx={{ marginBottom: 's32' }}>
        <Box lx={{ marginBottom: 's8', maxWidth: 's320' }}>
          <SearchInput
            placeholder={`Search ${label}...`}
            value={searchTerm}
            onChangeText={setSearchTerm}
          />
        </Box>
        <Text typography='body3' lx={{ marginLeft: 's8', color: 'muted' }}>
          {filtered.length} of {items.length} {label}
          {searchTerm && ` matching "${searchTerm}"`}
        </Text>
      </Box>

      <Box lx={{ flexDirection: 'row', flexWrap: 'wrap', gap: 's8' }}>
        {filtered.map((item) => (
          <Pressable
            key={item.name}
            onPress={() => copy(item)}
            lx={{
              position: 'relative',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 's8',
              borderRadius: 'lg',
              padding: 's16',
            }}
            style={({ pressed }) => ({
              width: itemWidth,
              backgroundColor: pressed
                ? theme.colors.bg.mutedPressed
                : 'transparent',
            })}
          >
            {item.preview}
            <Text typography='body4' lx={{ color: 'muted' }}>
              {item.name}
            </Text>
            {copiedName === item.name && (
              <Box
                lx={{
                  position: 'absolute',
                  top: 's0',
                  left: 's0',
                  right: 's0',
                  bottom: 's0',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: 'lg',
                  backgroundColor: 'muted',
                }}
              >
                <Text typography='body4' lx={{ color: 'onAccent' }}>
                  Copied!
                </Text>
              </Box>
            )}
          </Pressable>
        ))}
      </Box>

      {filtered.length === 0 && searchTerm && (
        <Box
          lx={{
            alignItems: 'center',
            justifyContent: 'center',
            paddingVertical: 's16',
          }}
        >
          <Text typography='body2' lx={{ color: 'muted' }}>
            No {label} found matching "{searchTerm}"
          </Text>
          <Pressable onPress={() => setSearchTerm('')} lx={{ marginTop: 's4' }}>
            <Text typography='body2' lx={{ color: 'interactive' }}>
              Clear search
            </Text>
          </Pressable>
        </Box>
      )}
    </Box>
  );
};
