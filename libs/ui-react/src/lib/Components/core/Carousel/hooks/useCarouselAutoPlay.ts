import { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { prefersReducedMotion } from '../../../../../utils/prefersReducedMotion/prefersReducedMotion';

const ROTATION_INTERVAL_MS = 5000;

type UseCarouselAutoPlayParams = {
  autoPlay: boolean;
  /** False while there is no other page to show. */
  canRotate: boolean;
  /** Keep it stable: a new function restarts the wait. */
  onTurn: () => void;
};

type UseCarouselAutoPlayResult = {
  stopped: boolean;
  setStopped: (stopped: boolean) => void;
  setHovered: (hovered: boolean) => void;
  /** Rotation needs a way to stop it, so it waits for the pause button. */
  setHasPlayPause: (mounted: boolean) => void;
  /** Call on a press, so it is never followed by a turn right away. */
  restartWait: () => void;
};

/**
 * Turns the page every 5 seconds, unless the user or their settings stop it.
 */
export const useCarouselAutoPlay = ({
  autoPlay,
  canRotate,
  onTurn,
}: UseCarouselAutoPlayParams): UseCarouselAutoPlayResult => {
  const [stopped, setStopped] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [hasPlayPause, setHasPlayPause] = useState(false);
  const [waits, setWaits] = useState(0);

  useLayoutEffect(() => {
    if (autoPlay && prefersReducedMotion()) setStopped(true);
  }, [autoPlay]);

  const rotating =
    autoPlay && canRotate && hasPlayPause && !stopped && !hovered;

  useEffect(() => {
    if (!rotating) return;
    const timer = setInterval(() => {
      if (!document.hidden) onTurn();
    }, ROTATION_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [rotating, waits, onTurn]);

  return {
    stopped,
    setStopped,
    setHovered,
    setHasPlayPause,
    restartWait: useCallback(() => setWaits((count) => count + 1), []),
  };
};
