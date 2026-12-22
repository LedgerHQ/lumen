import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { scrollToSection, watchNavigation } from './navigation';

describe('scrollToSection', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should scroll the section to `offset` below the top and return the distance', () => {
    const section = document.createElement('h2');
    vi.spyOn(section, 'getBoundingClientRect').mockReturnValue({
      top: 500,
    } as DOMRect);
    window.scrollBy = vi.fn();

    const distance = scrollToSection(section, null, 64);

    expect(distance).toBe(436);
    expect(window.scrollBy).toHaveBeenCalledWith({
      top: 436,
      behavior: 'smooth',
    });
  });

  it('should jump at once under reduced motion', () => {
    vi.mocked(window.matchMedia).mockReturnValueOnce({
      matches: true,
    } as MediaQueryList);
    window.scrollBy = vi.fn();

    scrollToSection(document.createElement('h2'), null, 0);

    expect(window.scrollBy).toHaveBeenCalledWith(
      expect.objectContaining({ behavior: 'instant' }),
    );
  });

  it('should jump at once when instant', () => {
    window.scrollBy = vi.fn();

    scrollToSection(document.createElement('h2'), null, 0, true);

    expect(window.scrollBy).toHaveBeenCalledWith(
      expect.objectContaining({ behavior: 'instant' }),
    );
  });
});

describe('watchNavigation', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it.each(['scrollend', 'wheel', 'touchmove'])('should end on %s', (type) => {
    const onEnd = vi.fn();
    watchNavigation(window, onEnd);

    window.dispatchEvent(new Event(type));

    expect(onEnd).toHaveBeenCalledTimes(1);
  });

  it('should end after a second without scroll events', () => {
    const onEnd = vi.fn();
    watchNavigation(window, onEnd);

    vi.advanceTimersByTime(900);
    window.dispatchEvent(new Event('scroll'));
    vi.advanceTimersByTime(900);
    expect(onEnd).not.toHaveBeenCalled();

    vi.advanceTimersByTime(100);
    expect(onEnd).toHaveBeenCalledTimes(1);
  });

  it('should end on a scroll key only', () => {
    const onEnd = vi.fn();
    watchNavigation(window, onEnd);

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'a' }));
    expect(onEnd).not.toHaveBeenCalled();

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'PageDown' }));
    expect(onEnd).toHaveBeenCalledTimes(1);
  });

  it('should not end after cleanup', () => {
    const onEnd = vi.fn();
    const cleanup = watchNavigation(window, onEnd);

    cleanup();
    window.dispatchEvent(new Event('scrollend'));
    vi.advanceTimersByTime(2000);

    expect(onEnd).not.toHaveBeenCalled();
  });
});
