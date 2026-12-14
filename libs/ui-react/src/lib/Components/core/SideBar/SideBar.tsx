import { cn } from '@ledgerhq/lumen-design-core/cn';
import type { CSSProperties, ReactElement } from 'react';
import { useCallback } from 'react';
import { useCommonTranslation } from '../../../../translations';
import { useControllableState } from '../../../../utils/useControllableState';
import { ExpandRight, ExpandLeft } from '../../symbols';
import { InteractiveIcon } from '../InteractiveIcon';
import { Tooltip, TooltipContent, TooltipTrigger } from '../Tooltip/Tooltip';
import { SideBarProvider, useSideBarContext } from './sideBarContext';
import { SideBarItem } from './SideBarItem';
import {
  SideBarSection,
  SideBarSectionContent,
  SideBarSectionHeader,
  SideBarSectionTitle,
  SideBarSectionTrailing,
} from './SideBarSection/SideBarSection';
import { SideBarSubMenu } from './SideBarSubMenu';
import { sideBarVariants } from './sideBarVariants';
import type {
  SideBarProps,
  SideBarHeaderProps,
  SideBarLeadingProps,
  SideBarTrailingProps,
  SideBarItemProps,
  SideBarCollapseToggleProps,
  SideBarValue,
  SideBarSubMenuProps,
  SideBarSectionProps,
  SideBarSectionHeaderProps,
  SideBarSectionTitleProps,
  SideBarSectionTrailingProps,
  SideBarSectionContentProps,
} from './types';
import { useSideBarExpanded } from './useSideBarExpanded';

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
export function SideBar<T extends SideBarValue = SideBarValue>({
  appearance = 'surface',
  width = 208,
  density = 'expanded',
  collapseMode = 'rail',
  collapsed: controlledCollapsed,
  defaultCollapsed = false,
  onCollapsedChange,
  active: controlledActive,
  defaultActive,
  onActiveChange,
  expanded,
  defaultExpanded,
  onExpandedChange,
  multiple = true,
  children,
  className,
  style,
  ...props
}: SideBarProps<T>) {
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

  const { isExpanded, setGroupExpanded, registerGroup } = useSideBarExpanded({
    expanded,
    defaultExpanded,
    onExpandedChange: onExpandedChange
      ? (values) => onExpandedChange(values as T[])
      : undefined,
    multiple,
  });

  return (
    <SideBarProvider
      value={{
        collapsed,
        rail: collapsed && collapseMode === 'rail',
        collapseMode,
        setCollapsed,
        active,
        onActiveChange: setActive,
        density,
        isExpanded,
        setGroupExpanded,
        registerGroup,
      }}
    >
      <nav
        className={cn(
          sideBarVariants.root({
            appearance,
            density,
            collapsed,
            collapseMode,
          }),
          className,
        )}
        style={{ '--sidebar-width': `${width}px`, ...style } as CSSProperties}
        inert={collapsed && collapseMode === 'hidden'}
        aria-label={t('components.sideBar.navigationAriaLabel')}
        {...props}
      >
        {children}
      </nav>
    </SideBarProvider>
  );
}

/**
 * Top of the sidebar, above the items: search, collapse toggle, divider. Stays in view while the items scroll. Hidden in the rail.
 */
