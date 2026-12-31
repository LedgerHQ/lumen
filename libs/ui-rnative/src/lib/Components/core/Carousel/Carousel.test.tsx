import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  jest,
} from '@jest/globals';
import { ledgerLiveThemes } from '@ledgerhq/lumen-design-core';
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { createRef } from 'react';
import type { ReactElement, ReactNode } from 'react';
import { AccessibilityInfo, ScrollView } from 'react-native';
import { PageIndicator } from '../PageIndicator';
import { ThemeProvider } from '../ThemeProvider/ThemeProvider';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPageIndicator,
  CarouselPlayPause,
  CarouselPrevious,
} from './Carousel';
import type { CarouselProps, CarouselRef } from './types';

const TestWrapper = ({ children }: { children: ReactNode }) => (
  <ThemeProvider themes={ledgerLiveThemes} colorScheme='dark' locale='en'>
    {children}
  </ThemeProvider>
);

const WIDTH = 100;
const GAP = 12;
const STEP = WIDTH + GAP;

type Options = Partial<
  Pick<
    CarouselProps,
    'autoPlay' | 'loop' | 'itemsPerView' | 'onPageChange' | 'ref'
  >
> & { count?: number };

const carousel = ({
  count = 3,
  ...props
}: Options = {}): ReactElement<CarouselProps> => (
  <Carousel accessibilityLabel='Announcements' testID='carousel' {...props}>
    <CarouselContent>
      {Array.from({ length: count }, (_, index) => (
        <CarouselItem key={index} testID='item' />
      ))}
    </CarouselContent>
    <CarouselPlayPause />
    <CarouselPrevious />
    <CarouselNext />
  </Carousel>
);

const scrollView = (): ReturnType<typeof screen.UNSAFE_getByType> =>
  screen.UNSAFE_getByType(ScrollView);
const next = (): ReturnType<typeof screen.getByLabelText> =>
  screen.getByLabelText('Next page');
const previous = (): ReturnType<typeof screen.getByLabelText> =>
  screen.getByLabelText('Previous page');

const at = (x: number): object => ({
  nativeEvent: { contentOffset: { x } },
});

const scroll = (x: number): void => {
  fireEvent(scrollView(), 'scroll', at(x));
};

const wait = (ms: number): void => {
  act(() => {
    jest.advanceTimersByTime(ms);
  });
};

/** Jest has no layout engine: items are 100 wide, separated by the 12 gap. */
const layout = (view = WIDTH): void => {
  const items = screen.queryAllByTestId('item');
  fireEvent(scrollView(), 'layout', {
    nativeEvent: { layout: { x: 0, y: 0, width: view, height: 40 } },
  });
  items.forEach((item, index) =>
    fireEvent(item, 'layout', {
      nativeEvent: {
        layout: { x: index * STEP, y: 0, width: WIDTH, height: 40 },
      },
    }),
  );
  fireEvent(scrollView(), 'contentSizeChange', items.length * STEP - GAP, 40);
};

const renderCarousel = (options?: Options, view?: number): void => {
  render(carousel(options), { wrapper: TestWrapper });
  layout(view);
};

