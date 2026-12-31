import { SHORTCUT_KEYS } from './shortcutKeys';
import type { ShortcutKeyDefinition, ShortcutPlatform } from './shortcutKeys';
import type { PlatformShortcut, Shortcut, ShortcutKey } from './types';

/** The order each platform writes its modifiers in. */
const MODIFIER_ORDER: Record<ShortcutPlatform, readonly ShortcutKey[]> = {
  mac: ['ctrl', 'alt', 'shift', 'mod'],
  other: ['mod', 'ctrl', 'alt', 'shift'],
};

const isPlatformShortcut = (
  shortcut: Shortcut | PlatformShortcut,
): shortcut is PlatformShortcut =>
  typeof shortcut === 'object' && 'mac' in shortcut;

const toKeyDefinition = (
  key: ShortcutKey,
  platform: ShortcutPlatform,
): ShortcutKeyDefinition => SHORTCUT_KEYS[key][platform];

/** Drops keys that print the same, like `mod` and `ctrl` outside Mac. */
const uniqueByGlyph = (
  definitions: ShortcutKeyDefinition[],
): ShortcutKeyDefinition[] => [
  ...new Map(definitions.map((key) => [key.glyph, key])).values(),
];

/** The keys of a shortcut on a platform, modifiers first. */
export const getShortcutKeys = (
  shortcut: Shortcut | PlatformShortcut,
  platform: ShortcutPlatform,
): ShortcutKey[] => {
  const keys = isPlatformShortcut(shortcut) ? shortcut[platform] : shortcut;
  const keyList: readonly ShortcutKey[] =
    typeof keys === 'string' ? [keys] : keys;
  const modifiers = MODIFIER_ORDER[platform];

  return [
    ...modifiers.filter((key) => keyList.includes(key)),
    ...keyList.filter((key) => !modifiers.includes(key)),
  ];
};

/**
 * Resolves a shortcut to the keys to display on a platform, modifiers first
 * and in the order that platform writes them.
 */
export const resolveShortcut = (
  shortcut: Shortcut | PlatformShortcut,
  platform: ShortcutPlatform,
): ShortcutKeyDefinition[] =>
  uniqueByGlyph(
    getShortcutKeys(shortcut, platform).map((key) =>
      toKeyDefinition(key, platform),
    ),
  );
