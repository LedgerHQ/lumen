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
  name: ShortcutKeyName,
): PlatformDefinitions => ({
  mac: { glyph, name },
  other: { glyph, name },
});

/**
 * Keys that need their own glyph or spoken name. Letters, digits and function
 * keys are derived from the key itself.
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
} as const satisfies Record<string, PlatformDefinitions>;
