import {
  Box,
  Spot,
  Tag,
  Tile,
  TileContent,
  TileDescription,
  TileTitle,
  TileTrailingContent,
} from '@ledgerhq/lumen-ui-rnative';
import {
  ChevronRight,
  InformationFill,
  Settings,
} from '@ledgerhq/lumen-ui-rnative/symbols';

export default function Tiles() {
  return (
    <Box lx={{ width: 'full', alignItems: 'center', gap: 's8' }}>
      <Box lx={{ flexDirection: 'row', gap: 's8', alignItems: 'stretch' }}>
        <Tile lx={{ width: 's112' }}>
          <Spot icon={Settings} />
          <TileContent>
            <TileTitle>Tile 1</TileTitle>
            <TileDescription>Tile description</TileDescription>
            <TileTrailingContent>
              <Tag label='Tag' appearance='accent' />
            </TileTrailingContent>
          </TileContent>
        </Tile>
        <Tile lx={{ width: 's112' }}>
          <Spot icon={Settings} />
          <TileContent>
            <TileTitle>Tile 2</TileTitle>
            <TileDescription>Tile description</TileDescription>
            <TileTrailingContent>
              <Tag label='Tag' appearance='accent' />
            </TileTrailingContent>
          </TileContent>
        </Tile>
        <Tile lx={{ width: 's112' }} centered>
          <Spot icon={ChevronRight} />
          <TileContent>
            <TileTitle>See more</TileTitle>
          </TileContent>
        </Tile>
      </Box>

      <Box lx={{ flexDirection: 'row', gap: 's8', alignItems: 'flex-start' }}>
        <Tile lx={{ width: 's112' }} appearance='card'>
          <Spot icon={Settings} />
          <TileContent>
            <TileTitle>Title cut after one line (default)</TileTitle>
            <TileDescription>
              Description cut after one line (default)
            </TileDescription>
          </TileContent>
        </Tile>
        <Tile lx={{ width: 's112' }} appearance='card'>
          <Spot icon={Settings} />
          <TileContent>
            <TileTitle numberOfLines={2}>
              Title cut after two lines, but not after three
            </TileTitle>
            <TileDescription numberOfLines={3}>
              Description cut after three lines, but not after two lines, so the
              rest stays hidden
            </TileDescription>
          </TileContent>
        </Tile>
        <Tile lx={{ width: 's112' }} appearance='card'>
          <Spot icon={Settings} />
          <TileContent>
            <TileTitle numberOfLines={0}>
              Title never cut because numberOfLines is 0
            </TileTitle>
            <TileDescription numberOfLines={0}>
              Description never cut because numberOfLines is 0, so the whole
              text stays visible
            </TileDescription>
          </TileContent>
        </Tile>
      </Box>

      <Tile>
        <Spot appearance='muted' icon={InformationFill} />
        <TileContent>
          <TileTitle>
            Long Title that should truncate appropriately and not be break off
          </TileTitle>
          <TileDescription>
            lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam,
            quos. Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Quisquam, quos.
          </TileDescription>
        </TileContent>
      </Tile>
    </Box>
  );
}
