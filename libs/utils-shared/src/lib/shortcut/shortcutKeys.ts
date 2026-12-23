export type ShortcutPlatform = 'mac' | 'other';

export type ShortcutKeyDefinition = {
  /** What is printed on the key. */
  glyph: string;
  /** The spoken name of the key, for assistive technologies. */
  label: string;
};

type PlatformDefinitions = Record<ShortcutPlatform, ShortcutKeyDefinition>;

const everywhere = (glyph: string, label: string): PlatformDefinitions => ({
  mac: { glyph, label },
  other: { glyph, label },
});

/**
 * Keys whose glyph or spoken name is not the key itself. Letters, digits and
 * function keys are derived from their name.
 */
export const SHORTCUT_KEYS = {
  mod: {
    mac: { glyph: '⌘', label: 'Command' },
    other: { glyph: 'Ctrl', label: 'Control' },
  },
  ctrl: {
    mac: { glyph: '⌃', label: 'Control' },
    other: { glyph: 'Ctrl', label: 'Control' },
  },
  alt: {
    mac: { glyph: '⌥', label: 'Option' },
    other: { glyph: 'Alt', label: 'Alt' },
  },
  shift: {
    mac: { glyph: '⇧', label: 'Shift' },
    other: { glyph: 'Shift', label: 'Shift' },
  },
  enter: {
    mac: { glyph: '↵', label: 'Enter' },
    other: { glyph: 'Enter', label: 'Enter' },
  },
  tab: {
    mac: { glyph: '⇥', label: 'Tab' },
    other: { glyph: 'Tab', label: 'Tab' },
  },
  backspace: {
    mac: { glyph: '⌫', label: 'Delete' },
    other: { glyph: 'Backspace', label: 'Backspace' },
  },
  delete: {
    mac: { glyph: '⌦', label: 'Forward delete' },
    other: { glyph: 'Del', label: 'Delete' },
  },
  escape: everywhere('Esc', 'Escape'),
  space: everywhere('Space', 'Space'),
  up: everywhere('↑', 'Up arrow'),
  down: everywhere('↓', 'Down arrow'),
  left: everywhere('←', 'Left arrow'),
  right: everywhere('→', 'Right arrow'),
  home: everywhere('Home', 'Home'),
  end: everywhere('End', 'End'),
  pageup: everywhere('PgUp', 'Page up'),
  pagedown: everywhere('PgDn', 'Page down'),
  '+': everywhere('+', 'Plus'),
  '-': everywhere('-', 'Minus'),
  ',': everywhere(',', 'Comma'),
  '.': everywhere('.', 'Period'),
  '/': everywhere('/', 'Slash'),
  '?': everywhere('?', 'Question mark'),
} as const satisfies Record<string, PlatformDefinitions>;
