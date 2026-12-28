import { matchesShortcut } from '@ledgerhq/lumen-utils-shared';
import { getPlatform } from '../getPlatform/getPlatform';
import type { Hotkey } from './types';

const EDITABLE =
  'input, textarea, select, [contenteditable]:not([contenteditable="false"])';

const isTyping = ({ target }: KeyboardEvent): boolean =>
  target instanceof Element && target.closest(EDITABLE) !== null;

/** IME input and events another listener already took. */
const isIgnored = (event: KeyboardEvent): boolean =>
  event.isComposing || event.defaultPrevented;

/** Runs the handler of the first hotkey the event matches. */
export const runHotkey = (
  event: KeyboardEvent,
  hotkeys: readonly Hotkey[],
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
  // A held key stays canceled, but runs the handler only once.
  if (!event.repeat) handler(event);
};
