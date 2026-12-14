import { cn } from '@ledgerhq/lumen-design-core/cn';
import { Disclosure } from './Disclosure/Disclosure';
import {
  SideBarLevelProvider,
  useSideBarContext,
  useSideBarItemContext,
} from './sideBarContext';
import { sideBarVariants } from './sideBarVariants';
import type { SideBarSubMenuProps } from './types';

/**
 * Nested items of a SideBarItem. Place it as the item's children: the item
 * becomes a group with an open/close chevron. Nest as many levels as needed.
 *
 * @example
 * <SideBarItem value="getting-started" label="Getting started">
 *   <SideBarSubMenu>
 *     <SideBarItem value="install" label="Install" />
 *     <SideBarItem value="theming" label="Theming" />
 *   </SideBarSubMenu>
 * </SideBarItem>
 */
export const SideBarSubMenu = ({
  children,
  className,
  ...props
}: SideBarSubMenuProps) => {
  const { density, rail } = useSideBarContext({
    consumerName: 'SideBarSubMenu',
    contextRequired: true,
  });
  const { value, expanded, panelId, labelId, depth } = useSideBarItemContext({
    consumerName: 'SideBarSubMenu',
    contextRequired: true,
  });

  return (
    <Disclosure
      open={expanded && !rail}
      id={panelId}
      role='group'
      aria-labelledby={labelId}
      data-sidebar-submenu=''
    >
      <div
        className={cn(sideBarVariants.subMenu({ density }), className)}
        {...props}
      >
        <SideBarLevelProvider
          value={{ depth: depth + 1, parent: value, inTree: true }}
        >
          {children}
        </SideBarLevelProvider>
      </div>
    </Disclosure>
  );
};
