import type { PlatformShortcut, Shortcut } from '@ledgerhq/lumen-utils-shared';

export type HotkeyOptions = {
  /**
   * Whether the shortcut is listened for.
   * @default true
   */
  enabled?: boolean;
  /**
   * Cancels the browser's own behavior on a match.
   * @default true
   */
  preventDefault?: boolean;
  /**
   * Runs the handler again while the key is held.
   * @default false
   */
  allowRepeat?: boolean;
};

export type Hotkey = readonly [
  shortcut: Shortcut | PlatformShortcut,
  handler: (event: KeyboardEvent) => void,
  options?: HotkeyOptions,
];

export type GlobalHotkeyOptions = HotkeyOptions & {
  /**
   * Also fires while typing in a field.
   * @default false
   */
  enableInInputs?: boolean;
};

/** A hotkey listened for on the whole page. */
export type GlobalHotkey = readonly [
  shortcut: Shortcut | PlatformShortcut,
  handler: (event: KeyboardEvent) => void,
  options?: GlobalHotkeyOptions,
];
