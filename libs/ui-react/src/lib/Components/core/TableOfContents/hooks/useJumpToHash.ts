import type { RefObject } from 'react';
import { useEffect, useRef } from 'react';
import { getHashId } from '../utils/location';
import { getScrollMetrics, isScrolledToTop } from '../utils/measure';

type UseJumpToHashOptions = {
  ids: string[];
  scrollContainerRef?: RefObject<HTMLElement | null>;
  jumpTo: (id: string) => void;
};

/**
 * Once the first ids register, jumps to the section in the URL hash, so a
 * shared link opens on it even when the page renders after the browser looked
 * for it. Skipped when the hash is not a tracked section, or when the page has
 * already moved: the browser restored a position or jumped there itself.
 *
 * @internal
 */
export const useJumpToHash = ({
  ids,
  scrollContainerRef,
  jumpTo,
}: UseJumpToHashOptions): void => {
  const checkedRef = useRef(false);

  useEffect(() => {
    if (checkedRef.current || ids.length === 0) return;
    checkedRef.current = true;

    const id = getHashId();
    if (id === undefined || !ids.includes(id)) return;
    const scrollRoot = scrollContainerRef?.current ?? null;
    if (!isScrolledToTop(getScrollMetrics(scrollRoot))) return;
    jumpTo(id);
  }, [ids, scrollContainerRef, jumpTo]);
};
