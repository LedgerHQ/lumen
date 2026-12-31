import { useCallback } from 'react';
import { useControllableState } from '../../../../utils/useControllableState';

type UseSideBarExpandedParams = {
  expanded?: string[];
  defaultExpanded?: string[];
  onExpandedChange?: (expanded: string[]) => void;
};

type UseSideBarExpandedResult = {
  isExpanded: (value: string) => boolean;
  setGroupExpanded: (value: string, open: boolean) => void;
};

/**
 * Open groups (sub-menus and sections) of a SideBar, as one list of values.
 */
export function useSideBarExpanded({
  expanded: controlledExpanded,
  defaultExpanded,
  onExpandedChange,
}: UseSideBarExpandedParams): UseSideBarExpandedResult {
  const [expanded, setExpanded] = useControllableState<string[]>({
    prop: controlledExpanded,
    defaultProp: defaultExpanded ?? [],
    onChange: onExpandedChange,
  });

  const isExpanded = useCallback(
    (value: string) => expanded.includes(value),
    [expanded],
  );

  const setGroupExpanded = useCallback(
    (value: string, open: boolean) => {
      if (open === expanded.includes(value)) return;
      setExpanded(
        open ? [...expanded, value] : expanded.filter((item) => item !== value),
      );
    },
    [expanded, setExpanded],
  );

  return { isExpanded, setGroupExpanded };
}
