import { useCallback, useEffect, useRef } from 'react';
import { useControllableState } from '../../../../../utils/useControllableState';
import type { UseScrollSpyOptions, UseScrollSpyResult } from '../types';
import { findActiveId } from '../utils/measure';
import { scrollToSection } from '../utils/navigation';
import { getResizeTargets, onScrollFrame } from '../utils/scrollEvents';
import { useJumpToHash } from './useJumpToHash';
import { useNavigationLock } from './useNavigationLock';

/**
 * Tracks which section is active from the scroll position, and scrolls to a
 * section on demand. Controlled when `activeId` is passed: a new `activeId`
 * the spy did not report scrolls to that section. Opens on the section in the
 * URL hash.
 */
export const useScrollSpy = ({
  ids,
  activeId: activeIdProp,
  offset = 0,
  scrollContainerRef,
  onActiveIdChange,
}: UseScrollSpyOptions): UseScrollSpyResult => {
  const [activeId, setActiveId] = useControllableState<string | undefined>({
    prop: activeIdProp,
    defaultProp: undefined,
    onChange: (id) => {
      if (id !== undefined) onActiveIdChange?.(id);
    },
  });
  const shownIdRef = useRef<string | undefined>(undefined);
  shownIdRef.current ??= activeIdProp ?? ids[0];
  const { lock, release, isLocked } = useNavigationLock();

  const reportActiveId = useCallback(
    (id: string): void => {
      shownIdRef.current = id;
      setActiveId(id);
    },
    [setActiveId],
  );

  const commitActiveId = useCallback(
    (id: string): void => {
      if (id !== shownIdRef.current) reportActiveId(id);
    },
    [reportActiveId],
  );

  const scrollToId = useCallback(
    (id: string, instant = false): boolean => {
      const target = document.getElementById(id);
      if (!target) return false;

      const scrollRoot = scrollContainerRef?.current ?? null;
      release();
      const distance = scrollToSection(target, scrollRoot, offset, instant);
      if (Math.abs(distance) >= 1) lock(scrollRoot ?? window);
      return true;
    },
    [offset, scrollContainerRef, lock, release],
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

  const lastPropRef = useRef(activeIdProp);

  useEffect(() => {
    const changed = activeIdProp !== lastPropRef.current;
    lastPropRef.current = activeIdProp;
    if (!changed || activeIdProp === undefined) return;
    if (activeIdProp === shownIdRef.current) return;
    shownIdRef.current = activeIdProp;
    scrollToId(activeIdProp);
  }, [activeIdProp, scrollToId]);

  const jumpTo = useCallback(
    (id: string): void => {
      if (scrollToId(id, true)) reportActiveId(id);
    },
    [scrollToId, reportActiveId],
  );

  useJumpToHash({ ids, scrollContainerRef, jumpTo });

  const scrollTo = (id: string): boolean => {
    if (!scrollToId(id)) return false;
    reportActiveId(id);
    return true;
  };

  const isTracked = activeId !== undefined && ids.includes(activeId);
  return { activeId: isTracked ? activeId : ids[0], scrollTo };
};
