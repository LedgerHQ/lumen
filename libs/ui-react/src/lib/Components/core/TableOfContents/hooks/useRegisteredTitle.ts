import { useCallback, useState } from 'react';

type UseRegisteredTitleReturn = [boolean, () => () => void];

/**
 * Tracks whether a title is mounted, so the nav only points to a title that
 * exists.
 *
 * @internal
 */
export const useRegisteredTitle = (): UseRegisteredTitleReturn => {
  const [hasTitle, setHasTitle] = useState(false);

  const registerTitle = useCallback(() => {
    setHasTitle(true);
    return () => setHasTitle(false);
  }, []);

  return [hasTitle, registerTitle];
};
