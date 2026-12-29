import { getPlatform } from '../getPlatform/getPlatform';
import { matchesShortcut } from '../shortcut';
import type { GlobalHotkey } from './types';

const EDITABLE =
  'input, textarea, select, [contenteditable]:not([contenteditable="false"])';

/** What `enter` or `space` activate. */
const ACTIVATABLE = [
  'button',
  'input[type="button"]',
  'input[type="submit"]',
  'input[type="reset"]',
  'input[type="image"]',
  'input[type="file"]',
  'input[type="color"]',
  'input[type="checkbox"]',
  'input[type="radio"]',
  'a[href]',
  'summary',
  '[role="button"]',
  '[role="link"]',
  '[role="checkbox"]',
  '[role="radio"]',
  '[role="switch"]',
  '[role="tab"]',
  '[role="option"]',
  '[role^="menuitem"]',
].join();

/** Reads the path, as `target` is only the host of a shadow root. */
const isWithin = (event: KeyboardEvent, selector: string): boolean => {
  const [target] = event.composedPath();
  return target instanceof Element && target.closest(selector) !== null;
};

const isActivation = (event: KeyboardEvent): boolean =>
  (event.key === 'Enter' || event.key === ' ') &&
  !(event.metaKey || event.ctrlKey || event.altKey) &&
  isWithin(event, ACTIVATABLE);

/** IME input and events another listener already took. */
const isIgnored = (event: KeyboardEvent): boolean =>
  event.isComposing ||
  // Safari confirms a composition with `isComposing` already false, and only
  // the deprecated `keyCode` still tells it apart.
  event.keyCode === 229 || // NOSONAR
  event.defaultPrevented;

/** Runs the handler of the first hotkey the event matches. */
export const runHotkey = (
  event: KeyboardEvent,
  hotkeys: readonly GlobalHotkey[],
  { pageWide }: { pageWide: boolean },
): void => {
  if (isIgnored(event) || (pageWide && isActivation(event))) return;

  const platform = getPlatform();
  const typing = pageWide && isWithin(event, EDITABLE);
  const match = hotkeys.find(
    ([shortcut, , options]) =>
      options?.enabled !== false &&
      (!typing || options?.enableInInputs) &&
      matchesShortcut(event, shortcut, platform),
  );
  if (!match) return;

  const [, handler, options] = match;
  if (options?.preventDefault !== false) event.preventDefault();
  // A held key stays canceled, even when the handler does not run again.
  if (!event.repeat || options?.allowRepeat) handler(event);
};
