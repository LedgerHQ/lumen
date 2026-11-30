import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import '@testing-library/jest-dom';

import {
  Home,
  HomeFill,
  Wallet,
  SettingsAlt,
  SettingsAlt2,
} from '../../symbols';
import {
  SideBar,
  SideBarLeading,
  SideBarTrailing,
  SideBarItem,
  SideBarCollapseToggle,
  createSideBar,
} from './SideBar';

describe('SideBar Component', () => {
  describe('Basic Rendering', () => {
    it('should render correctly with composite API', () => {
      render(
        <SideBar>
          <SideBarLeading>
            <SideBarItem
              value='home'
              icon={Home}
              activeIcon={HomeFill}
              label='Home'
            />
          </SideBarLeading>
          <SideBarTrailing>
            <SideBarItem
              value='settings'
              icon={SettingsAlt}
              activeIcon={SettingsAlt2}
              label='Settings'
            />
          </SideBarTrailing>
        </SideBar>,
      );

      const navElement = screen.getByRole('navigation');
      expect(navElement).toBeInTheDocument();
      expect(navElement).toHaveAttribute(
        'aria-label',
        'components.sideBar.navigationAriaLabel',
      );
    });

    it('should render all items', () => {
      render(
        <SideBar>
          <SideBarLeading>
            <SideBarItem
              value='home'
              icon={Home}
              activeIcon={HomeFill}
              label='Home'
            />
            <SideBarItem
              value='wallet'
              icon={Wallet}
              activeIcon={Wallet}
              label='Wallet'
            />
          </SideBarLeading>
          <SideBarTrailing>
            <SideBarItem
              value='settings'
              icon={SettingsAlt}
              activeIcon={SettingsAlt2}
              label='Settings'
            />
          </SideBarTrailing>
        </SideBar>,
      );

      expect(screen.getByText('Home')).toBeInTheDocument();
      expect(screen.getByText('Wallet')).toBeInTheDocument();
      expect(screen.getByText('Settings')).toBeInTheDocument();
    });

    it('should render collapse toggle in footer', () => {
      render(
        <SideBar>
          <SideBarLeading>
            <SideBarItem
              value='home'
              icon={Home}
              activeIcon={HomeFill}
              label='Home'
            />
          </SideBarLeading>
          <SideBarTrailing>
            <SideBarCollapseToggle data-testid='sidebar-collapse' />
          </SideBarTrailing>
        </SideBar>,
      );

      expect(screen.getByTestId('sidebar-collapse')).toBeInTheDocument();
    });

    it('should render SideBarCollapseToggle in trailing section', () => {
      render(
        <SideBar>
          <SideBarLeading>
            <SideBarItem
              value='home'
              icon={Home}
              activeIcon={HomeFill}
              label='Home'
            />
          </SideBarLeading>
          <SideBarTrailing data-testid='sidebar-trailing'>
            <SideBarCollapseToggle />
          </SideBarTrailing>
        </SideBar>,
      );

      expect(screen.getByTestId('sidebar-trailing')).toBeInTheDocument();
    });

    it('should have SideBarTrailing with mt-auto to push to bottom', () => {
      render(
        <SideBar>
          <SideBarLeading>
            <SideBarItem
              value='home'
              icon={Home}
              activeIcon={HomeFill}
              label='Home'
            />
          </SideBarLeading>
          <SideBarTrailing data-testid='sidebar-trailing'>
            <SideBarItem
              value='settings'
              icon={SettingsAlt}
              activeIcon={SettingsAlt2}
              label='Settings'
            />
            <SideBarCollapseToggle />
          </SideBarTrailing>
        </SideBar>,
      );

      expect(screen.getByTestId('sidebar-trailing')).toHaveClass('mt-auto');
    });
  });

  describe('Collapsed State', () => {
    it('should start expanded by default', () => {
      render(
        <SideBar>
          <SideBarLeading>
            <SideBarItem
              value='home'
              icon={Home}
              activeIcon={HomeFill}
              label='Home'
            />
          </SideBarLeading>
        </SideBar>,
      );

      const navElement = screen.getByRole('navigation');
      expect(navElement).toHaveClass('w-208');
    });

    it('should start collapsed when defaultCollapsed is true', () => {
      render(
        <SideBar defaultCollapsed={true}>
          <SideBarLeading>
            <SideBarItem
              value='home'
              icon={Home}
              activeIcon={HomeFill}
              label='Home'
            />
          </SideBarLeading>
        </SideBar>,
      );

      const navElement = screen.getByRole('navigation');
      expect(navElement).toHaveClass('w-[76px]');
    });

    it('should toggle collapsed state when collapse button is clicked', () => {
      render(
        <SideBar>
          <SideBarLeading>
            <SideBarItem
              value='home'
              icon={Home}
              activeIcon={HomeFill}
              label='Home'
            />
          </SideBarLeading>
          <SideBarTrailing>
            <SideBarCollapseToggle data-testid='sidebar-collapse' />
          </SideBarTrailing>
        </SideBar>,
      );

      const navElement = screen.getByRole('navigation');
      expect(navElement).toHaveClass('w-208');

      const collapseButton = screen.getByTestId('sidebar-collapse');
      fireEvent.click(collapseButton);

      expect(navElement).toHaveClass('w-[76px]');
    });

    it('should call onCollapsedChange when state changes', () => {
      const handleCollapsedChange = vi.fn();
      render(
        <SideBar onCollapsedChange={handleCollapsedChange}>
          <SideBarLeading>
            <SideBarItem
              value='home'
              icon={Home}
              activeIcon={HomeFill}
              label='Home'
            />
          </SideBarLeading>
          <SideBarTrailing>
            <SideBarCollapseToggle data-testid='sidebar-collapse' />
          </SideBarTrailing>
        </SideBar>,
      );

      const collapseButton = screen.getByTestId('sidebar-collapse');
      fireEvent.click(collapseButton);

      expect(handleCollapsedChange).toHaveBeenCalledWith(true);
    });

    it('should respect controlled collapsed state', () => {
      const { rerender } = render(
        <SideBar collapsed={false}>
          <SideBarLeading>
            <SideBarItem
              value='home'
              icon={Home}
              activeIcon={HomeFill}
              label='Home'
            />
          </SideBarLeading>
        </SideBar>,
      );

      const navElement = screen.getByRole('navigation');
      expect(navElement).toHaveClass('w-208');

      rerender(
        <SideBar collapsed={true}>
          <SideBarLeading>
            <SideBarItem
              value='home'
              icon={Home}
              activeIcon={HomeFill}
              label='Home'
            />
          </SideBarLeading>
        </SideBar>,
      );

      expect(navElement).toHaveClass('w-[76px]');
    });
  });

  describe('SideBarItem', () => {
    it('should call onActiveChange when clicked', () => {
      const handleActiveChange = vi.fn();
      render(
        <SideBar onActiveChange={handleActiveChange}>
          <SideBarLeading>
            <SideBarItem
              value='home'
              icon={Home}
              activeIcon={HomeFill}
              label='Home'
            />
          </SideBarLeading>
        </SideBar>,
      );

      const homeButton = screen.getByText('Home').closest('button');
      fireEvent.click(homeButton!);

      expect(handleActiveChange).toHaveBeenCalledWith('home');
    });

    it('should have active styling when active', () => {
      render(
        <SideBar active='home'>
          <SideBarLeading>
            <SideBarItem
              value='home'
              icon={Home}
              activeIcon={HomeFill}
              label='Home'
            />
            <SideBarItem
              value='wallet'
              icon={Wallet}
              activeIcon={Wallet}
              label='Wallet'
            />
          </SideBarLeading>
        </SideBar>,
      );

      const homeButton = screen.getByText('Home').closest('button');
      const walletButton = screen.getByText('Wallet').closest('button');

      expect(homeButton).toHaveClass('bg-muted-transparent');
      expect(walletButton).toHaveClass('bg-base-transparent');
    });

    it('should use activeIcon when active', () => {
      const { container } = render(
        <SideBar active='home'>
          <SideBarLeading>
            <SideBarItem
              value='home'
              icon={Home}
              activeIcon={HomeFill}
              label='Home'
            />
          </SideBarLeading>
        </SideBar>,
      );

      // Check that the SVG element is rendered (activeIcon should be used)
      const svgElement = container.querySelector('svg');
      expect(svgElement).toBeInTheDocument();
    });

    it('should render icon only when label is omitted', () => {
      render(
        <SideBar>
          <SideBarLeading>
            <SideBarItem
              value='home'
              icon={Home}
              activeIcon={HomeFill}
              tooltipContent='Home'
            />
          </SideBarLeading>
        </SideBar>,
      );

      const buttons = screen.getAllByRole('button');
      expect(buttons).toHaveLength(1);
      expect(screen.queryByText('Home')).not.toBeInTheDocument();
    });

    it('should be disabled when disabled prop is true', () => {
      render(
        <SideBar>
          <SideBarLeading>
            <SideBarItem
              value='home'
              icon={Home}
              activeIcon={HomeFill}
              label='Home'
              disabled
            />
          </SideBarLeading>
        </SideBar>,
      );

      const homeButton = screen.getByText('Home').closest('button');
      expect(homeButton).toBeDisabled();
      expect(homeButton).toHaveClass('text-disabled');
    });

    it('should not call onActiveChange when disabled', () => {
      const handleActiveChange = vi.fn();
      render(
        <SideBar onActiveChange={handleActiveChange}>
          <SideBarLeading>
            <SideBarItem
              value='home'
              icon={Home}
              activeIcon={HomeFill}
              label='Home'
              disabled
            />
          </SideBarLeading>
        </SideBar>,
      );

      const homeButton = screen.getByText('Home').closest('button');
      fireEvent.click(homeButton!);

      expect(handleActiveChange).not.toHaveBeenCalled();
    });
  });

  describe('Custom Styling', () => {
    it('should apply custom className to SideBar', () => {
      const customClass = 'custom-sidebar-class';
      render(
        <SideBar className={customClass}>
          <SideBarLeading>
            <SideBarItem
              value='home'
              icon={Home}
              activeIcon={HomeFill}
              label='Home'
            />
          </SideBarLeading>
        </SideBar>,
      );

      const navElement = screen.getByRole('navigation');
      expect(navElement).toHaveClass(customClass);
    });

    it('should apply custom className to SideBarItem', () => {
      const customClass = 'custom-item-class';
      render(
        <SideBar>
          <SideBarLeading>
            <SideBarItem
              value='home'
              icon={Home}
              activeIcon={HomeFill}
              label='Home'
              className={customClass}
            />
          </SideBarLeading>
        </SideBar>,
      );

      const homeButton = screen.getByText('Home').closest('button');
      expect(homeButton).toHaveClass(customClass);
    });
  });

  describe('Accessibility', () => {
    it('should have correct aria-label on navigation', () => {
      render(
        <SideBar>
          <SideBarLeading>
            <SideBarItem
              value='home'
              icon={Home}
              activeIcon={HomeFill}
              label='Home'
            />
          </SideBarLeading>
        </SideBar>,
      );

      const navElement = screen.getByRole('navigation');
      expect(navElement).toHaveAttribute(
        'aria-label',
        'components.sideBar.navigationAriaLabel',
      );
    });

    it('should have correct aria-label on collapse toggle', () => {
      render(
        <SideBar>
          <SideBarLeading>
            <SideBarItem
              value='home'
              icon={Home}
              activeIcon={HomeFill}
              label='Home'
            />
          </SideBarLeading>
          <SideBarTrailing>
            <SideBarCollapseToggle data-testid='sidebar-collapse' />
          </SideBarTrailing>
        </SideBar>,
      );

      const collapseToggle = screen.getByTestId('sidebar-collapse');
      expect(collapseToggle).toBeInTheDocument();
      expect(collapseToggle).toHaveAttribute(
        'aria-label',
        'components.sideBar.collapseAriaLabel',
      );
    });

    it('should update collapse toggle aria-label when collapsed', () => {
      render(
        <SideBar defaultCollapsed={true}>
          <SideBarLeading>
            <SideBarItem
              value='home'
              icon={Home}
              activeIcon={HomeFill}
              label='Home'
            />
          </SideBarLeading>
          <SideBarTrailing>
            <SideBarCollapseToggle />
          </SideBarTrailing>
        </SideBar>,
      );

      expect(
        screen.getByLabelText('components.sideBar.expandAriaLabel'),
      ).toBeInTheDocument();
    });

    it('should support keyboard navigation on items', () => {
      render(
        <SideBar>
          <SideBarLeading>
            <SideBarItem
              value='home'
              icon={Home}
              activeIcon={HomeFill}
              label='Home'
            />
          </SideBarLeading>
        </SideBar>,
      );

      const homeButton = screen.getByText('Home').closest('button');
      homeButton?.focus();
      expect(document.activeElement).toBe(homeButton);
    });

    it('should have aria-current on active item', () => {
      render(
        <SideBar active='home'>
          <SideBarLeading>
            <SideBarItem
              value='home'
              icon={Home}
              activeIcon={HomeFill}
              label='Home'
            />
            <SideBarItem
              value='wallet'
              icon={Wallet}
              activeIcon={Wallet}
              label='Wallet'
            />
          </SideBarLeading>
        </SideBar>,
      );

      const homeButton = screen.getByText('Home').closest('button');
      const walletButton = screen.getByText('Wallet').closest('button');

      expect(homeButton).toHaveAttribute('aria-current', 'page');
      expect(walletButton).not.toHaveAttribute('aria-current');
    });
  });

  describe('Active State', () => {
    it('should call onActiveChange when item is clicked', () => {
      const handleActiveChange = vi.fn();
      render(
        <SideBar active='home' onActiveChange={handleActiveChange}>
          <SideBarLeading>
            <SideBarItem
              value='home'
              icon={Home}
              activeIcon={HomeFill}
              label='Home'
            />
            <SideBarItem
              value='wallet'
              icon={Wallet}
              activeIcon={Wallet}
              label='Wallet'
            />
          </SideBarLeading>
        </SideBar>,
      );

      const walletButton = screen.getByText('Wallet').closest('button');
      fireEvent.click(walletButton!);

      expect(handleActiveChange).toHaveBeenCalledWith('wallet');
    });

    it('should use defaultActive for initial state', () => {
      render(
        <SideBar defaultActive='wallet'>
          <SideBarLeading>
            <SideBarItem
              value='home'
              icon={Home}
              activeIcon={HomeFill}
              label='Home'
            />
            <SideBarItem
              value='wallet'
              icon={Wallet}
              activeIcon={Wallet}
              label='Wallet'
            />
          </SideBarLeading>
        </SideBar>,
      );

      const homeButton = screen.getByText('Home').closest('button');
      const walletButton = screen.getByText('Wallet').closest('button');

      expect(homeButton).toHaveClass('bg-base-transparent');
      expect(walletButton).toHaveClass('bg-muted-transparent');
    });

    it('should respect controlled active state', () => {
      const { rerender } = render(
        <SideBar active='home'>
          <SideBarLeading>
            <SideBarItem
              value='home'
              icon={Home}
              activeIcon={HomeFill}
              label='Home'
            />
            <SideBarItem
              value='wallet'
              icon={Wallet}
              activeIcon={Wallet}
              label='Wallet'
            />
          </SideBarLeading>
        </SideBar>,
      );

      const homeButton = screen.getByText('Home').closest('button');
      const walletButton = screen.getByText('Wallet').closest('button');

      expect(homeButton).toHaveClass('bg-muted-transparent');
      expect(walletButton).toHaveClass('bg-base-transparent');

      rerender(
        <SideBar active='wallet'>
          <SideBarLeading>
            <SideBarItem
              value='home'
              icon={Home}
              activeIcon={HomeFill}
              label='Home'
            />
            <SideBarItem
              value='wallet'
              icon={Wallet}
              activeIcon={Wallet}
              label='Wallet'
            />
          </SideBarLeading>
        </SideBar>,
      );

      expect(homeButton).toHaveClass('bg-base-transparent');
      expect(walletButton).toHaveClass('bg-muted-transparent');
    });
  });

  describe('createSideBar', () => {
    it('returns typed components that render and respond to clicks', () => {
      const {
        SideBar: TypedSideBar,
        SideBarLeading: TypedLeading,
        SideBarTrailing: TypedTrailing,
        SideBarItem: TypedItem,
        SideBarCollapseToggle: TypedToggle,
      } = createSideBar<'home' | 'settings'>();
      const handleActiveChange = vi.fn();

      render(
        <TypedSideBar onActiveChange={handleActiveChange}>
          <TypedLeading>
            <TypedItem
              value='home'
              icon={Home}
              activeIcon={HomeFill}
              label='Home'
            />
          </TypedLeading>
          <TypedTrailing>
            <TypedItem
              value='settings'
              icon={SettingsAlt}
              activeIcon={SettingsAlt2}
              label='Settings'
            />
            <TypedToggle />
          </TypedTrailing>
        </TypedSideBar>,
      );

      expect(screen.getByText('Home')).toBeInTheDocument();

      fireEvent.click(screen.getByText('Settings').closest('button')!);

      expect(handleActiveChange).toHaveBeenCalledWith('settings');
    });
  });

  describe('Render Prop', () => {
    it('should render an item as the given element and mark it current', () => {
      render(
        <SideBar active='home'>
          <SideBarLeading>
            <SideBarItem
              value='home'
              icon={Home}
              activeIcon={HomeFill}
              label='Home'
              render={<a href='/' />}
            />
          </SideBarLeading>
        </SideBar>,
      );
      const link = screen.getByRole('link', { name: 'Home' });
      expect(link).toHaveAttribute('href', '/');
      expect(link).toHaveAttribute('aria-current', 'page');
      expect(link).not.toHaveAttribute('type');
    });
  });
});
