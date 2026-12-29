import { describe, expect, it } from 'vitest';
import { resolveShortcut } from './resolveShortcut';
import type { ShortcutPlatform } from './shortcutKeys';
import type { PlatformShortcut, Shortcut } from './types';

const glyphs = (
  shortcut: Shortcut | PlatformShortcut,
  platform: ShortcutPlatform,
): string[] => resolveShortcut(shortcut, platform).map(({ glyph }) => glyph);

describe('resolveShortcut', () => {
  it('should resolve mod to Command on Mac and Control elsewhere', () => {
    expect(resolveShortcut('mod', 'mac')).toMatchObject([
      { glyph: '⌘', name: 'command' },
    ]);
    expect(resolveShortcut('mod', 'other')).toMatchObject([
      { glyph: 'Ctrl', name: 'control' },
    ]);
  });

  it('should keep ctrl as Control on Mac', () => {
    expect(resolveShortcut('ctrl', 'mac')).toMatchObject([
      { glyph: '⌃', name: 'control' },
    ]);
  });

  it('should print letters and function keys in uppercase', () => {
    expect(glyphs(['mod', 'k'], 'other')).toEqual(['Ctrl', 'K']);
    expect(glyphs(['alt', 'f4'], 'other')).toEqual(['Alt', 'F4']);
  });

  it('should leave letters without a name to translate', () => {
    expect(resolveShortcut('k', 'mac')).toMatchObject([{ glyph: 'K' }]);
  });

  it('should name punctuation keys for assistive technologies', () => {
    expect(resolveShortcut('/', 'mac')).toMatchObject([
      { glyph: '/', name: 'slash' },
    ]);
  });

  it('should order modifiers the way each platform writes them', () => {
    const shortcut = ['mod', 'shift', 'alt', 'z'] as const;
    expect(glyphs(shortcut, 'mac')).toEqual(['⌥', '⇧', '⌘', 'Z']);
    expect(glyphs(shortcut, 'other')).toEqual(['Ctrl', 'Alt', 'Shift', 'Z']);
  });

  it('should move modifiers before the other keys', () => {
    expect(glyphs(['k', 'mod'], 'mac')).toEqual(['⌘', 'K']);
  });

  it('should show Control once when mod and ctrl are both Control', () => {
    const shortcut = ['mod', 'ctrl', 'q'] as const;
    expect(glyphs(shortcut, 'other')).toEqual(['Ctrl', 'Q']);
    expect(glyphs(shortcut, 'mac')).toEqual(['⌃', '⌘', 'Q']);
  });

  it('should pick the keys of the platform when they differ', () => {
    const redo = { mac: ['shift', 'mod', 'z'], other: ['mod', 'y'] } as const;
    expect(glyphs(redo, 'mac')).toEqual(['⇧', '⌘', 'Z']);
    expect(glyphs(redo, 'other')).toEqual(['Ctrl', 'Y']);
  });
});
