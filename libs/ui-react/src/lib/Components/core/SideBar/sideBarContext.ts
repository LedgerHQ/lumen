import { createSafeContext } from '@ledgerhq/lumen-utils-shared';
import type { SideBarContextValue } from './types';

export const [SideBarProvider, useSideBarContext] =
  createSafeContext<SideBarContextValue>('SideBar');

export type SideBarLevelContextValue = {
  /** Nesting depth of the items below: 0 at the top, +1 per sub-menu. */
  depth: number;
  /** The group these items belong to, or `null` at the top. */
  parent: string | null;
  /** Inside a tree (a section or a sub-menu): rows keep a chevron slot so labels align. */
  inTree: boolean;
};

export const [SideBarLevelProvider, useSideBarLevelContext] =
  createSafeContext<SideBarLevelContextValue>('SideBarLevel', {
    depth: 0,
    parent: null,
    inTree: false,
  });

export type SideBarItemContextValue = {
  value: string;
  expanded: boolean;
  panelId: string;
  labelId: string | undefined;
  depth: number;
};

export const [SideBarItemProvider, useSideBarItemContext] =
  createSafeContext<SideBarItemContextValue>('SideBarItem');
