import { cn } from '@ledgerhq/lumen-design-core/cn';
import { createSafeContext } from '@ledgerhq/lumen-utils-shared';
import { cva } from 'class-variance-authority';
import type { ComponentProps, ReactElement, ReactNode } from 'react';
import { Children, cloneElement, Fragment, isValidElement, useId } from 'react';
import { useCommonTranslation } from '../../../../translations';
import { useRender } from '../../../../utils/useRender';
import { ChevronDown, ChevronRight, MoreHorizontal } from '../../symbols';
import { IconButton } from '../IconButton';
import { Menu, MenuContent, MenuLinkItem, MenuTrigger } from '../Menu';
import type { MenuLinkItemProps } from '../Menu';
import type {
  BreadcrumbItemProps,
  BreadcrumbItemState,
  BreadcrumbProps,
} from './types';

const [BreadcrumbProvider, useBreadcrumbContext] = createSafeContext<{
  isLast: boolean;
}>('Breadcrumb');

const itemStyles = cva(
  'inline-flex max-w-full items-center gap-4 body-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus',
  {
    variants: {
      active: {
        true: 'text-base',
        false:
          'cursor-pointer text-muted underline-offset-2 hover:text-muted-hover hover:underline active:text-muted-pressed',
      },
    },
  },
);

const subItemsTriggerStyles = cn(
  'inline-flex cursor-pointer rounded-xs text-muted transition-colors',
  'hover:text-muted-hover active:text-muted-pressed data-popup-open:text-base',
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus',
);

function MutedMoreHorizontal({
  className,
  ...props
}: ComponentProps<typeof MoreHorizontal>) {
  return <MoreHorizontal className={cn(className, 'text-muted')} {...props} />;
}

function flattenItems(
  children: ReactNode,
): ReactElement<BreadcrumbItemProps>[] {
  return Children.toArray(children).flatMap((child) => {
    if (!isValidElement<{ children?: ReactNode }>(child)) return [];
    if (child.type !== Fragment)
      return [child as ReactElement<BreadcrumbItemProps>];
    return flattenItems(child.props.children).map((nested) =>
      cloneElement(nested, { key: `${child.key}/${nested.key}` }),
    );
  });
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
  const items = flattenItems(children);

  const hiddenCount =
    maxItems === undefined
      ? 0
      : items.length - Math.max(Math.floor(maxItems), 2);
  const hiddenItems = hiddenCount > 0 ? items.splice(1, hiddenCount) : [];

  const separator = (
    <ChevronRight size={16} className='text-muted rtl:-scale-x-100' />
  );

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
                {!isLast && separator}
              </li>
              {index === 0 && hiddenItems.length > 0 && (
                <li className='flex items-center gap-4'>
                  <Menu>
                    <MenuTrigger
                      render={
                        <IconButton
                          icon={MutedMoreHorizontal}
                          size='xs'
                          appearance='no-background'
                          className='p-0'
                          aria-label={t(
                            'components.breadcrumb.showPathAriaLabel',
                          )}
                        />
                      }
                    />
                    <MenuContent>
                      {hiddenItems.map(({ key, props: itemProps }) => (
                        <MenuLinkItem
                          key={key}
                          {...getHiddenItemProps(itemProps)}
                        />
                      ))}
                    </MenuContent>
                  </Menu>
                  {separator}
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
 * add a chevron that opens a menu of related pages.
 *
 * @example
 * <BreadcrumbItem href='/accounts'>Accounts</BreadcrumbItem>
 *
 * // With a router link
 * <BreadcrumbItem render={<RouterLink to='/accounts' />}>Accounts</BreadcrumbItem>
 *
 * // With sub-items
 * <BreadcrumbItem
 *   subItems={<MenuLinkItem href='/accounts/eth'>Ethereum</MenuLinkItem>}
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
  id,
  ...props
}: BreadcrumbItemProps) {
  const { t } = useCommonTranslation();
  const { isLast } = useBreadcrumbContext({
    consumerName: 'BreadcrumbItem',
    contextRequired: true,
  });
  const generatedId = useId();
  const itemId = id ?? generatedId;
  const active = activeProp ?? isLast;

  const item = useRender<BreadcrumbItemState, HTMLElement>({
    render: active ? undefined : render,
    defaultTagName: active ? 'span' : 'a',
    ref,
    state: { active },
    props: {
      ...props,
      id: itemId,
      ...(active ? { 'aria-current': 'page' } : { href }),
      className: cn(itemStyles({ active }), className),
    },
  });

  if (!subItems) return item;

  const triggerId = `${itemId}-sub-items`;
  return (
    <span className='inline-flex items-center gap-4'>
      {item}
      <Menu>
        <MenuTrigger
          render={
            <button
              type='button'
              id={triggerId}
              aria-label={t('components.breadcrumb.subItemsAriaLabel')}
              aria-labelledby={`${itemId} ${triggerId}`}
              className={subItemsTriggerStyles}
            >
              <ChevronDown size={16} aria-hidden='true' />
            </button>
          }
        />
        <MenuContent>{subItems}</MenuContent>
      </Menu>
    </span>
  );
}
