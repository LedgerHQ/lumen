import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { getHotkeyHandler } from './getHotkeyHandler';

describe('getHotkeyHandler', () => {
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
