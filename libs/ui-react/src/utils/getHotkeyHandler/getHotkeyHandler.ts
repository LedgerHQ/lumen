import type { KeyboardEvent as ReactKeyboardEvent } from 'react';
import { runHotkey } from './runHotkey';
import type { Hotkey } from './types';

/**
 * An `onKeyDown` handler that listens for shortcuts while an element is focused.
 *
 * @example
 * <TextInput onKeyDown={getHotkeyHandler([[['mod', 'enter'], submit]])} />
 */
export const getHotkeyHandler =
  (hotkeys: readonly Hotkey[]): ((event: ReactKeyboardEvent) => void) =>
  (event) => {
    runHotkey(event.nativeEvent, hotkeys, { ignoreInputs: false });
    // React does not see a native cancel, and composed handlers check its flag.
    if (event.nativeEvent.defaultPrevented) event.preventDefault();
  };
