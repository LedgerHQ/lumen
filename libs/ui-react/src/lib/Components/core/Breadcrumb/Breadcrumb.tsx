import { Menu as MenuPrimitive } from '@base-ui/react/menu';
import { cn } from '@ledgerhq/lumen-design-core/cn';
import { createSafeContext } from '@ledgerhq/lumen-utils-shared';
import { cva } from 'class-variance-authority';
import type { ComponentProps, KeyboardEvent, ReactElement } from 'react';
import { Children, Fragment, isValidElement, useState } from 'react';
import { useCommonTranslation } from '../../../../translations';
import { useRender } from '../../../../utils/useRender';
import { ChevronRight, MoreHorizontal } from '../../symbols';
import { IconButton } from '../IconButton';
import { Menu, MenuContent, MenuLinkItem, MenuTrigger } from '../Menu';
import type { MenuLinkItemProps, MenuProps } from '../Menu';
import type {
  BreadcrumbItemProps,
  BreadcrumbItemState,
  BreadcrumbProps,
} from './types';

const [BreadcrumbProvider, useBreadcrumbContext] = createSafeContext<{
  isLast: boolean;
}>('Breadcrumb');

const itemStyles = cva(
  'inline-flex max-w-full cursor-pointer items-center rounded-xs px-4 body-2 transition-colors hover:bg-base-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus active:bg-base-pressed',
  {
    variants: {
      active: {
        true: 'text-base',
        false: 'text-muted hover:text-muted-hover active:text-muted-pressed',
      },
    },
  },
);

function BreadcrumbSeparator() {
  return <ChevronRight size={16} className='text-muted rtl:-scale-x-100' />;
}

function MutedMoreHorizontal({
  className,
  ...props
}: ComponentProps<typeof MoreHorizontal>) {
  return (
    <MoreHorizontal
      className={cn(
        className,
        'text-muted group-hover:text-muted-hover group-active:text-muted-pressed',
      )}
      {...props}
    />
  );
}

/**
 * Maps a collapsed item's props to those of its menu entry: the active item
 * becomes plain text, and a render callback keeps reporting `active: false`
 * since the menu entry is never the current page.
 */
function getHiddenItemProps({
  render,
  active,
  className: _className,
  subItems: _subItems,
  href,
  ...linkProps
}: BreadcrumbItemProps): MenuLinkItemProps {
  if (active) {
    return { ...linkProps, 'aria-current': 'page', render: <span /> };
  }
  return {
    ...linkProps,
    href,
    render:
      typeof render === 'function'
        ? (renderProps, state) =>
            render(renderProps, { ...state, active: false })
        : render,
  };
}

/**
 * The ellipsis button that stands in for the items collapsed by `maxItems`,
 * opening a menu that links to each of them.
 */
function BreadcrumbOverflowMenu({
  items,
}: {
  items: ReactElement<BreadcrumbItemProps>[];
}) {
  const { t } = useCommonTranslation();

  return (
    <Menu>
      <MenuTrigger
        openOnHover
        render={
          <IconButton
            icon={MutedMoreHorizontal}
            size='xs'
            appearance='no-background'
            className='group size-20 p-2 hover:bg-base-hover active:bg-base-pressed'
            aria-label={t('components.breadcrumb.showPathAriaLabel')}
          />
        }
      />
      <MenuContent>
        {items.map(({ key, props }) => (
          <MenuLinkItem key={key} {...getHiddenItemProps(props)} />
        ))}
      </MenuContent>
    </Menu>
  );
}

/**
 * A breadcrumb trail showing where the current page sits in the navigation
 * hierarchy. Compose it with `BreadcrumbItem` children in path order; the last
 * item is the current page.
 *
 * @see {@link https://ldls.vercel.app/?path=/docs/react-breadcrumb--docs Guidelines}
 * @see [Figma – Breadcrumb](https://www.figma.com/design/JxaLVMTWirCpU0rsbZ30k7/2.-Components-Library?node-id=23359-119881&m=dev)
 *
 * @example
 * import { Breadcrumb, BreadcrumbItem } from '@ledgerhq/lumen-ui-react';
 *
 * <Breadcrumb maxItems={3}>
 *   <BreadcrumbItem href='/'>Home</BreadcrumbItem>
 *   <BreadcrumbItem href='/accounts'>Accounts</BreadcrumbItem>
 *   <BreadcrumbItem href='/accounts/btc'>Bitcoin</BreadcrumbItem>
 *   <BreadcrumbItem>Transactions</BreadcrumbItem>
 * </Breadcrumb>
 */