describe('Carousel', () => {
  let scrollTo: jest.SpiedFunction<ScrollView['scrollTo']>;

  beforeEach(() => {
    jest.useFakeTimers();
    // The Jest preset already mocks these, so their calls would add up.
    scrollTo = jest
      .spyOn(ScrollView.prototype, 'scrollTo')
      .mockImplementation((options) => {
        if (typeof options === 'object') scroll(options.x ?? 0);
      });
    scrollTo.mockClear();
    jest.mocked(AccessibilityInfo.announceForAccessibility).mockClear();
  });

  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  describe('rendering', () => {
    it('should name the group and render the items', () => {
      renderCarousel();

      expect(screen.getByLabelText('Announcements')).toBeTruthy();
      expect(screen.getAllByTestId('item')).toHaveLength(3);
    });

    it('should size the items from itemsPerView', () => {
      renderCarousel({ itemsPerView: 2 }, 212);

      expect(screen.getAllByTestId('item')[0]).toHaveStyle({ width: 100 });
    });

    it('should hide the buttons when every item is visible', () => {
      renderCarousel({ autoPlay: true, loop: true }, 400);

      expect(screen.queryByLabelText('Next page')).toBeNull();
      expect(screen.queryByLabelText('Stop rotation')).toBeNull();
      expect(screen.getAllByTestId('item')).toHaveLength(3);
    });

    it('should throw when a part is used outside Carousel', () => {
      jest.spyOn(console, 'error').mockImplementation(() => undefined);
      expect(() => render(<CarouselNext />, { wrapper: TestWrapper })).toThrow(
        'CarouselNext must be used within Carousel',
      );
    });
  });

  describe('paging', () => {
    it('should move one page at a time and stop at the ends', () => {
      renderCarousel();
      expect(previous()).toBeDisabled();

      fireEvent.press(next());
      expect(scrollTo).toHaveBeenLastCalledWith({
        x: STEP,
        y: 0,
        animated: true,
      });
      expect(previous()).toBeEnabled();

      fireEvent.press(next());
      expect(next()).toBeDisabled();

      fireEvent.press(previous());
      expect(scrollTo).toHaveBeenLastCalledWith({
        x: STEP,
        y: 0,
        animated: true,
      });
    });

    it('should update the buttons before a slide ends', () => {
      renderCarousel({ count: 2 });
      scrollTo.mockImplementation(() => undefined);

      fireEvent.press(next());
      expect(next()).toBeDisabled();
      expect(previous()).toBeEnabled();
    });

    it('should count a second press from where the slide is going', () => {
      renderCarousel({ count: 4 });
      scrollTo.mockImplementation(() => undefined);

      fireEvent.press(next());
      scroll(5);
      fireEvent.press(next());
      expect(scrollTo).toHaveBeenLastCalledWith({
        x: 2 * STEP,
        y: 0,
        animated: true,
      });
    });

    it('should snap to the start of the items', () => {
      renderCarousel();
      expect(scrollView().props.snapToOffsets).toEqual([0, STEP, 2 * STEP]);
    });

    it('should follow a swipe', () => {
      renderCarousel();
      fireEvent(scrollView(), 'scrollBeginDrag');
      scroll(2 * STEP);
      fireEvent(scrollView(), 'scrollEndDrag', at(2 * STEP));
      fireEvent(scrollView(), 'momentumScrollEnd', at(2 * STEP));

      expect(next()).toBeDisabled();
      expect(previous()).toBeEnabled();
    });

    it('should send every scroll event during a swipe only', () => {
      renderCarousel();
      expect(scrollView().props.scrollEventThrottle).toBe(60_000);

      fireEvent(scrollView(), 'scrollBeginDrag');
      expect(scrollView().props.scrollEventThrottle).toBe(16);
      fireEvent(scrollView(), 'scrollEndDrag', at(2 * STEP));
      fireEvent(scrollView(), 'momentumScrollBegin');
      expect(scrollView().props.scrollEventThrottle).toBe(16);

      fireEvent(scrollView(), 'momentumScrollEnd', at(2 * STEP));
      expect(scrollView().props.scrollEventThrottle).toBe(60_000);
    });

    it('should end a swipe that has no momentum', () => {
      renderCarousel();
      fireEvent(scrollView(), 'scrollBeginDrag');
      fireEvent(scrollView(), 'scrollEndDrag', at(STEP));

      expect(scrollView().props.scrollEventThrottle).toBe(60_000);
    });

    it('should announce the page on a press only', () => {
      const announce = jest.spyOn(
        AccessibilityInfo,
        'announceForAccessibility',
      );
      renderCarousel({ autoPlay: true });

      wait(5000);
      expect(announce).not.toHaveBeenCalled();

      fireEvent.press(next());
      expect(announce).toHaveBeenCalledWith('Page 3 of 3');
    });

    it('should call the onPress of a button placed alone', () => {
      const onPress = jest.fn();
      render(
        <Carousel accessibilityLabel='Assets'>
          <CarouselContent>
            <CarouselItem testID='item' />
            <CarouselItem testID='item' />
          </CarouselContent>
          <CarouselNext onPress={onPress} accessibilityLabel='More' />
        </Carousel>,
        { wrapper: TestWrapper },
      );
      layout();
      fireEvent.press(screen.getByLabelText('More'));

      expect(onPress).toHaveBeenCalledTimes(1);
      expect(scrollTo).toHaveBeenCalledTimes(1);
    });
  });

  describe('loop', () => {
    it('should go around at both ends', () => {
      renderCarousel({ loop: true });

      fireEvent.press(previous());
      expect(scrollTo).toHaveBeenLastCalledWith({
        x: 2 * STEP,
        y: 0,
        animated: true,
      });

      fireEvent.press(next());
      expect(scrollTo).toHaveBeenLastCalledWith({ x: 0, y: 0, animated: true });
    });
  });

  describe('onPageChange', () => {
    it('should be called once per change, and not at first', () => {
      const onPageChange = jest.fn();
      renderCarousel({ onPageChange });
      expect(onPageChange).not.toHaveBeenCalled();

      fireEvent.press(next());
      expect(onPageChange).toHaveBeenLastCalledWith(2);

      fireEvent(scrollView(), 'scrollBeginDrag');
      scroll(2 * STEP);
      expect(onPageChange).toHaveBeenLastCalledWith(3);
      expect(onPageChange).toHaveBeenCalledTimes(2);
    });

    it('should be called when the rotation turns the page', () => {
      const onPageChange = jest.fn();
      renderCarousel({ autoPlay: true, onPageChange });

      wait(5000);
      expect(onPageChange).toHaveBeenCalledTimes(1);
      expect(onPageChange).toHaveBeenCalledWith(2);
    });
  });

  describe('goToPage', () => {
    it('should slide to the page and announce it', () => {
      const ref = createRef<CarouselRef>();
      const onPageChange = jest.fn();
      renderCarousel({ ref, onPageChange });
      scrollTo.mockImplementation(() => undefined);

      act(() => ref.current?.goToPage(3));
      expect(scrollTo).toHaveBeenLastCalledWith({
        x: 2 * STEP,
        y: 0,
        animated: true,
      });
      expect(onPageChange).toHaveBeenCalledTimes(1);
      expect(onPageChange).toHaveBeenCalledWith(3);
      expect(AccessibilityInfo.announceForAccessibility).toHaveBeenCalledWith(
        'Page 3 of 3',
      );
    });

    it('should go to the nearest page when out of range', () => {
      const ref = createRef<CarouselRef>();
      renderCarousel({ ref });

      act(() => ref.current?.goToPage(9));
      expect(next()).toBeDisabled();
      act(() => ref.current?.goToPage(0));
      expect(previous()).toBeDisabled();
    });

    it('should be followed by a full wait', () => {
      const ref = createRef<CarouselRef>();
      renderCarousel({ autoPlay: true, ref });

      wait(4000);
      act(() => ref.current?.goToPage(2));
      scrollTo.mockClear();
      wait(4000);
      expect(scrollTo).not.toHaveBeenCalled();
      wait(1000);
      expect(scrollTo).toHaveBeenCalledTimes(1);
    });
  });

  describe('page indicator', () => {
    const renderIndicator = (view?: number): void => {
      render(
        <Carousel accessibilityLabel='Assets'>
          <CarouselContent>
            <CarouselItem testID='item' />
            <CarouselItem testID='item' />
            <CarouselItem testID='item' />
          </CarouselContent>
          <CarouselNext />
          <CarouselPageIndicator />
        </Carousel>,
        { wrapper: TestWrapper },
      );
      layout(view);
    };
    const shown = (): [number, number] => {
      const { currentPage, totalPages } =
        screen.UNSAFE_getByType(PageIndicator).props;
      return [currentPage, totalPages];
    };

    it('should follow a swipe', () => {
      renderIndicator();
      expect(shown()).toEqual([1, 3]);

      fireEvent(scrollView(), 'scrollBeginDrag');
      scroll(2 * STEP - 20);
      expect(shown()).toEqual([3, 3]);
    });

    it('should show the new page as soon as a button is pressed', () => {
      renderIndicator();
      scrollTo.mockImplementation(() => undefined);
      fireEvent.press(next());
      expect(shown()).toEqual([2, 3]);

      scroll(5);
      expect(shown()).toEqual([2, 3]);

      scroll(STEP);
      expect(shown()).toEqual([2, 3]);
    });

    it('should follow a swipe that interrupts a slide', () => {
      renderIndicator();
      scrollTo.mockImplementation(() => undefined);
      fireEvent.press(next());
      fireEvent(scrollView(), 'scrollBeginDrag');
      scroll(5);

      expect(shown()).toEqual([1, 3]);
    });

    it('should hide when every item is visible', () => {
      renderIndicator(400);
      expect(screen.UNSAFE_queryByType(PageIndicator)).toBeNull();
    });
  });

  describe('resizing', () => {
    it('should not move when only the height of an item changes', () => {
      renderCarousel();
      scrollTo.mockClear();

      fireEvent(scrollView(), 'scrollBeginDrag');
      scroll(70);
      fireEvent(screen.getAllByTestId('item')[1], 'layout', {
        nativeEvent: { layout: { x: STEP, y: 0, width: WIDTH, height: 80 } },
      });
      expect(scrollTo).not.toHaveBeenCalled();
    });

    it('should keep the current item at the start', () => {
      renderCarousel();
      fireEvent.press(next());

      screen.getAllByTestId('item').forEach((item, index) =>
        fireEvent(item, 'layout', {
          nativeEvent: {
            layout: { x: index * 212, y: 0, width: 200, height: 40 },
          },
        }),
      );
      fireEvent(scrollView(), 'layout', {
        nativeEvent: { layout: { x: 0, y: 0, width: 200, height: 40 } },
      });
      fireEvent(scrollView(), 'contentSizeChange', 3 * 212 - GAP, 40);

      expect(scrollTo).toHaveBeenLastCalledWith({
        x: 212,
        y: 0,
        animated: false,
      });
    });
  });

  describe('autoPlay', () => {
    it('should move every 5 seconds, then slide back to the first item', () => {
      renderCarousel({ autoPlay: true });

      wait(5000);
      wait(5000);
      expect(next()).toBeDisabled();

      wait(5000);
      expect(scrollTo).toHaveBeenLastCalledWith({ x: 0, y: 0, animated: true });
    });

    it('should stop and restart with the pause button', () => {
      renderCarousel({ autoPlay: true });

      fireEvent.press(screen.getByLabelText('Stop rotation'));
      wait(10000);
      expect(scrollTo).not.toHaveBeenCalled();

      fireEvent.press(screen.getByLabelText('Start rotation'));
      wait(5000);
      expect(scrollTo).toHaveBeenCalledTimes(1);
    });

    it('should wait while a finger is on the carousel', () => {
      renderCarousel({ autoPlay: true });

      fireEvent(screen.getByTestId('carousel'), 'touchStart');
      wait(10000);
      expect(scrollTo).not.toHaveBeenCalled();

      fireEvent(screen.getByTestId('carousel'), 'touchEnd');
      wait(5000);
      expect(scrollTo).toHaveBeenCalledTimes(1);
    });

    it('should not start with a screen reader', async () => {
      jest
        .spyOn(AccessibilityInfo, 'isScreenReaderEnabled')
        .mockResolvedValueOnce(true);
      renderCarousel({ autoPlay: true });
      await act(async () => undefined);

      expect(screen.getByLabelText('Start rotation')).toBeTruthy();
      wait(10000);
      expect(scrollTo).not.toHaveBeenCalled();
    });

    it('should not start or slide with reduced motion', async () => {
      jest
        .spyOn(AccessibilityInfo, 'isReduceMotionEnabled')
        .mockResolvedValueOnce(true);
      renderCarousel({ autoPlay: true });
      await act(async () => undefined);

      wait(10000);
      expect(scrollTo).not.toHaveBeenCalled();

      fireEvent.press(next());
      expect(scrollTo).toHaveBeenLastCalledWith({
        x: STEP,
        y: 0,
        animated: false,
      });
    });
  });
});
