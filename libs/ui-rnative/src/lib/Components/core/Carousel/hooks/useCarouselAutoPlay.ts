import { useCallback, useEffect, useState } from 'react';
import { AppState } from 'react-native';

const ROTATION_INTERVAL_MS = 5000;

type UseCarouselAutoPlayParams = {
  autoPlay: boolean;
  /** False while there is no other page to show, or during a swipe. */
  canRotate: boolean;
  /** True when a setting of the device asks for no automatic motion. */
  calm: boolean;
  /** Keep it stable: a new function restarts the wait. */
  onTurn: () => void;
};

type UseCarouselAutoPlayResult = {
  stopped: boolean;
  setStopped: (stopped: boolean) => void;
  setTouched: (touched: boolean) => void;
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
  calm,
  onTurn,
}: UseCarouselAutoPlayParams): UseCarouselAutoPlayResult => {
  const [stopped, setStopped] = useState(false);
  const [touched, setTouched] = useState(false);
  const [hasPlayPause, setHasPlayPause] = useState(false);
  const [waits, setWaits] = useState(0);

  useEffect(() => {
    if (autoPlay && calm) setStopped(true);
  }, [autoPlay, calm]);

  const rotating =
    autoPlay && canRotate && hasPlayPause && !stopped && !touched;

  useEffect(() => {
    if (!rotating) return;
    const timer = setInterval(() => {
      if (AppState.currentState !== 'background') onTurn();
    }, ROTATION_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [rotating, waits, onTurn]);

  return {
    stopped,
    setStopped,
    setTouched,
    setHasPlayPause,
    restartWait: useCallback(() => setWaits((count) => count + 1), []),
  };
};
