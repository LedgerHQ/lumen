import { cn } from '@ledgerhq/lumen-design-core/cn';
import { createSafeContext } from '@ledgerhq/lumen-utils-shared';
import { cva } from 'class-variance-authority';
import type { ReactElement, ReactNode, Ref } from 'react';
import { Children, cloneElement, Fragment, isValidElement } from 'react';
import { useCommonTranslation } from '../../../../translations';
import { useRender } from '../../../../utils/useRender';
import { ChevronRight } from '../../symbols';
import { Menu, MenuContent, MenuLinkItem, MenuTrigger } from '../Menu';
import type {
  BreadcrumbItemProps,
  BreadcrumbItemState,
  BreadcrumbProps,
  BreadcrumbSize,
} from './types';

const [BreadcrumbProvider, useBreadcrumbContext] = createSafeContext<{
  size: BreadcrumbSize;
  isLast: boolean;
}>('Breadcrumb');

const itemStyles = cva(
  'inline-flex max-w-full items-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus',
  {
    variants: {
      size: {
        sm: 'gap-4 body-2-semi-bold',
        md: 'gap-8 body-1-semi-bold',
      },
      active: {
        true: 'text-base',
        false:
          'cursor-pointer text-muted underline-offset-2 hover:text-muted-hover hover:underline active:text-muted-pressed',
      },
    },
  },
);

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
  const items = flattenItems(children);
  // The first item stays visible, so it takes one of the `maxItems` slots.
  const hiddenCount =
    maxItems === undefined
      ? 0
      : items.length - Math.max(Math.floor(maxItems), 2);
  const hiddenItems = hiddenCount > 0 ? items.splice(1, hiddenCount) : [];

  const separator = (
    <ChevronRight
      size={size === 'sm' ? 12 : 16}
      className='text-muted rtl:-scale-x-100'
    />
  );

  return (
    <nav
      aria-label={ariaLabel ?? t('components.breadcrumb.navigationAriaLabel')}
      {...props}
    >
      <ol className='flex flex-wrap items-center gap-x-8 gap-y-4'>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <Fragment key={item.key}>
              <li className='flex items-center gap-8'>
                <BreadcrumbProvider value={{ size, isLast }}>
                  {item}
                </BreadcrumbProvider>
                {!isLast && separator}
              </li>
              {index === 0 && hiddenItems.length > 0 && (
                <li className='flex items-center gap-8'>
                  <Menu>
                    <MenuTrigger
                      render={
                        <button
                          type='button'
                          aria-label={t(
                            'components.breadcrumb.showPathAriaLabel',
                          )}
                          className={itemStyles({ size, active: false })}
                        >
                          <span aria-hidden='true'>…</span>
                        </button>
                      }
                    />
                    <MenuContent>
                      {hiddenItems.map(({ key, props: itemProps }) => {
                        const {
                          render,
                          active,
                          className: _className,
                          ref,
                          href,
                          ...linkProps
                        } = itemProps;
                        return (
                          <MenuLinkItem
                            key={key}
                            ref={ref as Ref<HTMLAnchorElement>}
                            aria-current={active ? 'page' : undefined}
                            {...linkProps}
                            {...(active
                              ? { render: <span /> }
                              : {
                                  href,
                                  render:
                                    typeof render === 'function'
                                      ? (renderProps, state) =>
                                          render(renderProps, {
                                            ...state,
                                            active: false,
                                          })
                                      : render,
                                })}
                          />
                        );
                      })}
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
 * item's entry when it is collapsed into the overflow menu.
 *
 * @example
 * <BreadcrumbItem href='/accounts'>Accounts</BreadcrumbItem>
 *
 * // With a router link
 * <BreadcrumbItem render={<RouterLink to='/accounts' />}>Accounts</BreadcrumbItem>
 */
export function BreadcrumbItem({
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

  return useRender<BreadcrumbItemState, HTMLElement>({
    render: active ? undefined : render,
    defaultTagName: active ? 'span' : 'a',
    ref,
    state: { active },
    props: {
      ...props,
      ...(active ? { 'aria-current': 'page' } : { href }),
      className: cn(itemStyles({ size, active }), className),
    },
  });
}
