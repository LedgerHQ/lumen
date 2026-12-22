import { createEvent, fireEvent, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { renderToString } from 'react-dom/server';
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
  SideBarHeader,
  SideBarLeading,
  SideBarTrailing,
  SideBarCollapseToggle,
  createSideBar,
} from './SideBar';
import { SideBarItem } from './SideBarItem';
import {
  SideBarSection,
  SideBarSectionContent,
  SideBarSectionHeader,
  SideBarSectionTitle,
  SideBarSectionTrailing,
} from './SideBarSection';
import { SideBarSubMenu } from './SideBarSubMenu';
import type { SideBarProps } from './types';

const getRow = (label: string): HTMLElement =>
  screen.getByText(label).closest('button')?.parentElement as HTMLElement;

const getItem = (label: string): HTMLElement =>
  screen.getByText(label).closest('[data-sidebar-item]') as HTMLElement;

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
      expect(navElement).toHaveClass('w-(--sidebar-width)');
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
      expect(navElement).toHaveClass('w-(--sidebar-width)');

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
      expect(navElement).toHaveClass('w-(--sidebar-width)');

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

    it('should hide the sidebar instead of showing the rail in hidden mode', () => {
      render(
        <SideBar collapseMode='hidden'>
          <SideBarLeading>
            <SideBarCollapseToggle data-testid='sidebar-collapse' />
            <SideBarItem
              value='home'
              label='Home'
              trailingContent={<span>New</span>}
            />
          </SideBarLeading>
        </SideBar>,
      );

      const nav = screen.getByRole('navigation');
      fireEvent.click(screen.getByTestId('sidebar-collapse'));

      expect(nav).toHaveClass('w-0', 'px-0');
      expect(nav).not.toHaveClass('w-[76px]');
      expect(nav).toHaveAttribute('inert');
      // Rows keep their expanded layout while the panel closes.
      expect(screen.getByText('New').parentElement).not.toHaveClass('hidden');
    });

    it('should render the toggle as an icon button in hidden mode', () => {
      render(
        <SideBar collapseMode='hidden'>
          <SideBarLeading>
            <SideBarCollapseToggle data-testid='sidebar-collapse' />
          </SideBarLeading>
        </SideBar>,
      );

      const toggle = screen.getByTestId('sidebar-collapse');
      expect(toggle).toHaveAccessibleName(
        'components.sideBar.collapseAriaLabel',
      );
      expect(toggle).not.toHaveClass('p-12');
      expect(toggle).toHaveAttribute('type', 'button');
    });

    it('should reopen a hidden sidebar from outside when controlled', () => {
      const { rerender } = render(
        <SideBar collapseMode='hidden' collapsed>
          <SideBarLeading>
            <SideBarItem value='home' label='Home' />
          </SideBarLeading>
        </SideBar>,
      );

      rerender(
        <SideBar collapseMode='hidden' collapsed={false}>
          <SideBarLeading>
            <SideBarItem value='home' label='Home' />
          </SideBarLeading>
        </SideBar>,
      );

      const nav = screen.getByRole('navigation');
      expect(nav).toHaveClass('w-(--sidebar-width)');
      expect(nav).not.toHaveAttribute('inert');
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

      const homeButton = getRow('Home');
      const walletButton = getRow('Wallet');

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
      expect(getRow('Home')).toHaveClass('text-disabled');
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

      expect(getItem('Home')).toHaveClass(customClass);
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

      const homeButton = getRow('Home');
      const walletButton = getRow('Wallet');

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

      const homeButton = getRow('Home');
      const walletButton = getRow('Wallet');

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

  describe('Appearance, width and density', () => {
    it('should keep today’s look by default', () => {
      render(
        <SideBar>
          <SideBarLeading>
            <SideBarItem value='home' icon={Home} label='Home' />
          </SideBarLeading>
        </SideBar>,
      );

      const nav = screen.getByRole('navigation');
      expect(nav).toHaveClass(
        'w-(--sidebar-width)',
        'p-16',
        'bg-surface-transparent',
      );
      expect(nav).toHaveStyle({ '--sidebar-width': '208px' });
      expect(getRow('Home')).toHaveClass('h-44');
    });

    it('should apply the width, compact density and transparent appearance', () => {
      render(
        <SideBar appearance='transparent' width={256} density='compact'>
          <SideBarLeading data-testid='leading'>
            <SideBarItem value='home' label='Home' />
          </SideBarLeading>
        </SideBar>,
      );

      const nav = screen.getByRole('navigation');
      expect(nav).toHaveClass('w-(--sidebar-width)', 'p-24');
      expect(nav).toHaveStyle({ '--sidebar-width': '256px' });
      expect(nav).not.toHaveClass('bg-surface-transparent');
      expect(screen.getByTestId('leading')).toHaveClass('gap-2');
      expect(getRow('Home')).toHaveClass('h-36');
    });

    it('should keep the collapsed width over the width prop', () => {
      render(
        <SideBar width={256} defaultCollapsed>
          <SideBarLeading>
            <SideBarItem value='home' icon={Home} label='Home' />
          </SideBarLeading>
        </SideBar>,
      );

      const nav = screen.getByRole('navigation');
      expect(nav).toHaveClass('w-[76px]');
      expect(nav).not.toHaveClass('w-(--sidebar-width)');
    });
  });

  describe('Item content', () => {
    it('should render without an icon', () => {
      const { container } = render(
        <SideBar>
          <SideBarLeading>
            <SideBarItem value='install' label='Install' />
          </SideBarLeading>
        </SideBar>,
      );

      expect(
        screen.getByRole('button', { name: 'Install' }),
      ).toBeInTheDocument();
      expect(container.querySelector('svg')).not.toBeInTheDocument();
    });

    it('should fall back to icon when activeIcon is missing', () => {
      const { container } = render(
        <SideBar active='home'>
          <SideBarLeading>
            <SideBarItem value='home' icon={Home} label='Home' />
          </SideBarLeading>
        </SideBar>,
      );

      expect(container.querySelector('svg')).toBeInTheDocument();
    });

    it('should render 16px icons in compact density', () => {
      const { container } = render(
        <SideBar density='compact'>
          <SideBarLeading>
            <SideBarItem value='home' icon={Home} label='Home' />
          </SideBarLeading>
        </SideBar>,
      );

      expect(container.querySelector('svg')).toHaveClass('icon-w-16');
    });

    it('should render trailingContent and hide it when collapsed', () => {
      const { rerender } = render(
        <SideBar collapsed={false}>
          <SideBarLeading>
            <SideBarItem value='search' label='Search' trailingContent='⌘K' />
          </SideBarLeading>
        </SideBar>,
      );

      expect(screen.getByText('⌘K')).toBeVisible();

      rerender(
        <SideBar collapsed>
          <SideBarLeading>
            <SideBarItem value='search' label='Search' trailingContent='⌘K' />
          </SideBarLeading>
        </SideBar>,
      );

      expect(screen.getByText('⌘K')).toHaveClass('hidden');
    });
  });

  describe('Item root and interactive element', () => {
    it('should forward ref and element props to the item root', () => {
      const ref = createRef<HTMLDivElement>();
      render(
        <SideBar>
          <SideBarLeading>
            <SideBarItem
              ref={ref}
              data-testid='home-item'
              value='home'
              label='Home'
            />
          </SideBarLeading>
        </SideBar>,
      );

      expect(ref.current).toBe(screen.getByTestId('home-item'));
      expect(ref.current?.tagName).toBe('DIV');
    });

    it('should pass the click event to onClick before onActiveChange', () => {
      const calls: string[] = [];
      render(
        <SideBar onActiveChange={() => calls.push('active')}>
          <SideBarLeading>
            <SideBarItem
              value='home'
              label='Home'
              onClick={(event) => calls.push(event.currentTarget.tagName)}
            />
          </SideBarLeading>
        </SideBar>,
      );

      fireEvent.click(screen.getByRole('button', { name: 'Home' }));

      expect(calls).toEqual(['BUTTON', 'active']);
    });

    it('should render the render element with the item content', () => {
      const handleActiveChange = vi.fn();
      render(
        <SideBar active='install' onActiveChange={handleActiveChange}>
          <SideBarLeading>
            <SideBarItem
              value='install'
              icon={Home}
              label='Install'
              render={<a href='#install'>Install</a>}
            />
          </SideBarLeading>
        </SideBar>,
      );

      const link = screen.getByRole('link', { name: 'Install' });
      expect(link).toHaveAttribute('href', '#install');
      expect(link).toHaveAttribute('aria-current', 'page');
      expect(link).not.toHaveAttribute('type');

      fireEvent.click(link);
      expect(handleActiveChange).toHaveBeenCalledWith('install');
    });

    it('should block a disabled render element', () => {
      const handleActiveChange = vi.fn();
      render(
        <SideBar onActiveChange={handleActiveChange}>
          <SideBarLeading>
            <SideBarItem
              value='install'
              label='Install'
              disabled
              render={<a href='/docs/install'>Install</a>}
            />
          </SideBarLeading>
        </SideBar>,
      );

      const link = screen.getByRole('link', { name: 'Install' });
      expect(link).toHaveAttribute('aria-disabled', 'true');
      expect(link).toHaveAttribute('tabindex', '-1');

      const event = createEvent.click(link);
      fireEvent(link, event);
      expect(event.defaultPrevented).toBe(true);
      expect(handleActiveChange).not.toHaveBeenCalled();
    });

    it('should not submit a form from a button render element', () => {
      const handleSubmit = vi.fn((event: SubmitEvent) =>
        event.preventDefault(),
      );
      render(
        <form
          onSubmit={(event) => handleSubmit(event.nativeEvent as SubmitEvent)}
        >
          <SideBar>
            <SideBarLeading>
              <SideBarItem value='home' label='Home' render={<button />} />
            </SideBarLeading>
          </SideBar>
        </form>,
      );

      const button = screen.getByRole('button', { name: 'Home' });
      expect(button).toHaveAttribute('type', 'button');

      fireEvent.click(button);
      expect(handleSubmit).not.toHaveBeenCalled();
    });

    it('should keep an explicit type on a button render element', () => {
      render(
        <SideBar>
          <SideBarLeading>
            <SideBarItem
              value='home'
              label='Home'
              render={<button type='submit' />}
            />
          </SideBarLeading>
        </SideBar>,
      );

      expect(screen.getByRole('button', { name: 'Home' })).toHaveAttribute(
        'type',
        'submit',
      );
    });

    it('should disable a button render element natively', () => {
      render(
        <SideBar>
          <SideBarLeading>
            <SideBarItem
              value='home'
              label='Home'
              disabled
              render={<button />}
            />
          </SideBarLeading>
        </SideBar>,
      );

      expect(screen.getByRole('button', { name: 'Home' })).toBeDisabled();
    });
  });

  describe('SubMenu', () => {
    const renderTree = (props: Partial<SideBarProps> = {}) =>
      render(
        <SideBar density='compact' {...props}>
          <SideBarLeading>
            <SideBarItem value='getting-started' label='Getting started'>
              <SideBarSubMenu>
                <SideBarItem value='install' label='Install' />
                <SideBarItem value='setup' label='Setup'>
                  <SideBarSubMenu>
                    <SideBarItem value='vite' label='Vite' />
                  </SideBarSubMenu>
                </SideBarItem>
                <SideBarItem value='advanced' label='Advanced'>
                  <SideBarSubMenu>
                    <SideBarItem value='ssr' label='SSR' />
                  </SideBarSubMenu>
                </SideBarItem>
              </SideBarSubMenu>
            </SideBarItem>
            <SideBarItem value='components' label='Components'>
              <SideBarSubMenu>
                <SideBarItem value='button' label='Button' />
              </SideBarSubMenu>
            </SideBarItem>
          </SideBarLeading>
        </SideBar>,
      );

    const getChevron = (label: string): HTMLElement =>
      screen
        .getAllByRole('button', { name: label })
        .find((button) => button.hasAttribute('aria-expanded')) as HTMLElement;

    const getPanel = (label: string): HTMLElement =>
      document.getElementById(
        getChevron(label).getAttribute('aria-controls') ?? '',
      ) as HTMLElement;

    it('should not make an item a group when its sub-menu is conditionally hidden', () => {
      const showSubMenu = false;
      render(
        <SideBar>
          <SideBarLeading>
            <SideBarItem value='setup' label='Setup'>
              {showSubMenu && (
                <SideBarSubMenu>
                  <SideBarItem value='vite' label='Vite' />
                </SideBarSubMenu>
              )}
            </SideBarItem>
          </SideBarLeading>
        </SideBar>,
      );

      expect(document.querySelector('[aria-expanded]')).not.toBeInTheDocument();
      expect(document.querySelector('[data-sidebar-item]')).not.toHaveAttribute(
        'data-expanded',
      );
    });

    it('should render a closed group with its items kept inert', () => {
      renderTree();

      expect(getChevron('Getting started')).toHaveAttribute(
        'aria-expanded',
        'false',
      );
      expect(getPanel('Getting started')).toHaveAttribute('inert');
      expect(getPanel('Getting started')).toContainElement(
        screen.getByText('Install'),
      );
    });

    it('should toggle a group with the chevron without changing the active item', () => {
      const handleActiveChange = vi.fn();
      renderTree({ onActiveChange: handleActiveChange });

      fireEvent.click(getChevron('Getting started'));
      expect(getChevron('Getting started')).toHaveAttribute(
        'aria-expanded',
        'true',
      );
      expect(getPanel('Getting started')).not.toHaveAttribute('inert');

      fireEvent.click(getChevron('Getting started'));
      expect(getChevron('Getting started')).toHaveAttribute(
        'aria-expanded',
        'false',
      );
      expect(handleActiveChange).not.toHaveBeenCalled();
    });

    it('should show the icon of a group in place of its chevron', () => {
      render(
        <SideBar>
          <SideBarLeading>
            <SideBarItem value='wallet' icon={Wallet} label='Wallet'>
              <SideBarSubMenu>
                <SideBarItem value='cards' icon={Home} label='Cards' />
              </SideBarSubMenu>
            </SideBarItem>
          </SideBarLeading>
        </SideBar>,
      );

      const chevron = getChevron('Wallet');
      const action = screen
        .getByText('Wallet')
        .closest('[data-sidebar-action]') as HTMLElement;
      const slot = chevron.parentElement as HTMLElement;
      expect(slot.querySelectorAll('svg')).toHaveLength(2);
      expect(action.querySelector('svg')).toBeNull();

      const cards = screen.getByText('Cards').closest('[data-sidebar-action]');
      expect(cards?.querySelector('svg')).toBeNull();
    });

    it('should keep the icon of a group in its action in the rail', () => {
      render(
        <SideBar collapsed>
          <SideBarLeading>
            <SideBarItem value='wallet' icon={Wallet} label='Wallet'>
              <SideBarSubMenu>
                <SideBarItem value='cards' label='Cards' />
              </SideBarSubMenu>
            </SideBarItem>
          </SideBarLeading>
        </SideBar>,
      );

      const action = document.querySelector('[data-sidebar-action]');
      expect(action?.querySelector('svg')).not.toBeNull();
    });

    it('should activate and open a group when its label is clicked', () => {
      const handleActiveChange = vi.fn();
      renderTree({ onActiveChange: handleActiveChange });

      fireEvent.click(screen.getByText('Getting started'));

      expect(handleActiveChange).toHaveBeenCalledWith('getting-started');
      expect(getChevron('Getting started')).toHaveAttribute(
        'aria-expanded',
        'true',
      );
    });

    it('should open the groups listed in defaultExpanded', () => {
      renderTree({ defaultExpanded: ['getting-started', 'setup'] });

      expect(getPanel('Getting started')).not.toHaveAttribute('inert');
      expect(getPanel('Setup')).not.toHaveAttribute('inert');
      expect(getPanel('Components')).toHaveAttribute('inert');
    });

    it('should follow a controlled expanded list', () => {
      const handleExpandedChange = vi.fn();
      renderTree({
        expanded: ['components'],
        onExpandedChange: handleExpandedChange,
      });

      fireEvent.click(getChevron('Getting started'));

      expect(handleExpandedChange).toHaveBeenCalledWith([
        'components',
        'getting-started',
      ]);
      expect(getPanel('Getting started')).toHaveAttribute('inert');
    });

    it('should keep several groups open by default', () => {
      renderTree();

      fireEvent.click(getChevron('Getting started'));
      fireEvent.click(getChevron('Components'));

      expect(getPanel('Getting started')).not.toHaveAttribute('inert');
      expect(getPanel('Components')).not.toHaveAttribute('inert');
    });

    it('should close the siblings of an opened group when multiple is false', () => {
      const handleExpandedChange = vi.fn();
      renderTree({
        multiple: false,
        defaultExpanded: ['getting-started', 'setup'],
        onExpandedChange: handleExpandedChange,
      });

      fireEvent.click(getChevron('Advanced'));

      expect(handleExpandedChange).toHaveBeenLastCalledWith([
        'getting-started',
        'advanced',
      ]);
      expect(getPanel('Setup')).toHaveAttribute('inert');

      fireEvent.click(getChevron('Components'));

      expect(getPanel('Getting started')).toHaveAttribute('inert');
      expect(getPanel('Components')).not.toHaveAttribute('inert');
    });

    it('should mark the current nested item and keep closed groups in the server HTML', () => {
      const html = renderToString(
        <SideBar density='compact' active='vite'>
          <SideBarLeading>
            <SideBarItem value='setup' label='Setup'>
              <SideBarSubMenu>
                <SideBarItem value='vite' label='Vite' />
              </SideBarSubMenu>
            </SideBarItem>
          </SideBarLeading>
        </SideBar>,
      );

      expect(html).toContain('inert');
      expect(html).toContain('aria-current="page"');
      expect(html).toContain('Vite');
    });

    it('should throw when SideBarSubMenu is used outside an item', () => {
      const consoleError = vi
        .spyOn(console, 'error')
        .mockImplementation(() => undefined);

      expect(() =>
        render(
          <SideBar>
            <SideBarSubMenu>
              <SideBarItem value='install' label='Install' />
            </SideBarSubMenu>
          </SideBar>,
        ),
      ).toThrow('SideBarSubMenu must be used within SideBarItem');

      consoleError.mockRestore();
    });
    it('should expose a sub-menu as a group named by its item', () => {
      render(
        <SideBar defaultExpanded={['guides']}>
          <SideBarLeading>
            <SideBarItem value='guides' label='Guides'>
              <SideBarSubMenu>
                <SideBarItem value='migration' label='Migration' />
              </SideBarSubMenu>
            </SideBarItem>
          </SideBarLeading>
        </SideBar>,
      );

      expect(screen.getByRole('group', { name: 'Guides' })).toContainElement(
        screen.getByRole('button', { name: 'Migration' }),
      );
    });

    it('should close an open sub-menu in the rail', () => {
      render(
        <SideBar defaultCollapsed defaultExpanded={['guides']}>
          <SideBarLeading>
            <SideBarItem value='guides' label='Guides'>
              <SideBarSubMenu data-testid='submenu'>
                <SideBarItem value='migration' label='Migration' />
              </SideBarSubMenu>
            </SideBarItem>
          </SideBarLeading>
        </SideBar>,
      );

      const panel = screen
        .getByTestId('submenu')
        .closest('[data-sidebar-submenu]');
      expect(panel).toHaveAttribute('inert');
      expect(panel).not.toHaveAttribute('data-open');
    });
  });

  describe('SideBarHeader', () => {
    it('should render above the items and keep the scroll on SideBarLeading', () => {
      render(
        <SideBar>
          <SideBarHeader data-testid='header'>
            <input aria-label='Search' />
          </SideBarHeader>
          <SideBarLeading data-testid='leading'>
            <SideBarItem value='home' icon={Home} label='Home' />
          </SideBarLeading>
        </SideBar>,
      );

      const header = screen.getByTestId('header');
      expect(header).toHaveClass('shrink-0');
      expect(header.nextElementSibling).toBe(screen.getByTestId('leading'));
      expect(screen.getByTestId('leading')).toHaveClass('overflow-y-auto');
    });

    it('should hide in the rail', () => {
      render(
        <SideBar defaultCollapsed>
          <SideBarHeader data-testid='header'>
            <input aria-label='Search' />
          </SideBarHeader>
          <SideBarLeading>
            <SideBarItem value='home' icon={Home} label='Home' />
          </SideBarLeading>
        </SideBar>,
      );

      expect(screen.getByTestId('header')).toHaveClass('hidden');
    });

    it('should stay visible when collapsed in hidden mode', () => {
      render(
        <SideBar collapseMode='hidden' defaultCollapsed>
          <SideBarHeader data-testid='header'>
            <input aria-label='Search' />
          </SideBarHeader>
          <SideBarLeading>
            <SideBarItem value='home' label='Home' />
          </SideBarLeading>
        </SideBar>,
      );

      expect(screen.getByTestId('header')).not.toHaveClass('hidden');
    });
  });

  describe('SideBarSection', () => {
    const renderSections = (
      props: Partial<SideBarProps> = {},
      onOptions = vi.fn(),
    ) =>
      render(
        <SideBar density='compact' {...props}>
          <SideBarLeading>
            <SideBarSection value='recents'>
              <SideBarSectionHeader>
                <SideBarSectionTitle>Recents</SideBarSectionTitle>
                <SideBarSectionTrailing>
                  <button type='button' onClick={onOptions}>
                    Options
                  </button>
                </SideBarSectionTrailing>
              </SideBarSectionHeader>
              <SideBarSectionContent>
                <SideBarItem value='install' label='Install' />
              </SideBarSectionContent>
            </SideBarSection>
            <SideBarSection value='guides'>
              <SideBarSectionHeader>
                <SideBarSectionTitle>Guides</SideBarSectionTitle>
              </SideBarSectionHeader>
              <SideBarSectionContent>
                <SideBarItem value='theming' label='Theming' />
              </SideBarSectionContent>
            </SideBarSection>
          </SideBarLeading>
        </SideBar>,
      );

    const getContent = (title: string): HTMLElement =>
      screen.getByRole('group', { name: title, hidden: true });

    it('should open and close the section from its title', () => {
      renderSections();

      const title = screen.getByRole('button', { name: 'Recents' });
      expect(title).toHaveAttribute('aria-expanded', 'false');
      expect(getContent('Recents')).toHaveAttribute('inert');
      expect(title).toHaveAttribute('aria-controls', getContent('Recents').id);

      fireEvent.click(title);

      expect(title).toHaveAttribute('aria-expanded', 'true');
      expect(getContent('Recents')).not.toHaveAttribute('inert');
    });

    it('should never make the header a page', () => {
      const handleActiveChange = vi.fn();
      renderSections({ onActiveChange: handleActiveChange });

      const title = screen.getByRole('button', { name: 'Recents' });
      fireEvent.click(title);

      expect(handleActiveChange).not.toHaveBeenCalled();
      expect(title).not.toHaveAttribute('aria-current');
    });

    it('should render the trailing action beside the title, not inside it', () => {
      const handleOptions = vi.fn();
      renderSections({}, handleOptions);

      const title = screen.getByRole('button', { name: 'Recents' });
      const options = screen.getByRole('button', { name: 'Options' });
      expect(title).not.toContainElement(options);

      fireEvent.click(options);

      expect(handleOptions).toHaveBeenCalled();
      expect(title).toHaveAttribute('aria-expanded', 'false');
    });

    it('should open the sections listed in defaultExpanded', () => {
      renderSections({ defaultExpanded: ['recents'] });

      expect(getContent('Recents')).not.toHaveAttribute('inert');
      expect(getContent('Guides')).toHaveAttribute('inert');
    });

    it('should keep one section open when multiple is false', () => {
      renderSections({ multiple: false, defaultExpanded: ['recents'] });

      fireEvent.click(screen.getByRole('button', { name: 'Guides' }));

      expect(getContent('Recents')).toHaveAttribute('inert');
      expect(getContent('Guides')).not.toHaveAttribute('inert');
    });

    it('should always show a section that is not collapsible', () => {
      render(
        <SideBar density='compact'>
          <SideBarLeading>
            <SideBarSection value='recents' collapsible={false}>
              <SideBarSectionHeader>
                <SideBarSectionTitle>Recents</SideBarSectionTitle>
              </SideBarSectionHeader>
              <SideBarSectionContent>
                <SideBarItem value='install' label='Install' />
              </SideBarSectionContent>
            </SideBarSection>
          </SideBarLeading>
        </SideBar>,
      );

      expect(
        screen.queryByRole('button', { name: 'Recents' }),
      ).not.toBeInTheDocument();
      expect(getContent('Recents')).not.toHaveAttribute('inert');
    });

    it('should forward props to a title that is not collapsible', () => {
      render(
        <SideBar>
          <SideBarLeading>
            <SideBarSection value='recents' collapsible={false}>
              <SideBarSectionHeader>
                <SideBarSectionTitle data-testid='title'>
                  Recents
                </SideBarSectionTitle>
              </SideBarSectionHeader>
              <SideBarSectionContent>
                <SideBarItem value='install' label='Install' />
              </SideBarSectionContent>
            </SideBarSection>
          </SideBarLeading>
        </SideBar>,
      );

      expect(screen.getByTestId('title')).toHaveTextContent('Recents');
    });

    it('should call onClick on a title that is not collapsible', () => {
      const handleClick = vi.fn();
      render(
        <SideBar>
          <SideBarLeading>
            <SideBarSection value='recents' collapsible={false}>
              <SideBarSectionHeader>
                <SideBarSectionTitle onClick={handleClick}>
                  Recents
                </SideBarSectionTitle>
              </SideBarSectionHeader>
              <SideBarSectionContent>
                <SideBarItem value='install' label='Install' />
              </SideBarSectionContent>
            </SideBarSection>
          </SideBarLeading>
        </SideBar>,
      );

      fireEvent.click(screen.getByText('Recents'));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('should keep the section labelled when the title has its own id', () => {
      render(
        <SideBar defaultExpanded={['recents']}>
          <SideBarLeading>
            <SideBarSection value='recents'>
              <SideBarSectionHeader>
                <SideBarSectionTitle id='custom'>Recents</SideBarSectionTitle>
              </SideBarSectionHeader>
              <SideBarSectionContent>
                <SideBarItem value='install' label='Install' />
              </SideBarSectionContent>
            </SideBarSection>
          </SideBarLeading>
        </SideBar>,
      );

      expect(
        screen.getByRole('group', { name: 'Recents' }),
      ).toBeInTheDocument();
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
