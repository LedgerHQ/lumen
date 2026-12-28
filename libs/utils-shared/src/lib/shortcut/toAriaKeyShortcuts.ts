import { getShortcutKeys } from './resolveShortcut';
import { SHORTCUT_KEYS } from './shortcutKeys';
import type { ShortcutPlatform } from './shortcutKeys';
import type { PlatformShortcut, Shortcut } from './types';

/** `aria-keyshortcuts` spells out the keys it uses as separators. */
const ARIA_NAMES: Record<string, string> = { ' ': 'Space', '+': 'Plus' };

const toAriaName = (key: string): string =>
  ARIA_NAMES[key] ?? (key.length === 1 ? key.toUpperCase() : key);

/** Formats a shortcut as an `aria-keyshortcuts` value, such as `Meta+K`. */
export const toAriaKeyShortcuts = (
  shortcut: Shortcut | PlatformShortcut,
  platform: ShortcutPlatform,
): string => {
  const names = getShortcutKeys(shortcut, platform).map((key) =>
    toAriaName(SHORTCUT_KEYS[key][platform].key),
  );
  return [...new Set(names)].join('+');
};
