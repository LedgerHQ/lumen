import {
  act,
  fireEvent,
  render as renderBase,
  screen,
} from '@testing-library/react';
import { createRef } from 'react';
import type { ComponentProps, ReactElement, ReactNode } from 'react';
import { renderToString } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import '@testing-library/jest-dom';
import { ThemeProvider } from '../ThemeProvider';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPageIndicator,
  CarouselPlayPause,
  CarouselPrevious,
} from './Carousel';
import type { CarouselRef } from './types';

// jsdom has no PointerEvent, so fireEvent would drop pointerType.
vi.stubGlobal(
  'PointerEvent',
  class extends MouseEvent {
    pointerType: string;
    constructor(type: string, init: PointerEventInit = {}) {
      super(type, init);
      this.pointerType = init.pointerType ?? '';
    }
  },
);

const render = (ui: ReactElement): ReturnType<typeof renderBase> =>
  renderBase(ui, {
    wrapper: ({ children }: { children: ReactNode }) => (
      <ThemeProvider colorScheme='light' locale='en'>
        {children}
      </ThemeProvider>
    ),
  });

const ITEM = 100;
const matchMedia = window.matchMedia;
let view = 100;
let offset = 0;

const rect = (left: number, width: number): DOMRect =>
  ({ left, width, right: left + width }) as DOMRect;

/** jsdom has no layout: items are 100px wide, side by side, without a gap. */
const mockLayout = (): void => {
  const isRow = (el: Element): boolean => el.getAttribute('role') === 'list';
  vi.spyOn(Element.prototype, 'clientWidth', 'get').mockImplementation(
    function (this: Element) {
      return isRow(this) ? view : 0;
    },
  );
  vi.spyOn(Element.prototype, 'scrollWidth', 'get').mockImplementation(
    function (this: Element) {
      return Math.max(view, this.children.length * ITEM);
    },
  );
  vi.spyOn(Element.prototype, 'scrollLeft', 'get').mockImplementation(
    () => offset,
  );
  vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(
    function (this: Element) {
      if (isRow(this)) return rect(0, view);
      const index = Array.from(this.parentElement?.children ?? []).indexOf(
        this,
      );
      return rect(index * ITEM - offset, ITEM);
    },
  );
  Element.prototype.scrollTo = vi.fn(function (
    this: Element,
    options: ScrollToOptions,
  ) {
    offset = options.left ?? 0;
    fireEvent.scroll(this);
  }) as unknown as typeof Element.prototype.scrollTo;
};

type Options = Partial<
  Pick<
    ComponentProps<typeof Carousel>,
    'autoPlay' | 'loop' | 'itemsPerView' | 'onPageChange' | 'ref'
  >
> & { count?: number };

const carousel = ({ count = 3, ...props }: Options = {}) => (
  <Carousel aria-label='Announcements' {...props}>
    <CarouselContent>
      {Array.from({ length: count }, (_, index) => (
        <CarouselItem key={index}>Message {index + 1}</CarouselItem>
      ))}
    </CarouselContent>
    <CarouselPlayPause />
    <CarouselPrevious />
    <CarouselNext />
  </Carousel>
);

const next = (): HTMLElement =>
  screen.getByRole('button', { name: 'Next page' });
const previous = (): HTMLElement =>
  screen.getByRole('button', { name: 'Previous page' });
const wait = (ms: number): void => {
  act(() => {
    vi.advanceTimersByTime(ms);
  });
};

