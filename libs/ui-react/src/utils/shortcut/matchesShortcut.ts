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
  getModifierState: (key: 'AltGraph') => boolean;
};

const MODIFIERS = new Set<ShortcutKey>(['mod', 'ctrl', 'alt', 'shift']);

/** Digits and symbols need Shift on some layouts, so it is not held against them. */
const SHIFT_AGNOSTIC = /^[\d+\-,./?]$/;

/** Symbols sharing a physical key with another one, which Shift tells apart. */
const SHIFTED_SYMBOLS = new Set(['?', '+']);

/** A letter or mark from a non-Latin layout. `ß` or `§` are typed as they read. */
const NON_LATIN = /^[^\p{ASCII}\p{Script=Latin}\p{Script=Common}]$/u;

/** What Shift turns punctuation into on layouts such as US and German. */
const SHIFTED_ALIASES: Record<string, string> = {
  _: '-',
  '<': ',',
  '>': '.',
};

const SUPPORTED_KEYS = new Set(
  Object.values(SHORTCUT_KEYS).flatMap(({ mac, other }) => [
    mac.key.toLowerCase(),
    other.key.toLowerCase(),
  ]),
);

const isForeignCharacter = (key: string): boolean =>
  key === 'Dead' || NON_LATIN.test(key);

/** The typed character, read as the punctuation Shift turned it from. */
const unshift = ({ key, shiftKey }: ShortcutKeyboardEvent): string =>
  (shiftKey && SHIFTED_ALIASES[key]) || key;

/** A digit key typing something else, unless that names a shortcut itself. */
const isMaskedDigit = (event: ShortcutKeyboardEvent, key: string): boolean =>
  /^\d$/.test(key) && !SUPPORTED_KEYS.has(unshift(event).toLowerCase());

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
  // Only a shortcut naming Shift reads an alias, or `mod` `.` would match too.
  const typed = withShift ? unshift(event) : event.key;
  if (typed.toLowerCase() === key.toLowerCase()) {
    return (
      event.shiftKey === withShift || (!withShift && SHIFT_AGNOSTIC.test(key))
    );
  }
  // Option on Mac can type any character. Elsewhere, AltGr reports ctrl+alt
  // while typing one, so its physical key is not a shortcut.
  const usesCode =
    isMacOption ||
    (!event.getModifierState('AltGraph') &&
      (isForeignCharacter(event.key) || isMaskedDigit(event, key)));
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
