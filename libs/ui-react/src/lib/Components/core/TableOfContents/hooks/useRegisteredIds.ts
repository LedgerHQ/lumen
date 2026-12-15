import { useCallback, useState } from 'react';

type UseRegisteredIdsReturn = [string[], (id: string) => () => void];

/**
 * Collects the ids registered by child links, in registration order. An item
 * mounted later lands at the end, so the scroll spy re-sorts the sections by
 * document order when it measures them.
 *
 * @internal
 */
export const useRegisteredIds = (): UseRegisteredIdsReturn => {
  const [ids, setIds] = useState<string[]>([]);

  const register = useCallback((id: string) => {
    setIds((prev) => [...prev, id]);
    return () => setIds((prev) => prev.filter((current) => current !== id));
  }, []);

  return [ids, register];
};
