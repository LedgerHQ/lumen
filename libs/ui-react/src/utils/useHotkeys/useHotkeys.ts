import { useEffect, useRef } from 'react';
import { runHotkey } from '../getHotkeyHandler';
import type { GlobalHotkey } from '../getHotkeyHandler';

/**
 * Listens for shortcuts on the whole page while the component is mounted.
 * Typing in a field does not trigger them unless `enableInInputs` is set.
 *
 * @example
 * useHotkeys([[['mod', 'k'], openSearch]]);
 */
export const useHotkeys = (hotkeys: readonly GlobalHotkey[]): void => {
  const hotkeysRef = useRef(hotkeys);

  useEffect(() => {
    hotkeysRef.current = hotkeys;
  });

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent): void =>
      runHotkey(event, hotkeysRef.current, { ignoreInputs: true });
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);
};
