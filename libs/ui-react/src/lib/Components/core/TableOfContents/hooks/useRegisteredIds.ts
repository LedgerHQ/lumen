import { useCallback, useState } from 'react';

/**
 * Removes one copy of `id`, so another item linking to the same section keeps
 * it tracked.
 */
const removeOne = (ids: string[], id: string): string[] => {
  const index = ids.indexOf(id);
  return index === -1 ? ids : [...ids.slice(0, index), ...ids.slice(index + 1)];
};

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
    return () => setIds((prev) => removeOne(prev, id));
  }, []);

  return [ids, register];
};
