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
};

type PlatformDefinitions = Record<ShortcutPlatform, ShortcutKeyDefinition>;

const everywhere = (
  glyph: string,
  name?: ShortcutKeyName,
): PlatformDefinitions => ({
  mac: { glyph, name },
  other: { glyph, name },
});

/**
 * Every supported key. Keys without a `name` are read out as their glyph.
 */
export const SHORTCUT_KEYS = {
  mod: {
    mac: { glyph: '⌘', name: 'command' },
    other: { glyph: 'Ctrl', name: 'control' },
  },
  ctrl: {
    mac: { glyph: '⌃', name: 'control' },
    other: { glyph: 'Ctrl', name: 'control' },
  },
  alt: {
    mac: { glyph: '⌥', name: 'option' },
    other: { glyph: 'Alt', name: 'alt' },
  },
  shift: {
    mac: { glyph: '⇧', name: 'shift' },
    other: { glyph: 'Shift', name: 'shift' },
  },
  enter: {
    mac: { glyph: '↵', name: 'enter' },
    other: { glyph: 'Enter', name: 'enter' },
  },
  tab: {
    mac: { glyph: '⇥', name: 'tab' },
    other: { glyph: 'Tab', name: 'tab' },
  },
  backspace: {
    mac: { glyph: '⌫', name: 'delete' },
    other: { glyph: 'Backspace', name: 'backspace' },
  },
  delete: {
    mac: { glyph: '⌦', name: 'forwardDelete' },
    other: { glyph: 'Del', name: 'delete' },
  },
  escape: everywhere('Esc', 'escape'),
  space: everywhere('Space', 'space'),
  up: everywhere('↑', 'arrowUp'),
  down: everywhere('↓', 'arrowDown'),
  left: everywhere('←', 'arrowLeft'),
  right: everywhere('→', 'arrowRight'),
  home: everywhere('Home', 'home'),
  end: everywhere('End', 'end'),
  pageup: everywhere('PgUp', 'pageUp'),
  pagedown: everywhere('PgDn', 'pageDown'),
  '+': everywhere('+', 'plus'),
  '-': everywhere('-', 'minus'),
  ',': everywhere(',', 'comma'),
  '.': everywhere('.', 'period'),
  '/': everywhere('/', 'slash'),
  '?': everywhere('?', 'questionMark'),
  a: everywhere('A'),
  b: everywhere('B'),
  c: everywhere('C'),
  d: everywhere('D'),
  e: everywhere('E'),
  f: everywhere('F'),
  g: everywhere('G'),
  h: everywhere('H'),
  i: everywhere('I'),
  j: everywhere('J'),
  k: everywhere('K'),
  l: everywhere('L'),
  m: everywhere('M'),
  n: everywhere('N'),
  o: everywhere('O'),
  p: everywhere('P'),
  q: everywhere('Q'),
  r: everywhere('R'),
  s: everywhere('S'),
  t: everywhere('T'),
  u: everywhere('U'),
  v: everywhere('V'),
  w: everywhere('W'),
  x: everywhere('X'),
  y: everywhere('Y'),
  z: everywhere('Z'),
  '0': everywhere('0'),
  '1': everywhere('1'),
  '2': everywhere('2'),
  '3': everywhere('3'),
  '4': everywhere('4'),
  '5': everywhere('5'),
  '6': everywhere('6'),
  '7': everywhere('7'),
  '8': everywhere('8'),
  '9': everywhere('9'),
  f1: everywhere('F1'),
  f2: everywhere('F2'),
  f3: everywhere('F3'),
  f4: everywhere('F4'),
  f5: everywhere('F5'),
  f6: everywhere('F6'),
  f7: everywhere('F7'),
  f8: everywhere('F8'),
  f9: everywhere('F9'),
  f10: everywhere('F10'),
  f11: everywhere('F11'),
  f12: everywhere('F12'),
} as const satisfies Record<string, PlatformDefinitions>;
