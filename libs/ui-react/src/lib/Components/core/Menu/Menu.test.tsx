import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { createRef } from 'react';
import { describe, it, expect, vi } from 'vitest';
import {
  Menu,
  MenuTrigger,
  MenuContent,
  MenuItem,
  MenuLinkItem,
  MenuCheckboxItem,
  MenuSwitchItem,
  MenuRadioGroup,
  MenuRadioItem,
  createMenuRadioGroup,
} from './Menu';

const openMenu = (trigger: HTMLElement) => {
  fireEvent.mouseDown(trigger);
  fireEvent.click(trigger);
};

describe('Menu', () => {
  it('renders trigger element', () => {
    render(
      <Menu>
        <MenuTrigger render={<button type='button'>Open Menu</button>} />
        <MenuContent>
          <MenuItem>Item 1</MenuItem>
        </MenuContent>
      </Menu>,
    );

    expect(screen.getByText('Open Menu')).toBeInTheDocument();
  });

  it('opens menu on trigger click', async () => {
    render(
      <Menu>
        <MenuTrigger render={<button type='button'>Open Menu</button>} />
        <MenuContent>
          <MenuItem>Item 1</MenuItem>
        </MenuContent>
      </Menu>,
    );

    openMenu(screen.getByRole('button', { name: 'Open Menu' }));

    await waitFor(() => {
      expect(screen.getByText('Item 1')).toBeInTheDocument();
    });
  });

  it('opens menu when trigger uses render prop', async () => {
    render(
      <Menu>
        <MenuTrigger render={<button type='button'>Custom trigger</button>} />
        <MenuContent>
          <MenuItem>Item 1</MenuItem>
        </MenuContent>
      </Menu>,
    );

    openMenu(screen.getByRole('button', { name: 'Custom trigger' }));

    await waitFor(() => {
      expect(screen.getByText('Item 1')).toBeInTheDocument();
    });
  });

  it('calls onClick when menu item is clicked', async () => {
    const onClick = vi.fn();

    render(
      <Menu>
        <MenuTrigger render={<button type='button'>Open Menu</button>} />
        <MenuContent>
          <MenuItem onClick={onClick}>Item 1</MenuItem>
        </MenuContent>
      </Menu>,
    );

    openMenu(screen.getByRole('button', { name: 'Open Menu' }));
    await waitFor(() => {
      expect(screen.getByText('Item 1')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByText('Item 1'));

    expect(onClick).toHaveBeenCalled();
  });

  it('handles checkbox items', async () => {
    const onCheckedChange = vi.fn();

    render(
      <Menu>
        <MenuTrigger render={<button type='button'>Open Menu</button>} />
        <MenuContent>
          <MenuCheckboxItem checked={false} onCheckedChange={onCheckedChange}>
            Checkbox Item
          </MenuCheckboxItem>
        </MenuContent>
      </Menu>,
    );

    openMenu(screen.getByRole('button', { name: 'Open Menu' }));
    await waitFor(() => {
      expect(screen.getByText('Checkbox Item')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByText('Checkbox Item'));

    expect(onCheckedChange).toHaveBeenCalledWith(true, expect.any(Object));
  });

  it('handles controlled switch items', async () => {
    const onCheckedChange = vi.fn();

    render(
      <Menu>
        <MenuTrigger render={<button type='button'>Open Menu</button>} />
        <MenuContent>
          <MenuSwitchItem checked={false} onCheckedChange={onCheckedChange}>
            Switch Item
          </MenuSwitchItem>
        </MenuContent>
      </Menu>,
    );

    openMenu(screen.getByRole('button', { name: 'Open Menu' }));
    await waitFor(() => {
      expect(screen.getByText('Switch Item')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByText('Switch Item'));

    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  it('toggles uncontrolled switch items on click', async () => {
    render(
      <Menu>
        <MenuTrigger render={<button type='button'>Open Menu</button>} />
        <MenuContent>
          <MenuSwitchItem defaultChecked={false}>Switch Item</MenuSwitchItem>
        </MenuContent>
      </Menu>,
    );

    openMenu(screen.getByRole('button', { name: 'Open Menu' }));
    await waitFor(() => {
      expect(screen.getByText('Switch Item')).toBeInTheDocument();
    });

    expect(screen.getByText('Switch Item')).toHaveAttribute('data-unchecked');

    fireEvent.click(screen.getByText('Switch Item'));

    await waitFor(() => {
      expect(screen.getByText('Switch Item')).toHaveAttribute('data-checked');
    });
  });

  it('does not toggle disabled switch items', async () => {
    const onCheckedChange = vi.fn();

    render(
      <Menu>
        <MenuTrigger render={<button type='button'>Open Menu</button>} />
        <MenuContent>
          <MenuSwitchItem
            disabled
            defaultChecked={false}
            onCheckedChange={onCheckedChange}
          >
            Switch Item
          </MenuSwitchItem>
        </MenuContent>
      </Menu>,
    );

    openMenu(screen.getByRole('button', { name: 'Open Menu' }));
    await waitFor(() => {
      expect(screen.getByText('Switch Item')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByText('Switch Item'));

    expect(onCheckedChange).not.toHaveBeenCalled();
  });

  it('handles radio items', async () => {
    const onValueChange = vi.fn();

    render(
      <Menu>
        <MenuTrigger render={<button type='button'>Open Menu</button>} />
        <MenuContent>
          <MenuRadioGroup value='option1' onValueChange={onValueChange}>
            <MenuRadioItem value='option1'>Option 1</MenuRadioItem>
            <MenuRadioItem value='option2'>Option 2</MenuRadioItem>
          </MenuRadioGroup>
        </MenuContent>
      </Menu>,
    );

    openMenu(screen.getByRole('button', { name: 'Open Menu' }));
    await waitFor(() => {
      expect(screen.getByText('Option 2')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByText('Option 2'));

    expect(onValueChange).toHaveBeenCalledWith('option2');
  });

  it('disables menu items when disabled prop is true', async () => {
    render(
      <Menu>
        <MenuTrigger render={<button type='button'>Open Menu</button>} />
        <MenuContent>
          <MenuItem disabled>Disabled Item</MenuItem>
        </MenuContent>
      </Menu>,
    );

    openMenu(screen.getByRole('button', { name: 'Open Menu' }));
    await waitFor(() => {
      expect(screen.getByText('Disabled Item')).toBeInTheDocument();
    });

    expect(screen.getByText('Disabled Item')).toHaveAttribute('data-disabled');
  });

  describe('createMenuRadioGroup', () => {
    it('returns typed radio components that render and select', async () => {
      const { MenuRadioGroup: TypedGroup, MenuRadioItem: TypedItem } =
        createMenuRadioGroup<'option1' | 'option2'>();
      const onValueChange = vi.fn();

      render(
        <Menu>
          <MenuTrigger render={<button type='button'>Open Menu</button>} />
          <MenuContent>
            <TypedGroup value='option1' onValueChange={onValueChange}>
              <TypedItem value='option1'>Option 1</TypedItem>
              <TypedItem value='option2'>Option 2</TypedItem>
            </TypedGroup>
          </MenuContent>
        </Menu>,
      );

      openMenu(screen.getByRole('button', { name: 'Open Menu' }));
      await waitFor(() => {
        expect(screen.getByText('Option 2')).toBeInTheDocument();
      });

      fireEvent.click(screen.getByText('Option 2'));

      expect(onValueChange).toHaveBeenCalledWith('option2');
    });
  });

  it('renders an item as the given element', async () => {
    render(
      <Menu>
        <MenuTrigger render={<button type='button'>Open Menu</button>} />
        <MenuContent>
          <MenuItem render={<a href='/settings' />}>Settings</MenuItem>
        </MenuContent>
      </Menu>,
    );

    openMenu(screen.getByRole('button', { name: 'Open Menu' }));

    await waitFor(() => {
      expect(
        screen.getByRole('menuitem', { name: 'Settings' }),
      ).toHaveAttribute('href', '/settings');
    });
  });
});

describe('Menu prop forwarding', () => {
  it('forwards ref and element props to MenuContent and keeps clicks inside', () => {
    const ref = createRef<HTMLDivElement>();
    const onOutsideClick = vi.fn();

    render(
      <div onClick={onOutsideClick}>
        <Menu open>
          <MenuTrigger render={<button type='button'>Open Menu</button>} />
          <MenuContent ref={ref} data-testid='content'>
            <MenuItem>Item 1</MenuItem>
          </MenuContent>
        </Menu>
      </div>,
    );

    const content = screen.getByTestId('content');
    expect(ref.current).toBe(content);

    fireEvent.click(content);
    expect(onOutsideClick).not.toHaveBeenCalled();
  });

  it('renders MenuItem through the render prop', () => {
    render(
      <Menu open>
        <MenuTrigger render={<button type='button'>Open Menu</button>} />
        <MenuContent>
          <MenuItem render={<section data-custom='' />}>Item 1</MenuItem>
        </MenuContent>
      </Menu>,
    );

    const item = screen.getByRole('menuitem', { name: 'Item 1' });
    expect(item.tagName).toBe('SECTION');
    expect(item).toHaveAttribute('data-custom');
  });
});

describe('MenuLinkItem', () => {
  it('renders a menu item that is a real link', async () => {
    render(
      <Menu>
        <MenuTrigger render={<button type='button'>Open Menu</button>} />
        <MenuContent>
          <MenuLinkItem href='/settings'>Settings</MenuLinkItem>
        </MenuContent>
      </Menu>,
    );

    openMenu(screen.getByRole('button', { name: 'Open Menu' }));

    const item = await screen.findByRole('menuitem', { name: 'Settings' });
    expect(item.tagName).toBe('A');
    expect(item).toHaveAttribute('href', '/settings');
  });

  it('closes the menu on click by default', async () => {
    render(
      <Menu>
        <MenuTrigger render={<button type='button'>Open Menu</button>} />
        <MenuContent>
          <MenuLinkItem href='#settings'>Settings</MenuLinkItem>
        </MenuContent>
      </Menu>,
    );

    openMenu(screen.getByRole('button', { name: 'Open Menu' }));
    fireEvent.click(await screen.findByRole('menuitem', { name: 'Settings' }));

    await waitFor(() => {
      expect(
        screen.queryByRole('menuitem', { name: 'Settings' }),
      ).not.toBeInTheDocument();
    });
  });

  it('renders through the render prop', async () => {
    render(
      <Menu>
        <MenuTrigger render={<button type='button'>Open Menu</button>} />
        <MenuContent>
          <MenuLinkItem render={<a href='/routed' data-router='' />}>
            Routed
          </MenuLinkItem>
        </MenuContent>
      </Menu>,
    );

    openMenu(screen.getByRole('button', { name: 'Open Menu' }));

    const item = await screen.findByRole('menuitem', { name: 'Routed' });
    expect(item).toHaveAttribute('href', '/routed');
    expect(item).toHaveAttribute('data-router');
  });
});
