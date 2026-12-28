export type ShortcutPlatform = 'mac' | 'other';

export type ShortcutKeyName =
  | 'command'
  | 'control'
  | 'option'
  | 'alt'
  | 'shift'
  | 'enter'
  | 'tab'
  | 'delete'
  | 'backspace'
  | 'forwardDelete'
  | 'escape'
  | 'space'
  | 'arrowUp'
  | 'arrowDown'
  | 'arrowLeft'
  | 'arrowRight'
  | 'home'
  | 'end'
  | 'pageUp'
  | 'pageDown'
  | 'plus'
  | 'minus'
  | 'comma'
  | 'period'
  | 'slash'
  | 'questionMark';

export type ShortcutKeyDefinition = {
  /** What is printed on the key. */
  glyph: string;
  /** Id of the spoken name, for translations. Unset when the glyph is the name. */
  name?: ShortcutKeyName;
  /** `KeyboardEvent.key` the key produces. */
  key: string;
  /** `KeyboardEvent.code`, for layouts that produce another character. Unset on modifiers. */
  code?: string;
};

type PlatformDefinitions = Record<ShortcutPlatform, ShortcutKeyDefinition>;

const everywhere = (
  definition: ShortcutKeyDefinition,
): PlatformDefinitions => ({ mac: definition, other: definition });

const letter = (char: string): PlatformDefinitions => {
  const glyph = char.toUpperCase();
  return everywhere({ glyph, key: char, code: `Key${glyph}` });
};

const digit = (char: string): PlatformDefinitions =>
  everywhere({ glyph: char, key: char, code: `Digit${char}` });

const functionKey = (glyph: string): PlatformDefinitions =>
  everywhere({ glyph, key: glyph, code: glyph });

/** A key whose event `key` and `code` are the same word. */
const special = (
  glyph: string,
  name: ShortcutKeyName,
  key: string,
): PlatformDefinitions => everywhere({ glyph, name, key, code: key });

const symbol = (
  glyph: string,
  name: ShortcutKeyName,
  code: string,
): PlatformDefinitions => everywhere({ glyph, name, key: glyph, code });

/**
 * Every supported key. Keys without a `name` are read out as their glyph.
 */
export const SHORTCUT_KEYS = {
  mod: {
    mac: { glyph: '⌘', name: 'command', key: 'Meta' },
    other: { glyph: 'Ctrl', name: 'control', key: 'Control' },
  },
  ctrl: {
    mac: { glyph: '⌃', name: 'control', key: 'Control' },
    other: { glyph: 'Ctrl', name: 'control', key: 'Control' },
  },
  alt: {
    mac: { glyph: '⌥', name: 'option', key: 'Alt' },
    other: { glyph: 'Alt', name: 'alt', key: 'Alt' },
  },
  shift: {
    mac: { glyph: '⇧', name: 'shift', key: 'Shift' },
    other: { glyph: 'Shift', name: 'shift', key: 'Shift' },
  },
  enter: {
    mac: { glyph: '↵', name: 'enter', key: 'Enter', code: 'Enter' },
    other: { glyph: 'Enter', name: 'enter', key: 'Enter', code: 'Enter' },
  },
  tab: {
    mac: { glyph: '⇥', name: 'tab', key: 'Tab', code: 'Tab' },
    other: { glyph: 'Tab', name: 'tab', key: 'Tab', code: 'Tab' },
  },
  backspace: {
    mac: { glyph: '⌫', name: 'delete', key: 'Backspace', code: 'Backspace' },
    other: {
      glyph: 'Backspace',
      name: 'backspace',
      key: 'Backspace',
      code: 'Backspace',
    },
  },
  delete: {
    mac: { glyph: '⌦', name: 'forwardDelete', key: 'Delete', code: 'Delete' },
    other: { glyph: 'Del', name: 'delete', key: 'Delete', code: 'Delete' },
  },
  escape: special('Esc', 'escape', 'Escape'),
  space: everywhere({
    glyph: 'Space',
    name: 'space',
    key: ' ',
    code: 'Space',
  }),
  up: special('↑', 'arrowUp', 'ArrowUp'),
  down: special('↓', 'arrowDown', 'ArrowDown'),
  left: special('←', 'arrowLeft', 'ArrowLeft'),
  right: special('→', 'arrowRight', 'ArrowRight'),
  home: special('Home', 'home', 'Home'),
  end: special('End', 'end', 'End'),
  pageup: special('PgUp', 'pageUp', 'PageUp'),
  pagedown: special('PgDn', 'pageDown', 'PageDown'),
  '+': symbol('+', 'plus', 'Equal'),
  '-': symbol('-', 'minus', 'Minus'),
  ',': symbol(',', 'comma', 'Comma'),
  '.': symbol('.', 'period', 'Period'),
  '/': symbol('/', 'slash', 'Slash'),
  '?': symbol('?', 'questionMark', 'Slash'),
  a: letter('a'),
  b: letter('b'),
  c: letter('c'),
  d: letter('d'),
  e: letter('e'),
  f: letter('f'),
  g: letter('g'),
  h: letter('h'),
  i: letter('i'),
  j: letter('j'),
  k: letter('k'),
  l: letter('l'),
  m: letter('m'),
  n: letter('n'),
  o: letter('o'),
  p: letter('p'),
  q: letter('q'),
  r: letter('r'),
  s: letter('s'),
  t: letter('t'),
  u: letter('u'),
  v: letter('v'),
  w: letter('w'),
  x: letter('x'),
  y: letter('y'),
  z: letter('z'),
  '0': digit('0'),
  '1': digit('1'),
  '2': digit('2'),
  '3': digit('3'),
  '4': digit('4'),
  '5': digit('5'),
  '6': digit('6'),
  '7': digit('7'),
  '8': digit('8'),
  '9': digit('9'),
  f1: functionKey('F1'),
  f2: functionKey('F2'),
  f3: functionKey('F3'),
  f4: functionKey('F4'),
  f5: functionKey('F5'),
  f6: functionKey('F6'),
  f7: functionKey('F7'),
  f8: functionKey('F8'),
  f9: functionKey('F9'),
  f10: functionKey('F10'),
  f11: functionKey('F11'),
  f12: functionKey('F12'),
} as const satisfies Record<string, PlatformDefinitions>;