export function Breadcrumb({
  children,
  maxItems,
  'aria-label': ariaLabel,
  ...props
}: BreadcrumbProps) {
  const { t } = useCommonTranslation();
  const items = Children.toArray(children).filter(
    isValidElement<BreadcrumbItemProps>,
  );

  const hiddenCount =
    maxItems === undefined
      ? 0
      : items.length - Math.max(Math.floor(maxItems), 2);
  const hiddenItems = hiddenCount > 0 ? items.splice(1, hiddenCount) : [];

  return (
    <nav
      aria-label={ariaLabel ?? t('components.breadcrumb.navigationAriaLabel')}
      {...props}
    >
      <ol className='flex flex-wrap items-center gap-4'>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <Fragment key={item.key}>
              <li className='flex items-center gap-4'>
                <BreadcrumbProvider value={{ isLast }}>
                  {item}
                </BreadcrumbProvider>
                {!isLast && <BreadcrumbSeparator />}
              </li>
              {index === 0 && hiddenItems.length > 0 && (
                <li className='flex items-center gap-4'>
                  <BreadcrumbOverflowMenu items={hiddenItems} />
                  <BreadcrumbSeparator />
                </li>
              )}
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}

/**
 * One level of a `Breadcrumb` trail. Renders a link, or plain text marked
 * `aria-current="page"` when it is the current page (by default, the last item).
 *
 * Pass `render` to swap the link for a router link; the same value renders the
 * item's entry when it is collapsed into the overflow menu. Pass `subItems` to
 * open a menu of related pages on hover or `ArrowDown`; a click still
 * follows the link, and on the current page it opens the menu.
 *
 * @example
 * <BreadcrumbItem href='/accounts'>Accounts</BreadcrumbItem>
 *
 * // With a router link
 * <BreadcrumbItem render={<RouterLink to='/accounts' />}>Accounts</BreadcrumbItem>
 *
 * // With sub-items
 * <BreadcrumbItem
 *   subItems={[
 *     { label: 'Ethereum', href: '/accounts/eth' },
 *     { label: 'Solana', href: '/accounts/sol' },
 *   ]}
 * >
 *   Bitcoin
 * </BreadcrumbItem>
 */
export function BreadcrumbItem({
  href,
  active: activeProp,
  subItems,
  render,
  className,
  ref,
  ...props
}: BreadcrumbItemProps) {
  const { isLast } = useBreadcrumbContext({
    consumerName: 'BreadcrumbItem',
    contextRequired: true,
  });
  const active = activeProp ?? isLast;
  const hasMenu = subItems !== undefined && subItems.length > 0;
  const [open, setOpen] = useState(false);

  const handleOpenChange: MenuProps['onOpenChange'] = (nextOpen, details) => {
    // A press on a link follows it. Only the current page, which has nowhere
    // to go, opens its menu on press, so touch users can still reach it.
    if (nextOpen && details.reason === 'trigger-press' && !active) {
      details.cancel();
      return;
    }
    setOpen(nextOpen);
  };

  // The keyboard equivalent of hover: Enter keeps following the link.
  const handleKeyDown = (event: KeyboardEvent<HTMLAnchorElement>): void => {
    props.onKeyDown?.(event);
    if (hasMenu && !event.defaultPrevented && event.key === 'ArrowDown') {
      event.preventDefault();
      setOpen(true);
    }
  };

  const item = useRender<BreadcrumbItemState, HTMLElement>({
    render: active ? undefined : render,
    defaultTagName: active ? 'span' : 'a',
    ref,
    state: { active },
    props: {
      ...props,
      onKeyDown: handleKeyDown,
      ...(active ? { 'aria-current': 'page' } : { href }),
      ...(hasMenu && { role: props.role }),
      className: cn(itemStyles({ active }), className),
    },
  });

  if (!hasMenu) return item;

  return (
    <Menu open={open} onOpenChange={handleOpenChange}>
      {/* Base UI's trigger, for `nativeButton`: the item is a link or text. */}
      <MenuPrimitive.Trigger
        openOnHover
        nativeButton={false}
        render={item}
        className='data-popup-open:z-menu'
      />
      <MenuContent>
        {subItems.map(({ label, href, render: subItemRender }, index) => (
          <MenuLinkItem
            // The list is static per render and hrefs may repeat.
            key={index}
            href={href}
            render={subItemRender}
          >
            {label}
          </MenuLinkItem>
        ))}
      </MenuContent>
    </Menu>
  );
}
