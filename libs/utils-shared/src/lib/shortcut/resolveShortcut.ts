import { SHORTCUT_KEYS } from './shortcutKeys';
import type { ShortcutKeyDefinition, ShortcutPlatform } from './shortcutKeys';
import type { PlatformShortcut, Shortcut, ShortcutKey } from './types';

/** The order each platform writes its modifiers in. */
const MODIFIER_ORDER: Record<ShortcutPlatform, readonly ShortcutKey[]> = {
  mac: ['ctrl', 'alt', 'shift', 'mod'],
  other: ['mod', 'ctrl', 'alt', 'shift'],
};

const isNamedKey = (key: ShortcutKey): key is keyof typeof SHORTCUT_KEYS =>
  key in SHORTCUT_KEYS;

const isPlatformShortcut = (
  shortcut: Shortcut | PlatformShortcut,
): shortcut is PlatformShortcut =>
  typeof shortcut === 'object' && 'mac' in shortcut;

const toKeyDefinition = (
  key: ShortcutKey,
  platform: ShortcutPlatform,
): ShortcutKeyDefinition =>
  isNamedKey(key) ? SHORTCUT_KEYS[key][platform] : { glyph: key.toUpperCase() };

/** Drops keys that print the same, like `mod` and `ctrl` outside Mac. */
const uniqueByGlyph = (
  definitions: ShortcutKeyDefinition[],
): ShortcutKeyDefinition[] => [
  ...new Map(definitions.map((key) => [key.glyph, key])).values(),
];

/**
 * Resolves a shortcut to the keys to display on a platform, modifiers first
 * and in the order that platform writes them.
 */
export const resolveShortcut = (
  shortcut: Shortcut | PlatformShortcut,
  platform: ShortcutPlatform,
): ShortcutKeyDefinition[] => {
  const keys = isPlatformShortcut(shortcut) ? shortcut[platform] : shortcut;
  const keyList: readonly ShortcutKey[] =
    typeof keys === 'string' ? [keys] : keys;
  const modifiers = MODIFIER_ORDER[platform];

  const orderedKeys = [
    ...modifiers.filter((key) => keyList.includes(key)),
    ...keyList.filter((key) => !modifiers.includes(key)),
  ];

  return uniqueByGlyph(
    orderedKeys.map((key) => toKeyDefinition(key, platform)),
  );
};
