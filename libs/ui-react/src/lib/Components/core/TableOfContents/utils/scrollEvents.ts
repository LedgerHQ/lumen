/**
 * Adds an event listener and returns the function that removes it.
 */
export const listen = (
  target: EventTarget,
  type: string,
  handler: EventListener,
  options?: AddEventListenerOptions,
): (() => void) => {
  target.addEventListener(type, handler, options);
  return () => target.removeEventListener(type, handler);
};

/**
 * The elements whose size moves the sections: the scroll root (the body for
 * the page), each section and its parent, which grows with the content below a
 * heading.
 */
export const getResizeTargets = (
  ids: readonly string[],
  scrollRoot: HTMLElement | null,
): Element[] => {
  const targets = new Set<Element>([scrollRoot ?? document.body]);
  for (const id of ids) {
    const element = document.getElementById(id);
    if (!element) continue;
    targets.add(element);
    if (element.parentElement) targets.add(element.parentElement);
  }
  return [...targets];
};

/**
 * Calls `callback` when any target changes size. Returns a cleanup.
 */
export const observeResize = (
  targets: readonly Element[],
  callback: () => void,
): (() => void) => {
  if (typeof ResizeObserver === 'undefined') return () => undefined;
  const observer = new ResizeObserver(callback);
  targets.forEach((target) => observer.observe(target));
  return () => observer.disconnect();
};

/**
 * Calls `callback` at most once per frame while the target scrolls, the window
 * resizes or one of `resizeTargets` changes size. Returns a cleanup.
 */
export const onScrollFrame = (
  scrollTarget: HTMLElement | Window,
  resizeTargets: readonly Element[],
  callback: () => void,
): (() => void) => {
  let frame = 0;
  const run = (): void => {
    frame = 0;
    callback();
  };
  const schedule = (): void => {
    if (frame === 0) frame = requestAnimationFrame(run);
  };
  const passive = { passive: true };
  const removeListeners = [
    listen(scrollTarget, 'scroll', schedule, passive),
    listen(window, 'resize', schedule, passive),
    observeResize(resizeTargets, schedule),
  ];
  return () => {
    removeListeners.forEach((remove) => remove());
    if (frame !== 0) cancelAnimationFrame(frame);
  };
};
