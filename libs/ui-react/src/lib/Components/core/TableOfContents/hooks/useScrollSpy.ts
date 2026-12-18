import { useCallback, useEffect, useRef, useState } from 'react';
import type { UseScrollSpyOptions, UseScrollSpyResult } from '../types';
import { findActiveId } from '../utils/measure';
import { scrollToSection } from '../utils/navigation';
import { getResizeTargets, onScrollFrame } from '../utils/scrollEvents';
import { useNavigationLock } from './useNavigationLock';

/**
 * Tracks which section is active from the scroll position, and scrolls to a
 * section on demand.
 */
export const useScrollSpy = ({
  ids,
  shownId,
  offset = 0,
  scrollContainerRef,
  onActiveIdChange,
}: UseScrollSpyOptions): UseScrollSpyResult => {
  const [activeId, setActiveId] = useState<string | undefined>(ids[0]);
  const activeIdRef = useRef(activeId);
  activeIdRef.current ??= shownId ?? ids[0];
  const onActiveIdChangeRef = useRef(onActiveIdChange);
  onActiveIdChangeRef.current = onActiveIdChange;
  const { lock, release, isLocked } = useNavigationLock();

  useEffect(() => {
    if (shownId !== undefined) activeIdRef.current = shownId;
  }, [shownId]);

  const reportActiveId = useCallback((id: string): void => {
    activeIdRef.current = id;
    setActiveId(id);
    onActiveIdChangeRef.current?.(id);
  }, []);

  const commitActiveId = useCallback(
    (id: string): void => {
      if (id !== activeIdRef.current) reportActiveId(id);
    },
    [reportActiveId],
  );

  const idsKey = ids.join('\n');

  useEffect(() => {
    const trackedIds = idsKey ? idsKey.split('\n') : [];
    const scrollRoot = scrollContainerRef?.current ?? null;
    const update = (): void => {
      if (isLocked()) return;
      const nextId = findActiveId(trackedIds, scrollRoot, offset);
      if (nextId !== undefined) commitActiveId(nextId);
    };

    update();
    return onScrollFrame(
      scrollRoot ?? window,
      getResizeTargets(trackedIds, scrollRoot),
      update,
    );
  }, [idsKey, offset, scrollContainerRef, commitActiveId, isLocked]);

  const scrollTo = (id: string): boolean => {
    const target = document.getElementById(id);
    if (!target) return false;

    const scrollRoot = scrollContainerRef?.current ?? null;
    release();
    const distance = scrollToSection(target, scrollRoot, offset);
    if (Math.abs(distance) >= 1) lock(scrollRoot ?? window);
    reportActiveId(id);
    return true;
  };

  const isTracked = activeId !== undefined && ids.includes(activeId);
  return { activeId: isTracked ? activeId : ids[0], scrollTo };
};
