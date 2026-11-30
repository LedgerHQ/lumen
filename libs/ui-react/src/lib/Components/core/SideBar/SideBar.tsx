import { cn } from '@ledgerhq/lumen-design-core/cn';
import {
  createSafeContext,
  useDisabledContext,
} from '@ledgerhq/lumen-utils-shared';
import { cva } from 'class-variance-authority';
import type { ReactElement } from 'react';
import { useCallback } from 'react';
import { useCommonTranslation } from '../../../../translations';
import { useControllableState } from '../../../../utils/useControllableState';
import { useRender } from '../../../../utils/useRender';
import { ExpandRight, ExpandLeft } from '../../symbols';
import { Tooltip, TooltipContent, TooltipTrigger } from '../Tooltip/Tooltip';
import type {
  SideBarContextValue,
  SideBarProps,
  SideBarLeadingProps,
  SideBarTrailingProps,
  SideBarItemProps,
  SideBarCollapseToggleProps,
  SideBarValue,
} from './types';

const [SideBarProvider, useSideBarContext] =
  createSafeContext<SideBarContextValue>('SideBar');

const sideBarVariants = {
  root: cva(
    [
      'flex h-full flex-col justify-between gap-16 overflow-y-auto rounded-xl bg-surface-transparent p-16',
      'transition-[width] duration-300 ease-in-out',
      'scrollbar-none',
    ],
    {
      variants: {
        collapsed: {
          true: 'w-[76px]',
          false: 'w-208',
        },
      },
      defaultVariants: {
        collapsed: false,
      },
    },
  ),
  section: cva(['flex flex-col gap-16']),
  item: cva(
    [
      'flex h-44 w-full cursor-pointer items-center overflow-hidden rounded-md p-12',
      'transition-all duration-300',
      'focus-visible:outline-2 focus-visible:outline-focus',
    ],
    {
      variants: {
        active: {
          true: 'bg-muted-transparent body-2-semi-bold text-base hover:bg-muted-transparent-hover active:bg-muted-transparent-pressed',
          false:
            'bg-base-transparent body-2 text-muted hover:bg-base-transparent-hover active:bg-base-transparent-pressed',
        },
        disabled: {
          true: 'cursor-default text-disabled hover:bg-base-transparent active:bg-base-transparent',
          false: '',
        },
      },
      defaultVariants: {
        active: false,
        disabled: false,
      },
    },
  ),
};

/**
 * A responsive sidebar navigation component with collapsible functionality.
 * Uses a composite pattern for maximum flexibility with value-based selection.
 *
 * @see {@link https://ldls.vercel.app/?path=/docs/react-sidebar--docs Storybook}
 *
 * @example
 * const [active, setActive] = useState('home');
 *
 * <SideBar active={active} onActiveChange={setActive}>
 *   <SideBarLeading>
 *     <SideBarItem value="home" icon={Home} activeIcon={HomeFill} label="Home" />
 *     <SideBarItem value="wallet" icon={Wallet} activeIcon={Wallet} label="Wallet" />
 *   </SideBarLeading>
 *   <SideBarTrailing>
 *     <SideBarItem value="settings" icon={SettingsAlt} activeIcon={SettingsAlt2} label="Settings" />
 *     <SideBarCollapseToggle />
 *   </SideBarTrailing>
 * </SideBar>
 */
export const SideBar = <T extends SideBarValue = SideBarValue>({
  ref,
  collapsed: controlledCollapsed,
  defaultCollapsed = false,
  onCollapsedChange,
  active: controlledActive,
  defaultActive,
  onActiveChange,
  children,
  className,
  ...props
}: SideBarProps<T>) => {
  const { t } = useCommonTranslation();
  const [collapsed, setCollapsed] = useControllableState({
    prop: controlledCollapsed,
    defaultProp: defaultCollapsed,
    onChange: onCollapsedChange,
  });

  const [active, setActive] = useControllableState<string>({
    prop: controlledActive,
    defaultProp: defaultActive ?? '',
    onChange: onActiveChange
      ? (value) => onActiveChange(value as T)
      : undefined,
  });

  return (
    <SideBarProvider
      value={{ collapsed, setCollapsed, active, onActiveChange: setActive }}
    >
      <nav
        ref={ref}
        className={cn(sideBarVariants.root({ collapsed }), className)}
        aria-label={t('components.sideBar.navigationAriaLabel')}
        {...props}
      >
        {children}
      </nav>
    </SideBarProvider>
  );
};

/**
 * Container for the leading (top) section of the sidebar.
 * Typically contains the main navigation items.
 */
export const SideBarLeading = ({
  ref,
  children,
  className,
  ...props
}: SideBarLeadingProps) => {
  return (
    <div
      ref={ref}
      className={cn(sideBarVariants.section(), className)}
      {...props}
    >
      {children}
    </div>
  );
};

/**
 * Container for the trailing (bottom) section of the sidebar.
 * Typically contains secondary navigation items and settings.
 * Uses `mt-auto` to push itself and the footer to the bottom.
 */
