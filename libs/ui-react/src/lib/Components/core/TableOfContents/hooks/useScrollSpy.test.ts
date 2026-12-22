import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useScrollSpy } from './useScrollSpy';

const ids = ['intro', 'setup', 'faq'];

/**
 * Fake layout for jsdom: a 1400px page in a 600px viewport, bottom at 800.
 */
const sectionTops: Record<string, number> = { intro: 0, setup: 500, faq: 1000 };
let scrolled = 0;

const defineValue = (target: object, key: string, value: unknown): void => {
  Object.defineProperty(target, key, { configurable: true, value });
};

const scrollPage = (top: number, target: EventTarget = window): void => {
  act(() => {
    scrolled = top;
    target.dispatchEvent(new Event('scroll'));
    vi.advanceTimersToNextFrame();
  });
};

const fireOn = (target: EventTarget, type: string): void => {
  act(() => {
    target.dispatchEvent(new Event(type));
  });
};

describe('useScrollSpy', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    scrolled = 0;
    document.body.innerHTML = ids
      .map((id) => `<h2 id="${id}">${id}</h2>`)
      .join('');
    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(
      function (this: Element) {
        const top = sectionTops[this.id];
        return { top: top === undefined ? 0 : top - scrolled } as DOMRect;
      },
    );
    Object.defineProperty(window, 'scrollY', {
      configurable: true,
      get: () => scrolled,
    });
    defineValue(window, 'innerHeight', 600);
    defineValue(document.documentElement, 'scrollHeight', 1400);
    window.scrollBy = vi.fn();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    sectionTops.setup = 500;
    document.body.innerHTML = '';
  });

  describe('Navigation', () => {
    it('should scroll to the section and report it', () => {
      const onActiveIdChange = vi.fn();
      const { result } = renderHook(() =>
        useScrollSpy({ ids, onActiveIdChange }),
      );

      act(() => {
        result.current.scrollTo('setup');
      });

      expect(window.scrollBy).toHaveBeenCalledTimes(1);
      expect(onActiveIdChange).toHaveBeenCalledWith('setup');
      expect(result.current.activeId).toBe('setup');
    });

    it('should return false when the section does not exist', () => {
      const { result } = renderHook(() => useScrollSpy({ ids }));

      expect(result.current.scrollTo('missing')).toBe(false);
    });

    it('should land the section below `offset`', () => {
      const { result } = renderHook(() => useScrollSpy({ ids, offset: 50 }));

      act(() => {
        result.current.scrollTo('setup');
      });

      expect(window.scrollBy).toHaveBeenCalledWith({
        top: 450,
        behavior: 'smooth',
      });
    });

    it('should not report sections passed during a navigation', () => {
      const onActiveIdChange = vi.fn();
      const { result } = renderHook(() =>
        useScrollSpy({ ids, onActiveIdChange }),
      );

      act(() => {
        result.current.scrollTo('faq');
      });
      scrollPage(500);

      expect(onActiveIdChange).not.toHaveBeenCalledWith('setup');
      expect(result.current.activeId).toBe('faq');
    });

    it('should keep the clicked section when the scroll ends at the bottom', () => {
      const { result } = renderHook(() => useScrollSpy({ ids }));

      act(() => {
        result.current.scrollTo('setup');
      });
      act(() => {
        scrolled = 800;
        window.dispatchEvent(new Event('scroll'));
        window.dispatchEvent(new Event('scrollend'));
        vi.advanceTimersToNextFrame();
      });

      expect(result.current.activeId).toBe('setup');
    });

    it('should resume tracking once the scroll ends', () => {
      const { result } = renderHook(() => useScrollSpy({ ids }));

      act(() => {
        result.current.scrollTo('faq');
      });
      fireOn(window, 'scrollend');
      scrollPage(500);

      expect(result.current.activeId).toBe('setup');
    });

    it('should resume tracking when scrollend never fires', () => {
      const { result } = renderHook(() => useScrollSpy({ ids }));

      act(() => {
        result.current.scrollTo('faq');
        vi.advanceTimersByTime(1000);
      });
      scrollPage(500);

      expect(result.current.activeId).toBe('setup');
    });

    it('should keep tracking when the section is already in place', () => {
      const { result } = renderHook(() => useScrollSpy({ ids }));

      act(() => {
        result.current.scrollTo('intro');
      });
      scrollPage(500);

      expect(result.current.activeId).toBe('setup');
    });

    it('should resume tracking when the user scrolls mid-navigation', () => {
      const { result } = renderHook(() => useScrollSpy({ ids }));

      act(() => {
        result.current.scrollTo('faq');
      });
      fireOn(window, 'wheel');
      scrollPage(500);

      expect(result.current.activeId).toBe('setup');
    });

    it('should jump at once under prefers-reduced-motion', () => {
      vi.mocked(window.matchMedia).mockReturnValueOnce({
        matches: true,
      } as MediaQueryList);
      const { result } = renderHook(() => useScrollSpy({ ids }));

      act(() => {
        result.current.scrollTo('setup');
      });

      expect(window.scrollBy).toHaveBeenCalledWith({
        top: 500,
        behavior: 'instant',
      });
    });
  });

  describe('URL hash', () => {
    afterEach(() => {
      window.history.replaceState(null, '', '/');
    });

    it('should open on the section in the hash', () => {
      window.history.replaceState(null, '', '#setup');
      const onActiveIdChange = vi.fn();
      const { result } = renderHook(() =>
        useScrollSpy({ ids, onActiveIdChange }),
      );

      expect(window.scrollBy).toHaveBeenCalledWith({
        top: 500,
        behavior: 'instant',
      });
      expect(onActiveIdChange).toHaveBeenCalledWith('setup');
      expect(result.current.activeId).toBe('setup');
    });

    it('should ignore a hash that is not a tracked section', () => {
      window.history.replaceState(null, '', '#/accounts');
      renderHook(() => useScrollSpy({ ids }));

      expect(window.scrollBy).not.toHaveBeenCalled();
    });

    it('should keep a position the page already has', () => {
      window.history.replaceState(null, '', '#setup');
      scrolled = 200;
      renderHook(() => useScrollSpy({ ids }));

      expect(window.scrollBy).not.toHaveBeenCalled();
    });

    it('should only jump when the first ids register', () => {
      window.history.replaceState(null, '', '#setup');
      const { rerender } = renderHook(
        ({ trackedIds }) => useScrollSpy({ ids: trackedIds }),
        { initialProps: { trackedIds: ['intro'] } },
      );

      rerender({ trackedIds: ids });

      expect(window.scrollBy).not.toHaveBeenCalled();
    });
  });

  describe('Controlled', () => {
    it('should not scroll on mount', () => {
      renderHook(() => useScrollSpy({ ids, activeId: 'setup' }));

      expect(window.scrollBy).not.toHaveBeenCalled();
    });

    it('should scroll to a new id it did not report', () => {
      const onActiveIdChange = vi.fn();
      const { result, rerender } = renderHook(
        ({ activeId }) => useScrollSpy({ ids, activeId, onActiveIdChange }),
        { initialProps: { activeId: 'intro' } },
      );

      rerender({ activeId: 'setup' });

      expect(window.scrollBy).toHaveBeenCalledWith({
        top: 500,
        behavior: 'smooth',
      });
      expect(onActiveIdChange).not.toHaveBeenCalled();
      expect(result.current.activeId).toBe('setup');
    });

    it('should pause tracking while it scrolls to a new id', () => {
      const onActiveIdChange = vi.fn();
      const { rerender } = renderHook(
        ({ activeId }) => useScrollSpy({ ids, activeId, onActiveIdChange }),
        { initialProps: { activeId: 'intro' } },
      );

      rerender({ activeId: 'faq' });
      scrollPage(500);

      expect(onActiveIdChange).not.toHaveBeenCalled();
    });

    it('should not scroll to an id it reported', () => {
      const { rerender } = renderHook(
        ({ activeId }) =>
          useScrollSpy({
            ids,
            activeId,
            onActiveIdChange: (id) => rerender({ activeId: id }),
          }),
        { initialProps: { activeId: 'intro' } },
      );

      scrollPage(500);

      expect(window.scrollBy).not.toHaveBeenCalled();
    });
  });

  describe('Tracking', () => {
    it('should start on the first section', () => {
      const { result } = renderHook(() => useScrollSpy({ ids }));

      expect(result.current.activeId).toBe('intro');
    });

    it('should mark the last section whose top passed the line', () => {
      const onActiveIdChange = vi.fn();
      const { result } = renderHook(() =>
        useScrollSpy({ ids, onActiveIdChange }),
      );

      scrollPage(600);

      expect(result.current.activeId).toBe('setup');
      expect(onActiveIdChange).toHaveBeenCalledWith('setup');
    });

    it('should mark the last section at the bottom of the page', () => {
      const { result } = renderHook(() => useScrollSpy({ ids }));

      scrollPage(800);

      expect(result.current.activeId).toBe('faq');
    });

    it('should move the line by `offset` and scroll-margin-top', () => {
      document
        .getElementById('setup')
        ?.style.setProperty('scroll-margin-top', '20px');
      const { result } = renderHook(() => useScrollSpy({ ids, offset: 50 }));

      scrollPage(420);
      expect(result.current.activeId).toBe('intro');

      scrollPage(440);
      expect(result.current.activeId).toBe('setup');
    });

    it('should track a scrollContainerRef instead of the viewport', () => {
      const container = document.createElement('div');
      Object.defineProperty(container, 'scrollTop', { get: () => scrolled });
      defineValue(container, 'clientHeight', 600);
      defineValue(container, 'scrollHeight', 1400);
      document.body.append(container);
      const { result } = renderHook(() =>
        useScrollSpy({ ids, scrollContainerRef: { current: container } }),
      );

      scrollPage(500, window);
      expect(result.current.activeId).toBe('intro');

      scrollPage(500, container);
      expect(result.current.activeId).toBe('setup');
    });

    it('should update when the window resizes', () => {
      const { result } = renderHook(() => useScrollSpy({ ids }));

      scrolled = 500;
      fireOn(window, 'resize');
      act(() => {
        vi.advanceTimersToNextFrame();
      });

      expect(result.current.activeId).toBe('setup');
    });

    it('should skip ids with no element', () => {
      const { result } = renderHook(() =>
        useScrollSpy({ ids: ['intro', 'missing', 'setup', 'faq'] }),
      );

      scrollPage(500);

      expect(result.current.activeId).toBe('setup');
    });

    it('should report the section in view when the controlled id differs', () => {
      const onActiveIdChange = vi.fn();
      renderHook(() =>
        useScrollSpy({ ids, activeId: 'setup', onActiveIdChange }),
      );

      scrollPage(10);

      expect(onActiveIdChange).toHaveBeenCalledWith('intro');
    });

    it('should report once when the caller keeps its controlled id', () => {
      const onActiveIdChange = vi.fn();
      renderHook(() =>
        useScrollSpy({ ids, activeId: 'setup', onActiveIdChange }),
      );

      scrollPage(10);
      scrollPage(20);

      expect(onActiveIdChange).toHaveBeenCalledTimes(1);
    });

    it('should follow document order when an item registers late', () => {
      const { result } = renderHook(() =>
        useScrollSpy({ ids: ['intro', 'faq', 'setup'] }),
      );

      scrollPage(500);
      expect(result.current.activeId).toBe('setup');

      scrollPage(700);
      expect(result.current.activeId).toBe('setup');
    });

    it('should not return a section that is no longer tracked', () => {
      const { result, rerender } = renderHook(
        ({ trackedIds }) => useScrollSpy({ ids: trackedIds }),
        { initialProps: { trackedIds: ids } },
      );
      scrollPage(500);

      rerender({ trackedIds: [] });

      expect(result.current.activeId).toBeUndefined();
    });

    it('should update when the content resizes without scrolling', () => {
      let resize = (): void => undefined;
      vi.stubGlobal(
        'ResizeObserver',
        class {
          constructor(callback: () => void) {
            resize = callback;
          }
          observe(): void {}
          disconnect(): void {}
        },
      );
      scrolled = 500;
      const { result } = renderHook(() => useScrollSpy({ ids }));
      expect(result.current.activeId).toBe('setup');

      sectionTops.setup = 600;
      act(() => {
        resize();
        vi.advanceTimersToNextFrame();
      });

      expect(result.current.activeId).toBe('intro');
    });

    it('should keep the first section when the page does not scroll', () => {
      defineValue(document.documentElement, 'scrollHeight', 600);
      const { result } = renderHook(() => useScrollSpy({ ids }));

      expect(result.current.activeId).toBe('intro');
    });
  });
});
