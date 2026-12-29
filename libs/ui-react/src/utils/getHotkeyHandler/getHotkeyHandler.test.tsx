import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { getHotkeyHandler } from './getHotkeyHandler';

describe('getHotkeyHandler', () => {
  it('should cancel the event for a composed React handler', () => {
    let defaultPrevented = false;
    const onKeyDown = getHotkeyHandler([['right', vi.fn()]]);
    render(
      <input
        onKeyDown={(event) => {
          onKeyDown(event);
          defaultPrevented = event.defaultPrevented;
        }}
      />,
    );
    fireEvent.keyDown(screen.getByRole('textbox'), { key: 'ArrowRight' });
    expect(defaultPrevented).toBe(true);
  });

  it('should listen on the element, including a text field', () => {
    const submit = vi.fn();
    render(
      <input onKeyDown={getHotkeyHandler([[['mod', 'enter'], submit]])} />,
    );

    fireEvent.keyDown(document, { key: 'Enter', ctrlKey: true });
    expect(submit).not.toHaveBeenCalled();

    fireEvent.keyDown(screen.getByRole('textbox'), {
      key: 'Enter',
      ctrlKey: true,
    });
    expect(submit).toHaveBeenCalledOnce();
  });
});
