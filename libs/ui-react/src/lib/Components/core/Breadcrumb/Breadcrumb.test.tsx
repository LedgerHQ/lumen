import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react';
import { createRef } from 'react';
import type { MouseEvent } from 'react';
import { describe, expect, it, vi } from 'vitest';
import '@testing-library/jest-dom';

import type { RenderProp } from '../../../../utils/useRender';
import { Breadcrumb, BreadcrumbItem } from './Breadcrumb';
import type { BreadcrumbItemState } from './types';

const NAVIGATION_LABEL = 'components.breadcrumb.navigationAriaLabel';
const SHOW_PATH = 'components.breadcrumb.showPathAriaLabel';

const openMenu = (trigger: HTMLElement): void => {
  fireEvent.mouseDown(trigger);
  fireEvent.click(trigger);
};

const renderTrail = (count: number, maxItems?: number) =>
  render(
    <Breadcrumb maxItems={maxItems}>
      {Array.from({ length: count }, (_, index) => (
        <BreadcrumbItem key={index} href={`/level-${index + 1}`}>
          {`Level ${index + 1}`}
        </BreadcrumbItem>
      ))}
    </Breadcrumb>,
  );

describe('Breadcrumb', () => {
  describe('Rendering', () => {
    it('should render a labeled nav with an ordered list of items', () => {
      renderTrail(3);

      const nav = screen.getByRole('navigation', { name: NAVIGATION_LABEL });
      const list = within(nav).getByRole('list');
      expect(list.tagName).toBe('OL');
      expect(within(list).getAllByRole('listitem')).toHaveLength(3);
    });

    it('should forward ref and className and let aria-label override the label', () => {
      const ref = createRef<HTMLElement>();
      render(
        <Breadcrumb ref={ref} className='mt-8' aria-label='Account path'>
          <BreadcrumbItem>Accounts</BreadcrumbItem>
        </Breadcrumb>,
      );

      const nav = screen.getByRole('navigation', { name: 'Account path' });
      expect(ref.current).toBe(nav);
      expect(nav).toHaveClass('mt-8');
    });

    it('should render links for every item but the last', () => {
      renderTrail(3);

      expect(screen.getByRole('link', { name: 'Level 1' })).toHaveAttribute(
        'href',
        '/level-1',
      );
      expect(screen.getByRole('link', { name: 'Level 2' })).toHaveAttribute(
        'href',
        '/level-2',
      );
      expect(
        screen.queryByRole('link', { name: 'Level 3' }),
      ).not.toBeInTheDocument();
    });

    it('should render a separator inside every item but the last', () => {
      renderTrail(3);

      const items = screen.getAllByRole('listitem');
      expect(items[0].querySelector('svg')).toHaveAttribute(
        'aria-hidden',
        'true',
      );
      expect(items[1].querySelector('svg')).toBeInTheDocument();
      expect(items[2].querySelector('svg')).not.toBeInTheDocument();
    });

    it('should skip children that are not elements', () => {
      render(
        <Breadcrumb>
          <BreadcrumbItem href='/a'>A</BreadcrumbItem>
          {null}
          {false}
          <BreadcrumbItem>B</BreadcrumbItem>
        </Breadcrumb>,
      );

      expect(screen.getAllByRole('listitem')).toHaveLength(2);
    });

    it('should throw when BreadcrumbItem is used outside Breadcrumb', () => {
      vi.spyOn(console, 'error').mockImplementation(() => undefined);

      expect(() =>
        render(<BreadcrumbItem href='/a'>A</BreadcrumbItem>),
      ).toThrow('BreadcrumbItem must be used within Breadcrumb');
    });
  });

  describe('States', () => {
    it('should mark the last item as the current page', () => {
      renderTrail(3);

      const current = screen.getByText('Level 3');
      expect(current.tagName).toBe('SPAN');
      expect(current).toHaveAttribute('aria-current', 'page');
      expect(current).not.toHaveAttribute('href');
    });

    it('should let active override the default', () => {
      render(
        <Breadcrumb>
          <BreadcrumbItem href='/a' active>
            A
          </BreadcrumbItem>
          <BreadcrumbItem href='/b' active={false}>
            B
          </BreadcrumbItem>
        </Breadcrumb>,
      );

      expect(screen.getByText('A')).toHaveAttribute('aria-current', 'page');
      expect(screen.getByRole('link', { name: 'B' })).toHaveAttribute(
        'href',
        '/b',
      );
    });

    it('should forward ref to the link, or to the span of the active item', () => {
      const linkRef = createRef<HTMLElement>();
      const currentRef = createRef<HTMLElement>();
      render(
        <Breadcrumb>
          <BreadcrumbItem ref={linkRef} href='/a'>
            A
          </BreadcrumbItem>
          <BreadcrumbItem ref={currentRef}>B</BreadcrumbItem>
        </Breadcrumb>,
      );

      expect(linkRef.current).toBe(screen.getByRole('link', { name: 'A' }));
      expect(currentRef.current?.tagName).toBe('SPAN');
    });
  });

  describe('subItems', () => {
    const hover = (element: HTMLElement): void => {
      fireEvent.pointerEnter(element, { pointerType: 'mouse' });
      fireEvent.mouseEnter(element);
      fireEvent.mouseMove(element);
    };

    it('should open the sub-items menu on hover and keep the item a link', async () => {
      render(
        <Breadcrumb>
          <BreadcrumbItem
            href='/accounts'
            subItems={[{ label: 'Ethereum', href: '/eth' }]}
          >
            Accounts
          </BreadcrumbItem>
          <BreadcrumbItem>Bitcoin</BreadcrumbItem>
        </Breadcrumb>,
      );

      const link = screen.getByRole('link', { name: 'Accounts' });
      expect(link).toHaveAttribute('href', '/accounts');
      expect(link).toHaveAttribute('aria-haspopup', 'menu');
      hover(link);

      expect(
        await screen.findByRole('menuitem', { name: 'Ethereum' }),
      ).toHaveAttribute('href', '/eth');
    });

    it('should not open the sub-items menu on click', () => {
      const onClick = vi.fn((event: MouseEvent) => event.preventDefault());
      render(
        <Breadcrumb>
          <BreadcrumbItem
            href='/accounts'
            onClick={onClick}
            subItems={[{ label: 'Ethereum', href: '/eth' }]}
          >
            Accounts
          </BreadcrumbItem>
          <BreadcrumbItem>Bitcoin</BreadcrumbItem>
        </Breadcrumb>,
      );

      openMenu(screen.getByRole('link', { name: 'Accounts' }));

      expect(onClick).toHaveBeenCalledTimes(1);
      expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    });

    it('should open the sub-items menu from the current page on hover', async () => {
      render(
        <Breadcrumb>
          <BreadcrumbItem subItems={[{ label: 'Ethereum', href: '/eth' }]}>
            Bitcoin
          </BreadcrumbItem>
        </Breadcrumb>,
      );

      const current = screen.getByText('Bitcoin');
      expect(current).toHaveAttribute('aria-current', 'page');
      expect(current).not.toHaveAttribute('role');
      hover(current);

      expect(
        await screen.findByRole('menuitem', { name: 'Ethereum' }),
      ).toBeInTheDocument();
    });

    it('should open the sub-items menu on ArrowDown and focus it', async () => {
      render(
        <Breadcrumb>
          <BreadcrumbItem
            href='/accounts'
            subItems={[{ label: 'Ethereum', href: '/eth' }]}
          >
            Accounts
          </BreadcrumbItem>
          <BreadcrumbItem>Bitcoin</BreadcrumbItem>
        </Breadcrumb>,
      );

      const link = screen.getByRole('link', { name: 'Accounts' });
      link.focus();
      fireEvent.keyDown(link, { key: 'ArrowDown' });

      const menu = await screen.findByRole('menu');
      await waitFor(() => {
        expect(menu.contains(document.activeElement)).toBe(true);
      });
    });

    it('should open the sub-items menu on click on the current page', async () => {
      render(
        <Breadcrumb>
          <BreadcrumbItem href='/accounts'>Accounts</BreadcrumbItem>
          <BreadcrumbItem subItems={[{ label: 'Ethereum', href: '/eth' }]}>
            Bitcoin
          </BreadcrumbItem>
        </Breadcrumb>,
      );

      openMenu(screen.getByText('Bitcoin'));

      expect(
        await screen.findByRole('menuitem', { name: 'Ethereum' }),
      ).toBeInTheDocument();
    });

    it('should render a sub-item through its render element', async () => {
      render(
        <Breadcrumb>
          <BreadcrumbItem
            subItems={[
              {
                label: 'Ethereum',
                render: <a href='/routed-eth' data-router='' />,
              },
            ]}
          >
            Bitcoin
          </BreadcrumbItem>
        </Breadcrumb>,
      );

      hover(screen.getByText('Bitcoin'));

      const entry = await screen.findByRole('menuitem', { name: 'Ethereum' });
      expect(entry).toHaveAttribute('href', '/routed-eth');
      expect(entry).toHaveAttribute('data-router');
    });

    it('should not add a menu for an empty sub-items array', () => {
      render(
        <Breadcrumb>
          <BreadcrumbItem href='/accounts' subItems={[]}>
            Accounts
          </BreadcrumbItem>
          <BreadcrumbItem>Bitcoin</BreadcrumbItem>
        </Breadcrumb>,
      );

      expect(
        screen.getByRole('link', { name: 'Accounts' }),
      ).not.toHaveAttribute('aria-haspopup');
    });
  });

  describe('render prop', () => {
    it('should render the item through a render element', () => {
      render(
        <Breadcrumb>
          <BreadcrumbItem render={<a href='/routed' data-router='' />}>
            Routed
          </BreadcrumbItem>
          <BreadcrumbItem>Current</BreadcrumbItem>
        </Breadcrumb>,
      );

      const link = screen.getByRole('link', { name: 'Routed' });
      expect(link).toHaveAttribute('href', '/routed');
      expect(link).toHaveAttribute('data-router');
      expect(link).toHaveClass('body-2');
    });

    it('should call onClick on a link and on a button item', () => {
      const onLinkClick = vi.fn();
      const onButtonClick = vi.fn();
      render(
        <Breadcrumb>
          <BreadcrumbItem href='/a' onClick={onLinkClick}>
            Link
          </BreadcrumbItem>
          <BreadcrumbItem
            render={<button type='button' />}
            onClick={onButtonClick}
          >
            Button
          </BreadcrumbItem>
          <BreadcrumbItem>Current</BreadcrumbItem>
        </Breadcrumb>,
      );

      fireEvent.click(screen.getByRole('link', { name: 'Link' }));
      fireEvent.click(screen.getByRole('button', { name: 'Button' }));

      expect(onLinkClick).toHaveBeenCalledTimes(1);
      expect(onButtonClick).toHaveBeenCalledTimes(1);
    });

    it('should ignore render on the active item', () => {
      const renderLink = vi.fn(() => <a href='/fn' />);
      render(
        <Breadcrumb>
          <BreadcrumbItem render={renderLink}>Current</BreadcrumbItem>
        </Breadcrumb>,
      );

      expect(renderLink).not.toHaveBeenCalled();
      expect(screen.getByText('Current')).toHaveAttribute(
        'aria-current',
        'page',
      );
    });
  });

  describe('maxItems', () => {
    it.each([undefined, 6])(
      'should show every item when maxItems is %s',
      (max) => {
        renderTrail(6, max);

        expect(screen.getAllByRole('listitem')).toHaveLength(6);
        expect(
          screen.queryByRole('button', { name: SHOW_PATH }),
        ).not.toBeInTheDocument();
      },
    );

    it('should keep the first item and the last maxItems - 1 items past it', () => {
      renderTrail(6, 3);

      const items = screen.getAllByRole('listitem');
      expect(items).toHaveLength(4);
      expect(items[0]).toHaveTextContent('Level 1');
      expect(
        within(items[1]).getByRole('button', { name: SHOW_PATH }),
      ).toBeInTheDocument();
      expect(items[2]).toHaveTextContent('Level 5');
      expect(items[3]).toHaveTextContent('Level 6');
      expect(screen.getByText('Level 6')).toHaveAttribute(
        'aria-current',
        'page',
      );
    });

    it('should open the overflow menu on hover', async () => {
      render(
        <Breadcrumb maxItems={2}>
          <BreadcrumbItem href='/a'>A</BreadcrumbItem>
          <BreadcrumbItem href='/b'>B</BreadcrumbItem>
          <BreadcrumbItem>Current</BreadcrumbItem>
        </Breadcrumb>,
      );

      const trigger = screen.getByRole('button', { name: SHOW_PATH });
      fireEvent.pointerEnter(trigger, { pointerType: 'mouse' });
      fireEvent.mouseEnter(trigger);
      fireEvent.mouseMove(trigger);

      expect(
        await screen.findByRole('menuitem', { name: 'B' }),
      ).toBeInTheDocument();
    });

    it('should treat values below 2 as 2', () => {
      renderTrail(4, 0);

      const items = screen.getAllByRole('listitem');
      expect(items).toHaveLength(3);
      expect(items[0]).toHaveTextContent('Level 1');
      expect(items[2]).toHaveTextContent('Level 4');
    });

    it('should keep aria-current on a collapsed active item', async () => {
      render(
        <Breadcrumb maxItems={2}>
          <BreadcrumbItem href='/a'>A</BreadcrumbItem>
          <BreadcrumbItem href='/b' active>
            B
          </BreadcrumbItem>
          <BreadcrumbItem href='/c'>C</BreadcrumbItem>
        </Breadcrumb>,
      );

      openMenu(screen.getByRole('button', { name: SHOW_PATH }));

      expect(
        await screen.findByRole('menuitem', { name: 'B' }),
      ).toHaveAttribute('aria-current', 'page');
    });

    it('should list the collapsed items as links in the menu', async () => {
      renderTrail(6, 3);

      openMenu(screen.getByRole('button', { name: SHOW_PATH }));

      const menuItems = await screen.findAllByRole('menuitem');
      expect(menuItems.map((item) => item.textContent)).toEqual([
        'Level 2',
        'Level 3',
        'Level 4',
      ]);
      expect(menuItems[0].tagName).toBe('A');
      expect(menuItems[0]).toHaveAttribute('href', '/level-2');
    });

    it('should feed render and link props to the menu entries', async () => {
      const onClick = vi.fn((event: MouseEvent) => event.preventDefault());
      const renderLink: RenderProp<BreadcrumbItemState> = (props, state) => (
        <a {...props} href='/fn' data-active-state={String(state.active)} />
      );
      render(
        <Breadcrumb maxItems={2}>
          <BreadcrumbItem href='/a'>A</BreadcrumbItem>
          <BreadcrumbItem render={<a href='/element' />}>
            Element
          </BreadcrumbItem>
          <BreadcrumbItem render={renderLink} onClick={onClick}>
            Function
          </BreadcrumbItem>
          <BreadcrumbItem>Current</BreadcrumbItem>
        </Breadcrumb>,
      );

      openMenu(screen.getByRole('button', { name: SHOW_PATH }));

      expect(
        await screen.findByRole('menuitem', { name: 'Element' }),
      ).toHaveAttribute('href', '/element');
      const fnItem = screen.getByRole('menuitem', { name: 'Function' });
      expect(fnItem).toHaveAttribute('href', '/fn');
      expect(fnItem).toHaveAttribute('data-active-state', 'false');

      fireEvent.click(fnItem);
      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('should forward ref to the menu entry of a collapsed item', async () => {
      const ref = createRef<HTMLElement>();
      render(
        <Breadcrumb maxItems={2}>
          <BreadcrumbItem href='/a'>A</BreadcrumbItem>
          <BreadcrumbItem ref={ref} href='/b'>
            B
          </BreadcrumbItem>
          <BreadcrumbItem>Current</BreadcrumbItem>
        </Breadcrumb>,
      );
      expect(ref.current).toBeNull();

      openMenu(screen.getByRole('button', { name: SHOW_PATH }));

      expect(await screen.findByRole('menuitem', { name: 'B' })).toBe(
        ref.current,
      );
    });

    it('should not link a collapsed active item', async () => {
      render(
        <Breadcrumb maxItems={2}>
          <BreadcrumbItem href='/a'>A</BreadcrumbItem>
          <BreadcrumbItem active href='/b'>
            B
          </BreadcrumbItem>
          <BreadcrumbItem>Current</BreadcrumbItem>
        </Breadcrumb>,
      );

      openMenu(screen.getByRole('button', { name: SHOW_PATH }));

      const entry = await screen.findByRole('menuitem', { name: 'B' });
      expect(entry).not.toHaveAttribute('href');
      expect(entry).toHaveAttribute('aria-current', 'page');
    });

    it('should treat array children as individual items', async () => {
      const middle = ['B', 'C'];
      render(
        <Breadcrumb maxItems={2}>
          <BreadcrumbItem href='/a'>A</BreadcrumbItem>
          {middle.map((label) => (
            <BreadcrumbItem key={label} href={`/${label}`}>
              {label}
            </BreadcrumbItem>
          ))}
          <BreadcrumbItem>Current</BreadcrumbItem>
        </Breadcrumb>,
      );

      openMenu(screen.getByRole('button', { name: SHOW_PATH }));

      expect(
        await screen.findByRole('menuitem', { name: 'B' }),
      ).toHaveAttribute('href', '/B');
      expect(screen.getByRole('menuitem', { name: 'C' })).toHaveAttribute(
        'href',
        '/C',
      );
    });
  });
});
