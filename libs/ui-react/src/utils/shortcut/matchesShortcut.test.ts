import { describe, expect, it } from 'vitest';
import { matchesShortcut } from './matchesShortcut';
import type { ShortcutKeyboardEvent } from './matchesShortcut';

const press = (
  key: string,
  code: string,
  modifiers: Partial<ShortcutKeyboardEvent> = {},
): ShortcutKeyboardEvent => ({
  key,
  code,
  metaKey: false,
  ctrlKey: false,
  altKey: false,
  shiftKey: false,
  getModifierState: () => false,
  ...modifiers,
});

describe('matchesShortcut', () => {
  it('should read mod as Command on Mac and Control elsewhere', () => {
    const command = press('k', 'KeyK', { metaKey: true });
    const control = press('k', 'KeyK', { ctrlKey: true });
    expect(matchesShortcut(command, ['mod', 'k'], 'mac')).toBe(true);
    expect(matchesShortcut(command, ['mod', 'k'], 'other')).toBe(false);
    expect(matchesShortcut(control, ['mod', 'k'], 'other')).toBe(true);
    expect(matchesShortcut(control, ['mod', 'k'], 'mac')).toBe(false);
  });

  it('should reject an extra modifier', () => {
    const event = press('K', 'KeyK', { ctrlKey: true, shiftKey: true });
    expect(matchesShortcut(event, ['mod', 'k'], 'other')).toBe(false);
    expect(matchesShortcut(event, ['mod', 'shift', 'k'], 'other')).toBe(true);
  });

  it('should use the physical key when Option types another character', () => {
    const event = press('˚', 'KeyK', { altKey: true });
    expect(matchesShortcut(event, ['alt', 'k'], 'mac')).toBe(true);
  });

  it('should use the physical key when Option types an ASCII character', () => {
    const germanAt = press('@', 'KeyL', { altKey: true });
    expect(matchesShortcut(germanAt, ['alt', 'l'], 'mac')).toBe(true);
    expect(matchesShortcut(germanAt, ['alt', 'l'], 'other')).toBe(false);
  });

  it('should tell / from ? on the key they share', () => {
    const slash = press('÷', 'Slash', { altKey: true });
    const question = press('¿', 'Slash', { altKey: true, shiftKey: true });
    expect(matchesShortcut(slash, ['alt', '/'], 'mac')).toBe(true);
    expect(matchesShortcut(slash, ['alt', '?'], 'mac')).toBe(false);
    expect(matchesShortcut(question, ['alt', '?'], 'mac')).toBe(true);
    expect(matchesShortcut(question, ['alt', '/'], 'mac')).toBe(false);
  });

  it('should use the physical key on a non-Latin layout', () => {
    const event = press('л', 'KeyK', { ctrlKey: true });
    expect(matchesShortcut(event, ['mod', 'k'], 'other')).toBe(true);
  });

  it('should not use the physical key for a Latin or symbol character', () => {
    const eszett = press('ß', 'Minus', { ctrlKey: true });
    expect(matchesShortcut(eszett, ['mod', '-'], 'other')).toBe(false);
  });

  it('should not use the physical key while AltGr types', () => {
    const germanBrace = press('{', 'Digit7', {
      ctrlKey: true,
      altKey: true,
      getModifierState: () => true,
    });
    expect(matchesShortcut(germanBrace, ['mod', 'alt', '7'], 'other')).toBe(
      false,
    );
  });

  it('should follow the typed letter on another Latin layout', () => {
    const azertyA = press('a', 'KeyQ', { ctrlKey: true });
    expect(matchesShortcut(azertyA, ['mod', 'a'], 'other')).toBe(true);
    expect(matchesShortcut(azertyA, ['mod', 'q'], 'other')).toBe(false);
  });

  it('should match a digit with or without Shift on AZERTY', () => {
    const plain = press('&', 'Digit1', { ctrlKey: true });
    const shifted = press('1', 'Digit1', { ctrlKey: true, shiftKey: true });
    expect(matchesShortcut(plain, ['mod', '1'], 'other')).toBe(true);
    expect(matchesShortcut(shifted, ['mod', '1'], 'other')).toBe(true);
  });

  it('should prefer the typed symbol over the digit of its key', () => {
    const azertyMinus = press('-', 'Digit6', { ctrlKey: true });
    expect(matchesShortcut(azertyMinus, ['mod', '-'], 'other')).toBe(true);
    expect(matchesShortcut(azertyMinus, ['mod', '6'], 'other')).toBe(false);
  });

  it.each([
    ['>', 'Period', '.'],
    ['<', 'Comma', ','],
    ['_', 'Minus', '-'],
  ] as const)(
    'should match shift with a punctuation key typing %s',
    (typed, code, key) => {
      const event = press(typed, code, { ctrlKey: true, shiftKey: true });
      expect(matchesShortcut(event, ['mod', 'shift', key], 'other')).toBe(true);
      expect(matchesShortcut(event, ['mod', key], 'other')).toBe(false);
    },
  );

  it('should read _ as - wherever the key sits', () => {
    const germanMinus = press('_', 'Slash', { ctrlKey: true, shiftKey: true });
    expect(matchesShortcut(germanMinus, ['mod', 'shift', '-'], 'other')).toBe(
      true,
    );
    expect(matchesShortcut(germanMinus, ['mod', 'shift', '/'], 'other')).toBe(
      false,
    );
  });

  it('should not guess punctuation from the position of a Latin letter', () => {
    const turkish = press('Ö', 'Comma', { ctrlKey: true, shiftKey: true });
    expect(matchesShortcut(turkish, ['mod', 'shift', ','], 'other')).toBe(
      false,
    );
  });

  it('should ignore Shift for a symbol that may need it', () => {
    const event = press('?', 'Slash', { shiftKey: true });
    expect(matchesShortcut(event, '?', 'other')).toBe(true);
    expect(matchesShortcut(event, '/', 'other')).toBe(false);
  });

  it('should pick the keys of the platform when they differ', () => {
    const redo = { mac: ['mod', 'shift', 'z'], other: ['mod', 'y'] } as const;
    const event = press('y', 'KeyY', { ctrlKey: true });
    expect(matchesShortcut(event, redo, 'other')).toBe(true);
    expect(matchesShortcut(event, redo, 'mac')).toBe(false);
  });

  it('should not match without a single non-modifier key', () => {
    const event = press('k', 'KeyK');
    expect(matchesShortcut(event, ['j', 'k'], 'other')).toBe(false);
    expect(matchesShortcut(event, 'shift', 'other')).toBe(false);
  });
});
