import type { SHORTCUT_KEYS, ShortcutPlatform } from './shortcutKeys';

type Letter =
  | 'a'
  | 'b'
  | 'c'
  | 'd'
  | 'e'
  | 'f'
  | 'g'
  | 'h'
  | 'i'
  | 'j'
  | 'k'
  | 'l'
  | 'm'
  | 'n'
  | 'o'
  | 'p'
  | 'q'
  | 'r'
  | 's'
  | 't'
  | 'u'
  | 'v'
  | 'w'
  | 'x'
  | 'y'
  | 'z';

type Digit = '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9';

type FunctionKey = `f${Exclude<Digit, '0'> | '10' | '11' | '12'}`;

/** `mod` is Command on Mac and Control elsewhere; `ctrl` is Control everywhere. */
export type ShortcutKey =
  | keyof typeof SHORTCUT_KEYS
  | Letter
  | Digit
  | FunctionKey;

/** A single key, or the keys pressed together. */
export type Shortcut = ShortcutKey | readonly ShortcutKey[];

/** A shortcut whose keys differ between platforms beyond what `mod` covers. */
export type PlatformShortcut = Readonly<Record<ShortcutPlatform, Shortcut>>;
