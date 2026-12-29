import { describe, expect, it } from 'vitest';
import { toAriaKeyShortcuts } from './toAriaKeyShortcuts';

describe('toAriaKeyShortcuts', () => {
  it('should name the modifier of the platform', () => {
    expect(toAriaKeyShortcuts(['mod', 'k'], 'mac')).toBe('Meta+K');
    expect(toAriaKeyShortcuts(['mod', 'k'], 'other')).toBe('Control+K');
  });

  it('should spell out Space and Plus', () => {
    expect(toAriaKeyShortcuts(['shift', 'space'], 'other')).toBe('Shift+Space');
    expect(toAriaKeyShortcuts(['mod', '+'], 'other')).toBe('Control+Plus');
  });

  it('should name special keys and list Control once', () => {
    expect(toAriaKeyShortcuts(['mod', 'ctrl', 'up'], 'other')).toBe(
      'Control+ArrowUp',
    );
  });
});
