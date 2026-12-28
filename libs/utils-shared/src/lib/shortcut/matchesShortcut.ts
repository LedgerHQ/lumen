import { getShortcutKeys } from './resolveShortcut';
import { SHORTCUT_KEYS } from './shortcutKeys';
import type { ShortcutKeyDefinition, ShortcutPlatform } from './shortcutKeys';
import type { PlatformShortcut, Shortcut, ShortcutKey } from './types';

/** The parts of a `KeyboardEvent` a shortcut is matched against. */
export type ShortcutKeyboardEvent = {
  key: string;
  code: string;
  metaKey: boolean;
  ctrlKey: boolean;
  altKey: boolean;
  shiftKey: boolean;
};

const MODIFIERS = new Set<ShortcutKey>(['mod', 'ctrl', 'alt', 'shift']);

/** Digits and symbols need Shift on some layouts, so it is not held against them. */
const SHIFT_AGNOSTIC = /^[\d+\-,./?]$/;

/** Symbols sharing a physical key with another one, which Shift tells apart. */
const SHIFTED_SYMBOLS = new Set(['?', '+']);

/** A dead key or a non-ASCII character, as typed with Option or a non-Latin layout. */
const isForeignCharacter = (key: string): boolean =>
  key === 'Dead' || (key.length === 1 && !/^[ -~]$/.test(key));

const matchesModifiers = (
  event: ShortcutKeyboardEvent,
  keys: ShortcutKey[],
  platform: ShortcutPlatform,
): boolean => {
  const isMac = platform === 'mac';
  const meta = isMac && keys.includes('mod');
  const ctrl = keys.includes('ctrl') || (!isMac && keys.includes('mod'));
  return (
    event.metaKey === meta &&
    event.ctrlKey === ctrl &&
    event.altKey === keys.includes('alt')
  );
};

const matchesKey = (
  event: ShortcutKeyboardEvent,
  { key, code }: ShortcutKeyDefinition,
  withShift: boolean,
  isMacOption: boolean,
): boolean => {
  if (event.key.toLowerCase() === key.toLowerCase()) {
    return (
      event.shiftKey === withShift || (!withShift && SHIFT_AGNOSTIC.test(key))
    );
  }
  // Option on Mac can type any character, ASCII included.
  const usesCode =
    isMacOption || isForeignCharacter(event.key) || /^\d$/.test(key);
  const isPhysicalShift =
    event.shiftKey === (withShift || SHIFTED_SYMBOLS.has(key));
  return usesCode && isPhysicalShift && event.code === code;
};

/**
 * Whether a keyboard event is the given shortcut. Modifiers must match exactly,
 * so name a shifted symbol by the character it types, such as `?`.
 */
export const matchesShortcut = (
  event: ShortcutKeyboardEvent,
  shortcut: Shortcut | PlatformShortcut,
  platform: ShortcutPlatform,
): boolean => {
  const keys = getShortcutKeys(shortcut, platform);
  const [mainKey, ...others] = keys.filter((key) => !MODIFIERS.has(key));
  if (!mainKey || others.length > 0) return false;

  return (
    matchesModifiers(event, keys, platform) &&
    matchesKey(
      event,
      SHORTCUT_KEYS[mainKey][platform],
      keys.includes('shift'),
      platform === 'mac' && event.altKey,
    )
  );
};
