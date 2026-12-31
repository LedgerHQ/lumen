import type {
  BottomSheetBackgroundProps,
  BottomSheetProps,
} from '@ledgerhq/lumen-ui-rnative';
import {
  BottomSheet,
  BottomSheetContent,
  BottomSheetFlatList,
  BottomSheetFooter,
  BottomSheetHeader,
  BottomSheetScrollView,
  BottomSheetView,
  Box,
  Button,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPageIndicator,
  LinearGradient,
  Text,
  Tile,
  TileContent,
  TileDescription,
  TileTitle,
  useBottomSheetRef,
} from '@ledgerhq/lumen-ui-rnative';
import { useState } from 'react';

const BottomSheetFlatLists = ({ ref, ...props }: BottomSheetProps) => {
  const data = Array.from({ length: 100 }, (_, i) => ({
    id: i.toString(),
    title: `Item ${i + 1}`,
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
  }));
  type Data = (typeof data)[number];

  return (
    <BottomSheet
      {...props}
      ref={ref}
      backdropPressBehavior='close'
      snapPoints={['25%', '50%', '90%']}
    >
      <BottomSheetHeader
        spacing
        title='Virtual List'
        density='expanded'
        description='This bottom sheet contains a virtualized list'
      />
      <BottomSheetFlatList
        data={data}
        keyExtractor={(item: Data) => item.id}
        renderItem={({ item }: { item: Data }) => {
          return (
            <Box
              lx={{
                flexDirection: 'column',
                gap: 's4',
                borderBottomWidth: 's1',
                borderColor: 'base',
                paddingVertical: 's12',
              }}
            >
              <Text typography='body2SemiBold' lx={{ color: 'base' }}>
                {item.title}
              </Text>
              <Text typography='body3' lx={{ color: 'muted' }}>
                {item.description}
              </Text>
            </Box>
          );
        }}
      />
    </BottomSheet>
  );
};

const GradientBackground = ({
  style,
  pointerEvents,
}: BottomSheetBackgroundProps) => (
  <Box
    pointerEvents={pointerEvents}
    style={style}
    lx={{ backgroundColor: 'canvasSheet' }}
  >
    <LinearGradient
      direction='to-bottom'
      stops={[
        { color: 'accent', opacity: 0.3 },
        { color: 'activeSubtle', opacity: 0 },
      ]}
      style={{
        height: 256,
      }}
    />
  </Box>
);

