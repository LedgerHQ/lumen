import { cn } from '@ledgerhq/lumen-design-core/cn';
import { useDisabledContext } from '@ledgerhq/lumen-utils-shared';
import type { MouseEvent } from 'react';
import { useCallback, useId } from 'react';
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
  leadingContent,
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

  const isGroup = children != null;
  if (isGroup) registerGroup(value, parent);
  const expanded = isGroup && isExpanded(value);

  const isActive = active === value;
  const IconComponent = (isActive && ActiveIcon) || Icon;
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
        standalone: !isGroup && !inTree,
      }),
      children: (
        <>
          {leadingContent ??
            (IconComponent && <IconComponent size={20} className='shrink-0' />)}
          {label != null && (
            <span id={labelId} className='min-w-0 flex-1 truncate'>
              {label}
            </span>
          )}
          {trailingContent != null && (
            <span
              className={cn('flex shrink-0 items-center', rail && 'hidden')}
            >
              {trailingContent}
            </span>
          )}
        </>
      ),
    },
  });

  let chevronSlot = null;
  if (isGroup) {
    chevronSlot = (
      <InteractiveIcon
        type='button'
        iconType='stroked'
        appearance='muted'
        icon={ChevronRight}
        size={16}
        disabled={disabled}
        aria-expanded={expanded}
        aria-controls={panelId}
        aria-labelledby={label == null ? undefined : labelId}
        onClick={handleToggle}
        className={cn(
          sideBarVariants.chevron({ open: expanded }),
          rail && 'hidden',
        )}
      />
    );
  } else if (inTree) {
    chevronSlot = (
      <span aria-hidden className={cn('size-20 shrink-0', rail && 'hidden')} />
    );
  }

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
        {chevronSlot}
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
            labelId: label == null ? undefined : labelId,
            depth,
          }}
        >
          {children}
        </SideBarItemProvider>
      )}
    </div>
  );
};