describe('Carousel', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    view = 100;
    offset = 0;
    mockLayout();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    window.matchMedia = matchMedia;
    Reflect.deleteProperty(Element.prototype, 'scrollTo');
  });

  describe('rendering', () => {
    it('should name the group and render the items as a list', () => {
      render(carousel());

      expect(
        screen.getByRole('group', { name: 'Announcements' }),
      ).toHaveAttribute('aria-roledescription', 'carousel');
      expect(screen.getByRole('list')).toBeInTheDocument();
      expect(screen.getAllByRole('listitem')).toHaveLength(3);
    });

    it('should forward refs, className and props to each part', () => {
      const content = createRef<HTMLUListElement>();
      const item = createRef<HTMLLIElement>();
      render(
        <Carousel aria-label='Assets' className='flex' id='root'>
          <CarouselContent ref={content} className='flex-1'>
            <CarouselItem ref={item} className='self-center'>
              Bitcoin
            </CarouselItem>
          </CarouselContent>
        </Carousel>,
      );

      const root = screen.getByRole('group', { name: 'Assets' });
      expect(root).toHaveClass('flex');
      expect(root).toHaveAttribute('id', 'root');
      expect(content.current).toHaveClass('flex-1');
      expect(item.current).toHaveClass('self-center');
    });

    it('should size the items from itemsPerView, on the server too', () => {
      expect(renderToString(carousel())).not.toContain('width:');
      expect(renderToString(carousel({ itemsPerView: 2 }))).toContain(
        'width:calc((100% - 1 * var(--spacing-12)) / 2)',
      );
    });

    it('should render each item once on the server, with the buttons out of sight', () => {
      const html = renderToString(carousel({ autoPlay: true, loop: true }));

      expect(html.match(/<li/g)).toHaveLength(3);
      expect(html.match(/invisible/g)).toHaveLength(3);
    });

    it('should hide the buttons when every item is visible', () => {
      view = 300;
      render(carousel({ autoPlay: true, loop: true }));

      expect(screen.queryByRole('button')).not.toBeInTheDocument();
      expect(screen.getAllByText('Message 1')).toHaveLength(1);
    });

    it('should remove the buttons and stop when the items are removed', async () => {
      const { rerender } = render(carousel({ autoPlay: true }));

      await act(async () => rerender(carousel({ autoPlay: true, count: 0 })));
      expect(screen.queryByRole('button')).not.toBeInTheDocument();
      expect(screen.getByRole('status')).toBeEmptyDOMElement();
      wait(10000);
      expect(Element.prototype.scrollTo).not.toHaveBeenCalled();
    });

    it('should keep the buttons out of sight until the row is measured', () => {
      view = 0;
      render(carousel());

      expect(next()).toHaveClass('invisible');
    });

    it('should throw when a part is used outside Carousel', () => {
      vi.spyOn(console, 'error').mockImplementation(() => undefined);
      expect(() => render(<CarouselNext />)).toThrow(
        'CarouselNext must be used within Carousel',
      );
    });
  });

  describe('paging', () => {
    it('should move one page at a time and stop at the ends', () => {
      render(carousel());
      expect(previous()).toBeDisabled();

      fireEvent.click(next());
      expect(offset).toBe(100);
      expect(previous()).toBeEnabled();

      fireEvent.click(next());
      expect(offset).toBe(200);
      expect(next()).toBeDisabled();

      fireEvent.click(previous());
      expect(offset).toBe(100);
      expect(next()).toBeEnabled();
    });

    describe('during a slide', () => {
      const slideTo = (position: number): void => {
        offset = position;
        fireEvent.scroll(screen.getByRole('list'));
      };

      beforeEach(() => {
        Element.prototype.scrollTo = vi.fn();
      });

      it('should update the buttons and the page before it ends', () => {
        render(carousel({ count: 2 }));

        fireEvent.click(next());
        slideTo(5);
        expect(next()).toBeDisabled();
        expect(previous()).toBeEnabled();
        expect(screen.getByRole('status')).toHaveTextContent('Page 2 of 2');
      });

      it('should count a second press from where it is going', () => {
        render(carousel({ count: 4 }));

        fireEvent.click(next());
        slideTo(5);
        fireEvent.click(next());
        expect(Element.prototype.scrollTo).toHaveBeenLastCalledWith({
          left: 200,
          behavior: 'smooth',
        });
      });

      it.each(['touchstart', 'wheel', 'scrollend'])(
        'should follow the scroll again after %s',
        (type) => {
          render(carousel({ count: 2 }));

          fireEvent.click(next());
          slideTo(5);
          fireEvent(screen.getByRole('list'), new Event(type));
          expect(next()).toBeEnabled();
          expect(screen.getByRole('status')).toHaveTextContent('Page 1 of 2');
        },
      );

      it('should keep going when items are added', async () => {
        const onPageChange = vi.fn();
        const { rerender } = render(carousel({ onPageChange }));

        fireEvent.click(next());
        slideTo(5);
        await act(async () => rerender(carousel({ onPageChange, count: 5 })));
        expect(screen.getByRole('status')).toHaveTextContent('Page 2 of 5');
        expect(onPageChange).toHaveBeenCalledExactlyOnceWith(2);
      });

      it('should end when the content is replaced', () => {
        const messages = (key: string) => (
          <Carousel aria-label='Announcements'>
            <CarouselContent key={key}>
              <CarouselItem>Message 1</CarouselItem>
              <CarouselItem>Message 2</CarouselItem>
            </CarouselContent>
            <CarouselNext />
          </Carousel>
        );
        const { rerender } = render(messages('old'));
        fireEvent.click(next());
        slideTo(0);
        expect(screen.getByRole('status')).toHaveTextContent('Page 2 of 2');

        rerender(messages('new'));
        expect(screen.getByRole('status')).toHaveTextContent('Page 1 of 2');
      });

      it('should end when its page is removed', async () => {
        const { rerender } = render(carousel());

        fireEvent.click(next());
        slideTo(5);
        fireEvent.click(next());
        slideTo(10);
        await act(async () => rerender(carousel({ count: 2 })));
        expect(screen.getByRole('status')).toHaveTextContent('Page 1 of 2');
      });
    });

    it('should move by a full page when several items are visible', () => {
      view = 250;
      render(carousel({ count: 8 }));

      fireEvent.click(next());
      expect(offset).toBe(200);
    });

    it('should slide, or jump under prefers-reduced-motion', () => {
      render(carousel());
      fireEvent.click(next());
      expect(Element.prototype.scrollTo).toHaveBeenLastCalledWith({
        left: 100,
        behavior: 'smooth',
      });

      window.matchMedia = vi.fn().mockReturnValue({ matches: true });
      fireEvent.click(next());
      expect(Element.prototype.scrollTo).toHaveBeenLastCalledWith({
        left: 200,
        behavior: 'instant',
      });
    });

    it('should announce the page after a press or a swipe', () => {
      render(carousel());
      const status = screen.getByRole('status');
      expect(status).toHaveAttribute('aria-live', 'polite');

      fireEvent.click(next());
      expect(status).toHaveTextContent('Page 2 of 3');

      offset = 0;
      fireEvent.scroll(screen.getByRole('list'));
      expect(status).toHaveTextContent('Page 1 of 3');
    });

    it('should not announce the rotation', () => {
      render(carousel({ autoPlay: true }));
      const status = screen.getByRole('status');
      expect(status).toHaveAttribute('aria-live', 'off');

      fireEvent.click(screen.getByRole('button', { name: 'Stop rotation' }));
      expect(status).toHaveAttribute('aria-live', 'polite');
    });

    it('should call the onClick of a button placed alone', () => {
      const onClick = vi.fn();
      render(
        <Carousel aria-label='Assets'>
          <CarouselPrevious aria-label='Back' />
          <CarouselContent>
            <CarouselItem>Bitcoin</CarouselItem>
            <CarouselItem>Ethereum</CarouselItem>
          </CarouselContent>
          <CarouselNext onClick={onClick} />
        </Carousel>,
      );
      fireEvent.click(next());

      expect(onClick).toHaveBeenCalledTimes(1);
      expect(offset).toBe(100);
      expect(screen.getByRole('button', { name: 'Back' })).toBeEnabled();
    });

    it('should keep a button disabled when asked to', () => {
      render(
        <Carousel aria-label='Assets'>
          <CarouselContent>
            <CarouselItem>Bitcoin</CarouselItem>
            <CarouselItem>Ethereum</CarouselItem>
          </CarouselContent>
          <CarouselNext disabled />
        </Carousel>,
      );

      expect(next()).toBeDisabled();
    });
  });

  describe('loop', () => {
    it('should go around at both ends', () => {
      render(carousel({ loop: true }));
      expect(offset).toBe(0);

      fireEvent.click(previous());
      expect(offset).toBe(200);
      expect(screen.getByRole('status')).toHaveTextContent('Page 3 of 3');

      fireEvent.click(next());
      expect(offset).toBe(0);
      expect(screen.getByRole('status')).toHaveTextContent('Page 1 of 3');
    });
  });

  describe('onPageChange', () => {
    it('should be called once per change, and not at first', () => {
      const onPageChange = vi.fn();
      render(carousel({ onPageChange }));
      expect(onPageChange).not.toHaveBeenCalled();

      fireEvent.click(next());
      expect(onPageChange).toHaveBeenLastCalledWith(2);

      offset = 200;
      fireEvent.scroll(screen.getByRole('list'));
      expect(onPageChange).toHaveBeenLastCalledWith(3);
      expect(onPageChange).toHaveBeenCalledTimes(2);
    });

    it('should be called when the rotation turns the page', () => {
      const onPageChange = vi.fn();
      render(carousel({ autoPlay: true, onPageChange }));

      wait(5000);
      expect(onPageChange).toHaveBeenCalledExactlyOnceWith(2);
    });

    it('should not be called when only the function changes', () => {
      const onPageChange = vi.fn();
      const { rerender } = render(carousel());
      fireEvent.click(next());

      rerender(carousel({ onPageChange }));
      expect(onPageChange).not.toHaveBeenCalled();
    });
  });

  describe('goToPage', () => {
    it('should slide to the page', () => {
      const ref = createRef<CarouselRef>();
      const onPageChange = vi.fn();
      render(carousel({ ref, onPageChange }));

      act(() => ref.current?.goToPage(3));
      expect(Element.prototype.scrollTo).toHaveBeenLastCalledWith({
        left: 200,
        behavior: 'smooth',
      });
      expect(onPageChange).toHaveBeenCalledExactlyOnceWith(3);
      expect(next()).toBeDisabled();
    });

    it('should go to the nearest page when out of range', () => {
      const ref = createRef<CarouselRef>();
      render(carousel({ ref }));

      act(() => ref.current?.goToPage(9));
      expect(offset).toBe(200);
      act(() => ref.current?.goToPage(0));
      expect(offset).toBe(0);
    });

    it('should follow the scroll after going to the current page', () => {
      const ref = createRef<CarouselRef>();
      render(carousel({ ref }));
      Element.prototype.scrollTo = vi.fn();

      act(() => ref.current?.goToPage(1));
      offset = 100;
      fireEvent.scroll(screen.getByRole('list'));
      expect(screen.getByRole('status')).toHaveTextContent('Page 2 of 3');
    });

    it('should be followed by a full wait', () => {
      const ref = createRef<CarouselRef>();
      render(carousel({ autoPlay: true, ref }));

      wait(4000);
      act(() => ref.current?.goToPage(2));
      wait(4000);
      expect(offset).toBe(100);
      wait(1000);
      expect(offset).toBe(200);
    });
  });

  describe('page indicator', () => {
    const indicator = (loop = false) => (
      <Carousel aria-label='Assets' loop={loop}>
        <CarouselContent>
          <CarouselItem>1</CarouselItem>
          <CarouselItem>2</CarouselItem>
          <CarouselItem>3</CarouselItem>
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
        <CarouselPageIndicator data-testid='dots' />
      </Carousel>
    );
    const dots = (): boolean[] =>
      Array.from(screen.getByTestId('dots').querySelectorAll('span'), (dot) =>
        dot.classList.contains('bg-muted-strong'),
      );

    it('should show the current page', () => {
      render(indicator(true));
      expect(dots()).toEqual([true, false, false]);

      fireEvent.click(next());
      expect(dots()).toEqual([false, true, false]);

      fireEvent.click(previous());
      fireEvent.click(previous());
      expect(dots()).toEqual([false, false, true]);
    });

    it('should follow the scroll', () => {
      render(indicator());
      offset = 160;
      fireEvent.scroll(screen.getByRole('list'));

      expect(dots()).toEqual([false, false, true]);
    });

    it('should be hidden from screen readers', () => {
      render(indicator());
      expect(screen.getByTestId('dots')).toHaveAttribute('aria-hidden', 'true');
    });

    it('should hide when every item is visible', () => {
      view = 300;
      render(indicator());
      expect(screen.queryByTestId('dots')).not.toBeInTheDocument();
    });

    it('should be out of sight on the server', () => {
      expect(renderToString(indicator()).match(/invisible/g)).toHaveLength(3);
    });
  });

  describe('fadeEdges', () => {
    const START = 'ltr:mask-l-from-[calc(100%-48px)]';
    const END = 'ltr:mask-r-from-[calc(100%-48px)]';
    const row = (fadeEdges?: boolean) => (
      <Carousel aria-label='Assets' loop>
        <CarouselContent fadeEdges={fadeEdges}>
          <CarouselItem>1</CarouselItem>
          <CarouselItem>2</CarouselItem>
          <CarouselItem>3</CarouselItem>
        </CarouselContent>
        <CarouselNext />
      </Carousel>
    );

    it('should fade only the edges that have more to show', () => {
      render(row(true));
      const list = screen.getByRole('list');
      expect(list).not.toHaveClass(START);
      expect(list).toHaveClass(END);
      fireEvent.click(next());
      expect(list).toHaveClass(START);
      expect(list).toHaveClass(END);
      fireEvent.click(next());
      expect(list).toHaveClass(START);
      expect(list).not.toHaveClass(END);
    });

    it('should not fade by default', () => {
      render(row());
      expect(screen.getByRole('list')).not.toHaveClass(END);
    });
  });

  describe('autoPlay', () => {
    const pause = (): HTMLElement =>
      screen.getByRole('button', { name: 'Stop rotation' });

    it('should move every 5 seconds, then slide back to the first item', () => {
      render(carousel({ autoPlay: true }));

      wait(5000);
      expect(offset).toBe(100);
      wait(5000);
      expect(offset).toBe(200);
      wait(5000);
      expect(offset).toBe(0);
    });

    it('should stop and restart with the pause button', () => {
      render(carousel({ autoPlay: true }));

      fireEvent.click(pause());
      wait(10000);
      expect(offset).toBe(0);

      fireEvent.click(screen.getByRole('button', { name: 'Start rotation' }));
      wait(5000);
      expect(offset).toBe(100);
    });

    it('should wait while the mouse is over the carousel', () => {
      render(carousel({ autoPlay: true }));
      const root = screen.getByRole('group');

      fireEvent.pointerEnter(root, { pointerType: 'mouse' });
      wait(10000);
      expect(offset).toBe(0);
      expect(pause()).toBeInTheDocument();

      fireEvent.pointerLeave(root);
      wait(5000);
      expect(offset).toBe(100);
    });

    it('should wait during a touch, then a full turn', () => {
      render(carousel({ autoPlay: true }));
      const list = screen.getByRole('list');

      wait(4000);
      fireEvent.touchStart(list);
      wait(10000);
      expect(offset).toBe(0);

      fireEvent.touchEnd(list);
      wait(4000);
      expect(offset).toBe(0);
      wait(1000);
      expect(offset).toBe(100);
    });

    it('should wait while the keyboard focus is on the items', () => {
      render(
        <Carousel autoPlay aria-label='Assets'>
          <CarouselContent>
            <CarouselItem>
              <button>Buy</button>
              <button>Sell</button>
            </CarouselItem>
            <CarouselItem>Ethereum</CarouselItem>
          </CarouselContent>
          <CarouselPlayPause />
        </Carousel>,
      );
      const buy = screen.getByRole('button', { name: 'Buy' });
      const sell = screen.getByRole('button', { name: 'Sell' });
      vi.spyOn(buy, 'matches').mockReturnValue(true);

      fireEvent.focus(buy);
      fireEvent.blur(buy, { relatedTarget: sell });
      wait(10000);
      expect(offset).toBe(0);
      expect(pause()).toBeInTheDocument();

      fireEvent.blur(sell, { relatedTarget: pause() });
      wait(5000);
      expect(offset).toBe(100);
    });

    it('should stay stopped after the focus leaves the items', () => {
      render(carousel({ autoPlay: true }));
      const list = screen.getByRole('list');

      fireEvent.click(pause());
      fireEvent.blur(list, { relatedTarget: document.body });
      wait(10000);
      expect(offset).toBe(0);
    });

    it('should wait while the tab is hidden', () => {
      render(carousel({ autoPlay: true }));
      const hidden = vi.spyOn(document, 'hidden', 'get').mockReturnValue(true);

      wait(5000);
      expect(offset).toBe(0);

      hidden.mockReturnValue(false);
      wait(5000);
      expect(offset).toBe(100);
    });

    it('should not start under prefers-reduced-motion', () => {
      window.matchMedia = vi.fn().mockReturnValue({ matches: true });
      render(carousel({ autoPlay: true }));

      wait(10000);
      expect(offset).toBe(0);
      expect(
        screen.getByRole('button', { name: 'Start rotation' }),
      ).toBeInTheDocument();
    });

    it('should wait a full turn after a press', () => {
      render(carousel({ autoPlay: true, count: 5 }));

      wait(4000);
      fireEvent.click(next());
      wait(4000);
      expect(offset).toBe(100);
      wait(1000);
      expect(offset).toBe(200);
    });
  });
});
