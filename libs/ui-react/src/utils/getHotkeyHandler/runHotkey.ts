import { matchesShortcut } from '@ledgerhq/lumen-utils-shared';
import { getPlatform } from '../getPlatform/getPlatform';
import type { GlobalHotkey } from './types';

const EDITABLE =
  'input, textarea, select, [contenteditable]:not([contenteditable="false"])';

/** Reads the path, as `target` is only the host of a shadow root. */
const isTyping = (event: KeyboardEvent): boolean => {
  const [target] = event.composedPath();
  return target instanceof Element && target.closest(EDITABLE) !== null;
};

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
  { ignoreInputs }: { ignoreInputs: boolean },
): void => {
  if (isIgnored(event)) return;

  const platform = getPlatform();
  const typing = ignoreInputs && isTyping(event);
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
