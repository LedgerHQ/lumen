import type { SHORTCUT_KEYS, ShortcutPlatform } from './shortcutKeys';

/** `mod` is Command on Mac and Control elsewhere; `ctrl` is Control everywhere. */
export type ShortcutKey = keyof typeof SHORTCUT_KEYS;

/** A single key, or the keys pressed together. */
export type Shortcut = ShortcutKey | readonly ShortcutKey[];

/** A shortcut whose keys differ between platforms beyond what `mod` covers. */
export type PlatformShortcut = Readonly<Record<ShortcutPlatform, Shortcut>>;
