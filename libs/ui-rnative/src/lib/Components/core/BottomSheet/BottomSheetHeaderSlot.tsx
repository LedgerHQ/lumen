import type { BottomSheetVariables } from '@gorhom/bottom-sheet/lib/typescript/types';
import type { ComponentRef, FC, ReactNode, Ref } from 'react';
import { useLayoutEffect, useSyncExternalStore } from 'react';
import type { View } from 'react-native';

type HandleProps = BottomSheetVariables & {
  ref?: Ref<ComponentRef<typeof View>>;
};

/**
 * Carries a sticky header from the sheet content to the handle, which gorhom
 * keeps above the scrolling content and counts in dynamic sizing.
 *
 * Context can't do this: `BottomSheetModal` renders the sheet through
 * `@gorhom/portal`, so the handle is not a descendant of our provider. The
 * handle component must also keep its identity, or gorhom remounts it, so the
 * header is published to it rather than passed as a prop.
 */
export type BottomSheetHeaderSlot = {
  subscribe: (listener: () => void) => () => void;
  getHeader: () => ReactNode;
  /** Whether a handle is mounted to render the header. */
  hasHost: () => boolean;
  setHeader: (owner: object, header: ReactNode) => void;
  clearHeader: (owner: object) => void;
  /** Registers a mounted handle; returns its unregister function. */
  addHost: () => () => void;
};

export const createHeaderSlot = (): BottomSheetHeaderSlot => {
  let owner: object | null = null;
  let header: ReactNode = null;
  let hosts = 0;
  const listeners = new Set<() => void>();
  const notify = (): void => {
    listeners.forEach((listener) => listener());
  };

  return {
    subscribe: (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    getHeader: () => header,
    hasHost: () => hosts > 0,
    setHeader: (nextOwner, nextHeader) => {
      owner = nextOwner;
      header = nextHeader;
      notify();
    },
    clearHeader: (leavingOwner) => {
      // A header that unmounts after another one took the slot leaves it alone.
      if (owner !== leavingOwner) {
        return;
      }
      owner = null;
      header = null;
      notify();
    },
    addHost: () => {
      hosts += 1;
      notify();
      return () => {
        hosts -= 1;
        notify();
      };
    },
  };
};

/**
 * Wraps a handle so it also renders the sticky header of its sheet. Create it
 * once per sheet: a new component on each render would remount the handle.
 */
export const createHandleWithHeader = (
  slot: BottomSheetHeaderSlot,
  Grip: FC<HandleProps>,
): FC<HandleProps> => {
  const HandleWithHeader = (props: HandleProps) => {
    const header = useSyncExternalStore(
      slot.subscribe,
      slot.getHeader,
      slot.getHeader,
    );
    useLayoutEffect(() => slot.addHost(), []);

    return (
      <>
        <Grip {...props} />
        {header}
      </>
    );
  };
  return HandleWithHeader;
};
