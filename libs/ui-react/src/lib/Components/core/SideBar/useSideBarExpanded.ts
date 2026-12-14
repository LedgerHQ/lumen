import { useCallback, useRef } from 'react';
import { useControllableState } from '../../../../utils/useControllableState';

type UseSideBarExpandedParams = {
  expanded?: string[];
  defaultExpanded?: string[];
  onExpandedChange?: (expanded: string[]) => void;
  multiple: boolean;
};

type UseSideBarExpandedResult = {
  isExpanded: (value: string) => boolean;
  setGroupExpanded: (value: string, open: boolean) => void;
  registerGroup: (value: string, parent: string | null) => void;
};

/**
 * Open groups (sub-menus and sections) of a SideBar, as one list of values.
 * With `multiple` off, opening a group closes the other groups of its level.
 */
export const useSideBarExpanded = ({
  expanded: controlledExpanded,
  defaultExpanded,
  onExpandedChange,
  multiple,
}: UseSideBarExpandedParams): UseSideBarExpandedResult => {
  const [expanded, setExpanded] = useControllableState<string[]>({
    prop: controlledExpanded,
    defaultProp: defaultExpanded ?? [],
    onChange: onExpandedChange,
  });

  const parents = useRef(new Map<string, string | null>());

  const registerGroup = useCallback((value: string, parent: string | null) => {
    parents.current.set(value, parent);
  }, []);

  const isExpanded = useCallback(
    (value: string) => expanded.includes(value),
    [expanded],
  );

  const setGroupExpanded = useCallback(
    (value: string, open: boolean) => {
      if (open === expanded.includes(value)) return;
      if (!open) {
        setExpanded(expanded.filter((item) => item !== value));
        return;
      }
      const parent = parents.current.get(value) ?? null;
      const kept = multiple
        ? expanded
        : expanded.filter(
            (item) => (parents.current.get(item) ?? null) !== parent,
          );
      setExpanded([...kept, value]);
    },
    [expanded, multiple, setExpanded],
  );

  return { isExpanded, setGroupExpanded, registerGroup };
};