export const SideBarHeader = ({
  children,
  className,
  ...props
}: SideBarHeaderProps) => {
  const { density, rail } = useSideBarContext({
    consumerName: 'SideBarHeader',
    contextRequired: true,
  });

  return (
    <div
      className={cn(
        sideBarVariants.header({ density }),
        rail && 'hidden',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
};

/**
 * Container for the leading (top) section of the sidebar.
 * Typically contains the main navigation items.
 */
export function SideBarLeading({
  children,
  className,
  ...props
}: SideBarLeadingProps) {
  const { density } = useSideBarContext({
    consumerName: 'SideBarLeading',
    contextRequired: false,
  });

  return (
    <div
      className={cn(
        'scrollbar-none min-h-0 flex-1 overflow-y-auto',
        sideBarVariants.section({ density }),
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/**
 * Container for the trailing (bottom) section of the sidebar.
 * Typically contains secondary navigation items and settings.
 * Uses `mt-auto` to push itself and the footer to the bottom.
 */
export function SideBarTrailing({
  children,
  className,
  ...props
}: SideBarTrailingProps) {
  const { density } = useSideBarContext({
    consumerName: 'SideBarTrailing',
    contextRequired: false,
  });

  return (
    <div
      className={cn('mt-auto', sideBarVariants.section({ density }), className)}
      {...props}
    >
      {children}
    </div>
  );
}

/**
 * Collapse toggle button for the sidebar.
 * Collapses to the icon rail. When `collapseMode` is `hidden`, renders as an icon button that hides the sidebar; reopen it from a button outside.
 *
 * @example
 * <SideBarTrailing>
 *   <SideBarCollapseToggle />
 * </SideBarTrailing>
 */
export function SideBarCollapseToggle({
  className,
  tooltipContent: tooltipContentProp,
  ...props
}: SideBarCollapseToggleProps) {
  const { t } = useCommonTranslation();
  const { collapsed, rail, collapseMode, setCollapsed, density } =
    useSideBarContext({
      consumerName: 'SideBarCollapseToggle',
      contextRequired: true,
    });

  const handleToggle = useCallback(() => {
    setCollapsed(!collapsed);
  }, [collapsed, setCollapsed]);

  if (collapseMode === 'hidden') {
    return (
      <InteractiveIcon
        type='button'
        iconType='stroked'
        icon={ExpandLeft}
        size={20}
        aria-label={t('components.sideBar.collapseAriaLabel')}
        onClick={() => setCollapsed(true)}
        className={cn('self-start', className)}
        {...props}
      />
    );
  }

  const Icon = collapsed ? ExpandRight : ExpandLeft;

  const buttonContent = (
    <button
      type='button'
      onClick={handleToggle}
      className={cn(
        sideBarVariants.itemRow({ density, active: false, disabled: false }),
        'cursor-pointer outline-2 -outline-offset-2 outline-focus outline-none focus-visible:outline-solid',
        density === 'expanded' ? 'p-12' : 'px-12',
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
    <Tooltip open={rail ? undefined : false}>
      <TooltipTrigger asChild>{buttonContent}</TooltipTrigger>
      <TooltipContent side='right' sideOffset={8}>
        {tooltipContent}
      </TooltipContent>
    </Tooltip>
  );
}

export function createSideBar<T extends SideBarValue = never>(): {
  SideBar: (props: SideBarProps<T>) => ReactElement;
  SideBarHeader: (props: SideBarHeaderProps) => ReactElement;
  SideBarLeading: (props: SideBarLeadingProps) => ReactElement;
  SideBarTrailing: (props: SideBarTrailingProps) => ReactElement;
  SideBarItem: (props: SideBarItemProps<T>) => ReactElement;
  SideBarSubMenu: (props: SideBarSubMenuProps) => ReactElement;
  SideBarSection: (props: SideBarSectionProps<T>) => ReactElement;
  SideBarSectionHeader: (props: SideBarSectionHeaderProps) => ReactElement;
  SideBarSectionTitle: (props: SideBarSectionTitleProps) => ReactElement;
  SideBarSectionTrailing: (props: SideBarSectionTrailingProps) => ReactElement;
  SideBarSectionContent: (props: SideBarSectionContentProps) => ReactElement;
  SideBarCollapseToggle: (props: SideBarCollapseToggleProps) => ReactElement;
} {
  return {
    SideBar,
    SideBarHeader,
    SideBarLeading,
    SideBarTrailing,
    SideBarItem,
    SideBarSubMenu,
    SideBarSection,
    SideBarSectionHeader,
    SideBarSectionTitle,
    SideBarSectionTrailing,
    SideBarSectionContent,
    SideBarCollapseToggle,
  };
}
