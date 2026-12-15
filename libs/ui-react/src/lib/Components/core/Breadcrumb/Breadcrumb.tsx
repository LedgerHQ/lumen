import { cn } from '@ledgerhq/lumen-design-core/cn';
import { createSafeContext } from '@ledgerhq/lumen-utils-shared';
import { cva } from 'class-variance-authority';
import { Children, isValidElement } from 'react';
import type { ReactElement } from 'react';
import { useCommonTranslation } from '../../../../translations';
import { useRender } from '../../../../utils/useRender';
import type { RenderProp } from '../../../../utils/useRender';
import { ChevronRight } from '../../symbols';
import type { IconSize } from '../../symbols/Icon';
import { linkVariants } from '../Link/linkVariants';
import { Menu, MenuContent, MenuLinkItem, MenuTrigger } from '../Menu';
import type { MenuLinkItemProps } from '../Menu';
import type {
  BreadcrumbContextValue,
  BreadcrumbItemProps,
  BreadcrumbItemState,
  BreadcrumbProps,
  BreadcrumbSize,
} from './types';

const [BreadcrumbProvider, useBreadcrumbContext] =
  createSafeContext<BreadcrumbContextValue>('Breadcrumb');

const itemVariants = cva('', {
  variants: {
    active: {
      true: 'text-base',
      false: 'cursor-pointer underline-offset-2 hover:underline',
    },
  },
});

const separatorSizes: Record<BreadcrumbSize, IconSize> = {
  sm: 12,
  md: 16,
};

type BreadcrumbElement = ReactElement<BreadcrumbItemProps>;

function BreadcrumbSeparator({ size }: { size: BreadcrumbSize }) {
  return (
    <ChevronRight
      size={separatorSizes[size]}
      className='text-muted rtl:-scale-x-100'
    />
  );
}

const toMenuItemRender = (
  render: RenderProp<BreadcrumbItemState> | undefined,
): MenuLinkItemProps['render'] =>
  typeof render === 'function'
    ? (props, state) => render(props, { ...state, active: false })
    : render;

function BreadcrumbOverflow({
  items,
  size,
}: {
  items: BreadcrumbElement[];
  size: BreadcrumbSize;
}) {
  const { t } = useCommonTranslation();

  return (
    <li className='flex items-center gap-8'>
      <Menu>
        <MenuTrigger
          render={
            <button
              type='button'
              aria-label={t('components.breadcrumb.showPathAriaLabel')}
              className={cn(
                linkVariants({ appearance: 'gray', size, underline: false }),
                itemVariants({ active: false }),
              )}
            >
              <span aria-hidden='true'>…</span>
            </button>
          }
        />
        <MenuContent>
          {items.map(({ key, props }) => {
            const {
              children,
              render,
              active,
              className: _className,
              ref: _ref,
              ...linkProps
            } = props;
            return (
              <MenuLinkItem
                key={key}
                render={toMenuItemRender(render)}
                aria-current={active ? 'page' : undefined}
                {...linkProps}
              >
                {children}
              </MenuLinkItem>
            );
          })}
        </MenuContent>
      </Menu>
      <BreadcrumbSeparator size={size} />
    </li>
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
  size = 'md',
  maxItems,
  'aria-label': ariaLabel,
  ...props
}: BreadcrumbProps) {
  const { t } = useCommonTranslation();
  const items = Children.toArray(children).filter(
    (child): child is BreadcrumbElement => isValidElement(child),
  );
  const lastIndex = items.length - 1;

  // The first item stays visible, so it takes one of the `maxItems` slots.
  const trailingCount =
    maxItems === undefined
      ? items.length
      : Math.max(Math.floor(maxItems), 2) - 1;
  const collapseFrom = 1;
  const collapseTo = items.length - trailingCount;
  const isCollapsed = collapseTo > collapseFrom;

  const renderItem = (item: BreadcrumbElement, index: number): ReactElement => (
    <BreadcrumbProvider
      key={item.key}
      value={{ size, isLast: index === lastIndex }}
    >
      {item}
    </BreadcrumbProvider>
  );

  return (
    <nav
      aria-label={ariaLabel ?? t('components.breadcrumb.navigationAriaLabel')}
      {...props}
    >
      <ol className='flex flex-wrap items-center gap-x-8 gap-y-4'>
        {isCollapsed ? (
          <>
            {renderItem(items[0], 0)}
            <BreadcrumbOverflow
              items={items.slice(collapseFrom, collapseTo)}
              size={size}
            />
            {items
              .slice(collapseTo)
              .map((item, offset) => renderItem(item, collapseTo + offset))}
          </>
        ) : (
          items.map(renderItem)
        )}
      </ol>
    </nav>
  );
}

/**
 * One level of a `Breadcrumb` trail. Renders a link, or plain text marked
 * `aria-current="page"` when it is the current page (by default, the last item).
 *
 * Pass `render` to swap the link for a router link; the same value renders the
 * item's entry when it is collapsed into the overflow menu.
 *
 * @example
 * <BreadcrumbItem href='/accounts'>Accounts</BreadcrumbItem>
 *
 * // With a router link
 * <BreadcrumbItem render={<RouterLink to='/accounts' />}>Accounts</BreadcrumbItem>
 */
export function BreadcrumbItem({
  children,
  href,
  active: activeProp,
  render,
  className,
  ref,
  ...props
}: BreadcrumbItemProps) {
  const { size, isLast } = useBreadcrumbContext({
    consumerName: 'BreadcrumbItem',
    contextRequired: true,
  });
  const active = activeProp ?? isLast;
  const itemClassName = cn(
    linkVariants({
      appearance: active ? 'inherit' : 'gray',
      size,
      underline: false,
    }),
    itemVariants({ active }),
    className,
  );

  const element = useRender<BreadcrumbItemState, HTMLElement>({
    render: active ? undefined : render,
    defaultTagName: active ? 'span' : 'a',
    ref,
    state: { active },
    props: active
      ? {
          ...props,
          'aria-current': 'page',
          className: itemClassName,
          children,
        }
      : { ...props, href, className: itemClassName, children },
  });

  return (
    <li className='flex items-center gap-8'>
      {element}
      {!isLast && <BreadcrumbSeparator size={size} />}
    </li>
  );
}
