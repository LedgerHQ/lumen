import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { getResizeTargets, observeResize, onScrollFrame } from './scrollEvents';

describe('onScrollFrame', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should call back once per frame however many scroll events fire', () => {
    const callback = vi.fn();
    const cleanup = onScrollFrame(window, [], callback);

    window.dispatchEvent(new Event('scroll'));
    window.dispatchEvent(new Event('scroll'));
    vi.advanceTimersToNextFrame();
    cleanup();

    expect(callback).toHaveBeenCalledTimes(1);
  });

  it('should call back when the window resizes', () => {
    const callback = vi.fn();
    const cleanup = onScrollFrame(window, [], callback);

    window.dispatchEvent(new Event('resize'));
    vi.advanceTimersToNextFrame();
    cleanup();

    expect(callback).toHaveBeenCalledTimes(1);
  });

  it('should stop calling back after cleanup', () => {
    const callback = vi.fn();
    const cleanup = onScrollFrame(window, [], callback);

    window.dispatchEvent(new Event('scroll'));
    cleanup();
    vi.advanceTimersToNextFrame();

    expect(callback).not.toHaveBeenCalled();
  });
});

describe('getResizeTargets', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('should return the body, each section and its parent, once each', () => {
    document.body.innerHTML =
      '<article><h2 id="intro"></h2><h2 id="setup"></h2></article>';
    const article = document.querySelector('article');

    const targets = getResizeTargets(['intro', 'setup', 'missing'], null);

    expect(targets).toEqual([
      document.body,
      document.getElementById('intro'),
      article,
      document.getElementById('setup'),
    ]);
  });

  it('should use the scroll container instead of the body', () => {
    const container = document.createElement('div');

    expect(getResizeTargets([], container)).toEqual([container]);
  });
});

describe('observeResize', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('should observe every target and disconnect on cleanup', () => {
    const observe = vi.fn();
    const disconnect = vi.fn();
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe = observe;
        disconnect = disconnect;
      },
    );
    const targets = [document.createElement('div'), document.body];

    const cleanup = observeResize(targets, vi.fn());
    cleanup();

    expect(observe).toHaveBeenCalledTimes(2);
    expect(disconnect).toHaveBeenCalledTimes(1);
  });

  it('should do nothing without ResizeObserver', () => {
    vi.stubGlobal('ResizeObserver', undefined);

    expect(() => observeResize([document.body], vi.fn())()).not.toThrow();
  });
});
