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

const MODIFIERS: readonly ShortcutKey[] = ['mod', 'ctrl', 'alt', 'shift'];

/** Digits and symbols need Shift on some layouts, so it is not held against them. */
const SHIFT_AGNOSTIC = /^[0-9+\-,./?]$/;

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
): boolean => {
  const isExactShift = event.shiftKey === withShift;
  if (event.key.toLowerCase() === key.toLowerCase()) {
    return isExactShift || (!withShift && SHIFT_AGNOSTIC.test(key));
  }
  const usesCode = isForeignCharacter(event.key) || /^[0-9]$/.test(key);
  return isExactShift && usesCode && event.code === code;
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
  const [mainKey, ...others] = keys.filter((key) => !MODIFIERS.includes(key));
  if (!mainKey || others.length > 0) return false;

  return (
    matchesModifiers(event, keys, platform) &&
    matchesKey(event, SHORTCUT_KEYS[mainKey][platform], keys.includes('shift'))
  );
};
