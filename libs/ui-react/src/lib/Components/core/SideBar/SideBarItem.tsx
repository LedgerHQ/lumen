import { cn } from '@ledgerhq/lumen-design-core/cn';
import type { Density } from '@ledgerhq/lumen-utils-shared';
import { useDisabledContext } from '@ledgerhq/lumen-utils-shared';
import type { MouseEvent, ReactNode } from 'react';
import { Children, useCallback, useId } from 'react';
import { useRender } from '../../../../utils/useRender';
import { ChevronRight } from '../../symbols';
import { InteractiveIcon } from '../InteractiveIcon';
import { Tooltip, TooltipContent, TooltipTrigger } from '../Tooltip/Tooltip';
import {
  SideBarItemProvider,
  useSideBarContext,
  useSideBarLevelContext,
} from './sideBarContext';
import { sideBarVariants } from './sideBarVariants';
import type { SideBarItemProps, SideBarValue } from './types';

// Figma draws three levels; deeper ones keep the third level's indent.
const MAX_INDENT_DEPTH = 2;

type SideBarItemContentProps = {
  leading: ReactNode;
  label: ReactNode;
  labelId: string;
  trailing: ReactNode;
  rail: boolean;
};

const SideBarItemContent = ({
  leading,
  label,
  labelId,
  trailing,
  rail,
}: SideBarItemContentProps) => (
  <>
    {leading}
    {label != null && (
      <span id={labelId} className='min-w-0 flex-1 truncate'>
        {label}
      </span>
    )}
    {trailing != null && (
      <span className={cn('flex shrink-0 items-center', rail && 'hidden')}>
        {trailing}
      </span>
    )}
  </>
);

type SideBarItemSlotProps = {
  leading: ReactNode;
  isGroup: boolean;
  expanded: boolean;
  disabled: boolean;
  panelId: string;
  labelledBy: string | undefined;
  density: Density;
  rail: boolean;
  onToggle: () => void;
};

const SideBarItemSlot = ({
  leading,
  isGroup,
  expanded,
  disabled,
  panelId,
  labelledBy,
  density,
  rail,
  onToggle,
}: SideBarItemSlotProps) => {
  const withLeading = leading != null;
  return (
    <span
      className={cn(
        sideBarVariants.itemSlot({ density, withLeading }),
        rail && 'hidden',
      )}
    >
      {withLeading && (
        <span
          aria-hidden={isGroup || undefined}
          className={cn('flex', isGroup && sideBarVariants.slotLeading())}
        >
          {leading}
        </span>
      )}
      {isGroup && (
        <InteractiveIcon
          type='button'
          iconType='stroked'
          appearance='muted'
          icon={ChevronRight}
          size={16}
          disabled={disabled}
          aria-expanded={expanded}
          aria-controls={panelId}
          aria-labelledby={labelledBy}
          onClick={onToggle}
          className={cn(
            sideBarVariants.chevron({ open: expanded, swap: withLeading }),
          )}
        />
      )}
    </span>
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
 * // As a router link
 * <SideBarItem value="install" label="Install" render={<NextLink href="/docs/install" />} />
 *
 * @example
 * // As a group with nested items
 * <SideBarItem value="getting-started" label="Getting started">
 *   <SideBarSubMenu>
 *     <SideBarItem value="install" label="Install" />
 *   </SideBarSubMenu>
 * </SideBarItem>
 */
export const SideBarItem = <T extends SideBarValue = SideBarValue>({
  value,
  icon: Icon,
  activeIcon: ActiveIcon,
  label,
  trailingContent,
  tooltipContent: tooltipContentProp,
  disabled: disabledProp = false,
  render,
  className,
  onClick,
  children,
  ...props
}: SideBarItemProps<T>) => {
  const disabled = useDisabledContext({
    consumerName: 'SideBarItem',
    mergeWith: { disabled: disabledProp },
  });
  const {
    rail,
    active,
    onActiveChange,
    density,
    isExpanded,
    setGroupExpanded,
    registerGroup,
  } = useSideBarContext({
    consumerName: 'SideBarItem',
    contextRequired: true,
  });
  const { depth, parent, inTree } = useSideBarLevelContext({
    consumerName: 'SideBarItem',
    contextRequired: true,
  });
  const panelId = useId();
  const labelId = useId();
  const labelledBy = label == null ? undefined : labelId;

  const isGroup = Children.toArray(children).length > 0;
  if (isGroup) registerGroup(value, parent);
  const expanded = isGroup && isExpanded(value);

  const isActive = active === value;
  const IconComponent = (isActive && ActiveIcon) || Icon;
  const leading = IconComponent && (
    <IconComponent
      size={density === 'compact' ? 16 : 20}
      className='shrink-0'
    />
  );
  const hasSlot = isGroup || inTree;
  const leadingInSlot = hasSlot && !rail && leading != null;
  const tooltipContent = tooltipContentProp ?? label;

  const handleClick = useCallback(
    (event: MouseEvent<HTMLElement>) => {
      if (disabled) {
        event.preventDefault();
        return;
      }
      onClick?.(event);
      onActiveChange?.(value);
      if (isGroup) setGroupExpanded(value, true);
    },
    [disabled, onClick, onActiveChange, value, isGroup, setGroupExpanded],
  );

  const handleToggle = useCallback(() => {
    setGroupExpanded(value, !expanded);
  }, [setGroupExpanded, value, expanded]);

  const action = useRender({
    render,
    defaultTagName: 'button',
    props: {
      ...(render
        ? { tabIndex: disabled ? -1 : undefined }
        : { type: 'button', disabled }),
      'aria-disabled': disabled || undefined,
      'data-sidebar-action': '',
      'aria-current': isActive ? 'page' : undefined,
      onClick: handleClick,
      className: sideBarVariants.itemAction({
        density,
        disabled,
        standalone: !hasSlot,
        leadingInSlot,
      }),
      children: (
        <SideBarItemContent
          leading={leadingInSlot ? null : leading}
          label={label}
          labelId={labelId}
          trailing={trailingContent}
          rail={rail}
        />
      ),
    },
  });

  return (
    <div
      data-sidebar-item=''
      data-active={isActive || undefined}
      data-disabled={disabled || undefined}
      data-expanded={isGroup ? expanded : undefined}
      className={cn('flex flex-col', className)}
      {...props}
    >
      <div
        className={cn(
          'group/row',
          sideBarVariants.itemRow({
            density,
            active: isActive,
            disabled,
          }),
          sideBarVariants.itemIndent({
            density,
            depth: Math.min(depth, MAX_INDENT_DEPTH) as 0 | 1 | 2,
          }),
        )}
      >
        {hasSlot && (
          <SideBarItemSlot
            leading={leadingInSlot ? leading : null}
            isGroup={isGroup}
            expanded={expanded}
            disabled={disabled}
            panelId={panelId}
            labelledBy={labelledBy}
            density={density}
            rail={rail}
            onToggle={handleToggle}
          />
        )}
        <Tooltip open={rail ? undefined : false}>
          <TooltipTrigger asChild>{action}</TooltipTrigger>
          <TooltipContent side='right' sideOffset={8}>
            {tooltipContent}
          </TooltipContent>
        </Tooltip>
      </div>
      {isGroup && (
        <SideBarItemProvider
          value={{
            value,
            expanded,
            panelId,
            labelId: labelledBy,
            depth,
          }}
        >
          {children}
        </SideBarItemProvider>
      )}
    </div>
  );
};