const BottomSheetWithGradient = ({ ref, ...props }: BottomSheetProps) => {
  return (
    <BottomSheet
      {...props}
      ref={ref}
      snapPoints={null}
      enableDynamicSizing
      maxDynamicContentSize='full'
      backdropPressBehavior='close'
      backgroundComponent={GradientBackground}
    >
      <BottomSheetView>
        <BottomSheetHeader
          title='Gradient reaches the handle'
          density='compact'
          description='Gradient spans the full sheet.'
        />
        <BottomSheetContent>
          <Text typography='body2' lx={{ color: 'base' }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. In non
            eleifend erat. Etiam ac justo luctus massa hendrerit pellentesque.
            Vestibulum a dolor mi. Etiam sollicitudin dui quam, quis ultricies
            turpis efficitur sit amet.
          </Text>
        </BottomSheetContent>
      </BottomSheetView>
    </BottomSheet>
  );
};

const BottomSheetDynamicSize = ({ ref, ...props }: BottomSheetProps) => {
  const data = Array.from(
    new Array(20).fill(0).map((_, i) => ({
      id: i.toString(),
      title: `Item ${i}`,
      description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    })),
  );

  return (
    <BottomSheet
      {...props}
      ref={ref}
      snapPoints={null}
      enableDynamicSizing
      maxDynamicContentSize='full'
      backdropPressBehavior='close'
    >
      <BottomSheetHeader
        spacing
        title='Dynamic Sizing'
        density='compact'
        description='This bottom sheet adapts to its content height'
      />
      <BottomSheetScrollView>
        <Box lx={{ flexDirection: 'column', gap: 's12' }}>
          {data.map((item) => (
            <Box
              key={item.id}
              lx={{
                flexDirection: 'column',
                gap: 's4',
                borderBottomWidth: 's1',
                borderColor: 'base',
                paddingVertical: 's12',
              }}
            >
              <Text typography='body2SemiBold' lx={{ color: 'base' }}>
                {item.title}
              </Text>
              <Text typography='body3' lx={{ color: 'muted' }}>
                {item.description}
              </Text>
            </Box>
          ))}
        </Box>
      </BottomSheetScrollView>
    </BottomSheet>
  );
};

const BottomSheetStickyHeader = ({ ref, ...props }: BottomSheetProps) => {
  const data = Array.from({ length: 30 }, (_, i) => ({
    id: i.toString(),
    title: `Item ${i + 1}`,
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
  }));

  return (
    <BottomSheet
      {...props}
      ref={ref}
      snapPoints={['50%']}
      backdropPressBehavior='close'
    >
      <BottomSheetScrollView>
        <BottomSheetHeader
          sticky
          title='Sticky Header'
          density='compact'
          description='The header stays in place while the ScrollView scrolls'
        />
        {data.map((item) => (
          <Box
            key={item.id}
            lx={{
              flexDirection: 'column',
              gap: 's4',
              borderBottomWidth: 's1',
              borderColor: 'base',
              paddingVertical: 's12',
            }}
          >
            <Text typography='body2SemiBold' lx={{ color: 'base' }}>
              {item.title}
            </Text>
            <Text typography='body3' lx={{ color: 'muted' }}>
              {item.description}
            </Text>
          </Box>
        ))}
      </BottomSheetScrollView>
    </BottomSheet>
  );
};

// A consumer-side wrapper: `sticky` doesn't need the header to be a direct child.
const SheetTitle = ({ sticky }: { sticky: boolean }) => (
  <BottomSheetHeader
    sticky={sticky}
    title={sticky ? 'Sticky' : 'Not sticky'}
    density='compact'
    description={
      sticky
        ? 'Scroll: the header stays in place'
        : 'Scroll: the header leaves with the content'
    }
  />
);

const BottomSheetStickyHeaderToggle = ({ ref, ...props }: BottomSheetProps) => {
  const [sticky, setSticky] = useState(true);
  const data = Array.from({ length: 30 }, (_, i) => ({
    id: i.toString(),
    title: `Item ${i + 1}`,
  }));

  return (
    <BottomSheet
      {...props}
      ref={ref}
      snapPoints={['50%']}
      backdropPressBehavior='close'
    >
      <BottomSheetScrollView>
        <SheetTitle sticky={sticky} />
        <Button
          appearance='gray'
          size='sm'
          onPress={() => setSticky((value) => !value)}
        >
          {sticky ? 'Turn sticky off' : 'Turn sticky on'}
        </Button>
        {data.map((item) => (
          <Box
            key={item.id}
            lx={{
              borderBottomWidth: 's1',
              borderColor: 'base',
              paddingVertical: 's12',
            }}
          >
            <Text typography='body2SemiBold' lx={{ color: 'base' }}>
              {item.title}
            </Text>
          </Box>
        ))}
      </BottomSheetScrollView>
    </BottomSheet>
  );
};

const BottomSheetStickyHeaderFlatList = ({
  ref,
  ...props
}: BottomSheetProps) => {
  const data = Array.from({ length: 15 }, (_, i) => ({
    id: i.toString(),
    title: `Item ${i + 1}`,
    description:
      i === 14 ? 'Last item, fully visible' : 'Scrolls under the header',
  }));
  type Data = (typeof data)[number];

  return (
    <BottomSheet
      {...props}
      ref={ref}
      snapPoints={null}
      enableDynamicSizing
      maxDynamicContentSize='fullWithOffset'
      backdropPressBehavior='close'
      backgroundComponent={GradientBackground}
    >
      <BottomSheetFlatList
        data={data}
        keyExtractor={(item: Data) => item.id}
        ListHeaderComponent={
          <BottomSheetHeader
            sticky
            title='Sticky in a FlatList'
            density='compact'
            description='Dynamic sizing counts the header; the gradient shows through'
          />
        }
        renderItem={({ item }: { item: Data }) => (
          <Box
            lx={{
              flexDirection: 'column',
              gap: 's4',
              borderBottomWidth: 's1',
              borderColor: 'base',
              paddingVertical: 's12',
            }}
          >
            <Text typography='body2SemiBold' lx={{ color: 'base' }}>
              {item.title}
            </Text>
            <Text typography='body3' lx={{ color: 'muted' }}>
              {item.description}
            </Text>
          </Box>
        )}
      />
    </BottomSheet>
  );
};

const BottomSheetWithFooter = ({ ref, ...props }: BottomSheetProps) => {
  return (
    <BottomSheet
      {...props}
      ref={ref}
      snapPoints={['50%']}
      backdropPressBehavior='close'
    >
      <BottomSheetHeader
        spacing
        title='With footer'
        density='compact'
        description='This bottom sheet has a sticky footer'
      />
      <BottomSheetContent>
        <Text typography='body2' lx={{ color: 'base' }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. In non
          eleifend erat. Etiam ac justo luctus massa hendrerit pellentesque.
          Vestibulum a dolor mi. Etiam sollicitudin dui quam, quis ultricies
          turpis efficitur sit amet.
        </Text>
      </BottomSheetContent>
      <BottomSheetFooter>
        <Button appearance='base'>Confirm</Button>
        <Button appearance='gray'>Cancel</Button>
      </BottomSheetFooter>
    </BottomSheet>
  );
};

const BottomSheetFooterWithFlatList = ({ ref, ...props }: BottomSheetProps) => {
  const data = Array.from({ length: 50 }, (_, i) => ({
    id: i.toString(),
    title: `Item ${i + 1}`,
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
  }));
  type Data = (typeof data)[number];

  return (
    <BottomSheet
      {...props}
      ref={ref}
      backdropPressBehavior='close'
      snapPoints={['50%']}
    >
      <BottomSheetHeader
        spacing
        title='Footer + FlatList'
        density='compact'
        description='Footer stays sticky while the list scrolls'
      />
      <BottomSheetFlatList
        data={data}
        keyExtractor={(item: Data) => item.id}
        renderItem={({ item }: { item: Data }) => (
          <Box
            lx={{
              flexDirection: 'column',
              gap: 's4',
              borderBottomWidth: 's1',
              borderColor: 'base',
              paddingVertical: 's12',
            }}
          >
            <Text typography='body2SemiBold' lx={{ color: 'base' }}>
              {item.title}
            </Text>
            <Text typography='body3' lx={{ color: 'muted' }}>
              {item.description}
            </Text>
          </Box>
        )}
      />
      <BottomSheetFooter>
        <Button appearance='base'>Confirm</Button>
        <Button appearance='gray'>Cancel</Button>
      </BottomSheetFooter>
    </BottomSheet>
  );
};

const BottomSheetFooterWithDynamicSize = ({
  ref,
  ...props
}: BottomSheetProps) => {
  return (
    <BottomSheet
      {...props}
      ref={ref}
      snapPoints={null}
      enableDynamicSizing
      maxDynamicContentSize='full'
      backdropPressBehavior='close'
    >
      <BottomSheetView>
        <BottomSheetHeader
          title='Footer + Dynamic Size'
          density='compact'
          description='Sheet sizes to content'
        />
        <BottomSheetContent lx={{ flexDirection: 'column', gap: 's12' }}>
          {Array.from({ length: 8 }, (_, i) => (
            <Text key={i} typography='body2' lx={{ color: 'base' }}>
              Item {i + 1}: Lorem ipsum dolor sit amet consectetur adipisicing
              elit.
            </Text>
          ))}
        </BottomSheetContent>
        <BottomSheetFooter>
          <Button appearance='base'>Confirm</Button>
          <Button appearance='gray'>Cancel</Button>
        </BottomSheetFooter>
      </BottomSheetView>
    </BottomSheet>
  );
};

const BottomSheetWithCarousel = ({ ref, ...props }: BottomSheetProps) => {
  const items = Array.from({ length: 8 }, (_, i) => `Item ${i + 1}`);

  return (
    <BottomSheet
      {...props}
      ref={ref}
      snapPoints={['50%', '90%']}
      backdropPressBehavior='close'
    >
      <BottomSheetScrollView>
        <BottomSheetHeader
          title='With carousel'
          density='compact'
          description='Swipe sideways on a carousel, then drag the sheet up and down'
        />
        <Box lx={{ gap: 's32' }}>
          <Carousel
            itemsPerView={1}
            accessibilityLabel='One item per page'
            lx={{ gap: 's12' }}
          >
            <CarouselContent>
              {items.slice(0, 4).map((item) => (
                <CarouselItem key={item}>
                  <Tile appearance='card'>
                    <TileContent>
                      <TileTitle>{item}</TileTitle>
                      <TileDescription>Full width</TileDescription>
                    </TileContent>
                  </Tile>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPageIndicator />
          </Carousel>
          <Carousel accessibilityLabel='Tiles' lx={{ gap: 's12' }}>
            <CarouselContent>
              {items.map((item) => (
                <CarouselItem key={item}>
                  <Tile appearance='card' lx={{ width: 's128' }}>
                    <TileContent>
                      <TileTitle>{item}</TileTitle>
                      <TileDescription>Fixed width</TileDescription>
                    </TileContent>
                  </Tile>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPageIndicator />
          </Carousel>
          {items.map((item) => (
            <Text key={item} typography='body2' lx={{ color: 'base' }}>
              {item}: Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </Text>
          ))}
        </Box>
      </BottomSheetScrollView>
    </BottomSheet>
  );
};

export default function BottomSheets() {
  const flatListsRef = useBottomSheetRef();
  const dynamicSizeRef = useBottomSheetRef();
  const gradientRef = useBottomSheetRef();
  const stickyHeaderRef = useBottomSheetRef();
  const stickyToggleRef = useBottomSheetRef();
  const stickyFlatListRef = useBottomSheetRef();
  const withFooterRef = useBottomSheetRef();
  const footerFlatListRef = useBottomSheetRef();
  const footerDynamicRef = useBottomSheetRef();
  const carouselRef = useBottomSheetRef();

  return (
    <>
      <Button appearance='base' onPress={() => flatListsRef.current?.present()}>
        Virtual List
      </Button>
      <Button
        appearance='base'
        onPress={() => dynamicSizeRef.current?.present()}
      >
        Dynamic Sizing
      </Button>
      <Button appearance='base' onPress={() => gradientRef.current?.present()}>
        Gradient Background
      </Button>
      <Button
        appearance='base'
        onPress={() => stickyHeaderRef.current?.present()}
      >
        Sticky Header (ScrollView)
      </Button>
      <Button
        appearance='base'
        onPress={() => stickyToggleRef.current?.present()}
      >
        Sticky Header Toggle
      </Button>
      <Button
        appearance='base'
        onPress={() => stickyFlatListRef.current?.present()}
      >
        Sticky Header in FlatList
      </Button>
      <Button
        appearance='base'
        onPress={() => withFooterRef.current?.present()}
      >
        With Footer
      </Button>
      <Button
        appearance='base'
        onPress={() => footerFlatListRef.current?.present()}
      >
        Footer + FlatList
      </Button>
      <Button
        appearance='base'
        onPress={() => footerDynamicRef.current?.present()}
      >
        Footer + Dynamic Size
      </Button>
      <Button appearance='base' onPress={() => carouselRef.current?.present()}>
        With Carousel
      </Button>
      <BottomSheetFlatLists ref={flatListsRef} />
      <BottomSheetDynamicSize ref={dynamicSizeRef} />
      <BottomSheetWithGradient ref={gradientRef} />
      <BottomSheetStickyHeader ref={stickyHeaderRef} />
      <BottomSheetStickyHeaderToggle ref={stickyToggleRef} />
      <BottomSheetStickyHeaderFlatList ref={stickyFlatListRef} />
      <BottomSheetWithFooter ref={withFooterRef} />
      <BottomSheetFooterWithFlatList ref={footerFlatListRef} />
      <BottomSheetFooterWithDynamicSize ref={footerDynamicRef} />
      <BottomSheetWithCarousel ref={carouselRef} />
    </>
  );
}