export const SideBarTrailing = ({
  ref,
  children,
  className,
  ...props
}: SideBarTrailingProps) => {
  return (
    <div
      ref={ref}
      className={cn('mt-auto', sideBarVariants.section(), className)}
      {...props}
    >
      {children}
    </div>
  );
};

/**
 * A navigation item within the sidebar.
 * Supports active state via value matching, icons, labels, and optional click handling.
 *
 * @example
 * // Basic usage with value-based selection
 * <SideBar active={active} onActiveChange={setActive}>
 *   <SideBarLeading>
 *     <SideBarItem value="home" icon={Home} activeIcon={HomeFill} label="Home" />
 *   </SideBarLeading>
 * </SideBar>
 *
 * @example
 * // Rendered as a router link
 * <SideBarItem value="home" icon={Home} activeIcon={HomeFill} label="Home" render={<RouterLink to="/" />} />
 *
 * @example
 * // With custom label content
 * <SideBarItem
 *   value="wallet"
 *   icon={Wallet}
 *   activeIcon={Wallet}
 *   label={<><span>Wallet</span><Tag color="accent" label="new" /></>}
 *   tooltipContent="Wallet"
 * />
 */
export const SideBarItem = <T extends SideBarValue = SideBarValue>({
  ref,
  value,
  icon: Icon,
  activeIcon: ActiveIcon,
  label,
  tooltipContent: tooltipContentProp,
  disabled: disabledProp = false,
  className,
  onClick,
  render,
  ...props
}: SideBarItemProps<T>) => {
  const disabled = useDisabledContext({
    consumerName: 'SideBarItem',
    mergeWith: { disabled: disabledProp },
  });
  const { collapsed, active, onActiveChange } = useSideBarContext({
    consumerName: 'SideBarItem',
    contextRequired: true,
  });

  const isActive = active === value;
  const IconComponent = isActive ? ActiveIcon : Icon;
  const tooltipContent = tooltipContentProp ?? label;

  const handleClick = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      if (disabled) return;
      onClick?.(event);
      onActiveChange?.(value);
    },
    [disabled, onClick, onActiveChange, value],
  );

  const content = (
    <>
      <IconComponent size={20} />
      {label != null && <span className='translate-x-8 truncate'>{label}</span>}
    </>
  );

  const item = useRender({
    render,
    defaultTagName: 'button',
    ref,
    props: {
      ...(render ? {} : { type: 'button' as const }),
      disabled,
      onClick: handleClick,
      className: cn(
        sideBarVariants.item({ active: isActive, disabled }),
        className,
      ),
      'aria-current': isActive ? 'page' : undefined,
      ...props,
      children: content,
    },
  });

  return (
    <Tooltip open={collapsed ? undefined : false}>
      <TooltipTrigger render={item} />
      <TooltipContent side='right' sideOffset={8}>
        {tooltipContent}
      </TooltipContent>
    </Tooltip>
  );
};

/**
 * Collapse toggle button for the sidebar.
 * Place inside SideBarTrailing to allow users to collapse/expand the sidebar.
 *
 * @example
 * <SideBarTrailing>
 *   <SideBarCollapseToggle />
 * </SideBarTrailing>
 */
export const SideBarCollapseToggle = ({
  className,
  tooltipContent: tooltipContentProp,
  ...props
}: SideBarCollapseToggleProps) => {
  const { t } = useCommonTranslation();
  const { collapsed, setCollapsed } = useSideBarContext({
    consumerName: 'SideBarCollapseToggle',
    contextRequired: true,
  });

  const handleToggle = useCallback(() => {
    setCollapsed(!collapsed);
  }, [collapsed, setCollapsed]);

  const Icon = collapsed ? ExpandRight : ExpandLeft;

  const buttonContent = (
    <button
      type='button'
      onClick={handleToggle}
      className={cn(
        sideBarVariants.item({ active: false, disabled: false }),
        className,
      )}
      aria-label={
        collapsed
          ? t('components.sideBar.expandAriaLabel')
          : t('components.sideBar.collapseAriaLabel')
      }
      {...props}
    >
      <Icon size={20} />
    </button>
  );

  const tooltipContent =
    tooltipContentProp ?? t('components.sideBar.collapseAriaLabel');

  return (
    <Tooltip open={collapsed ? undefined : false}>
      <TooltipTrigger render={buttonContent} />
      <TooltipContent side='right' sideOffset={8}>
        {tooltipContent}
      </TooltipContent>
    </Tooltip>
  );
};

export function createSideBar<T extends SideBarValue = never>(): {
  SideBar: (props: SideBarProps<T>) => ReactElement;
  SideBarLeading: (props: SideBarLeadingProps) => ReactElement;
  SideBarTrailing: (props: SideBarTrailingProps) => ReactElement;
  SideBarItem: (props: SideBarItemProps<T>) => ReactElement;
  SideBarCollapseToggle: (props: SideBarCollapseToggleProps) => ReactElement;
} {
  return {
    SideBar,
    SideBarLeading,
    SideBarTrailing,
    SideBarItem,
    SideBarCollapseToggle,
  };
}
