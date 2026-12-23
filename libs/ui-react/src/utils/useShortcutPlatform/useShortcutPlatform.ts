import type { ShortcutPlatform } from '@ledgerhq/lumen-utils-shared';
import { useSyncExternalStore } from 'react';

type NavigatorWithUserAgentData = Navigator & {
  userAgentData?: { platform?: string };
};

// The platform never changes, so there is nothing to subscribe to.
// eslint-disable-next-line @typescript-eslint/no-empty-function
const subscribe = (): (() => void) => () => {};

const getPlatform = (): ShortcutPlatform => {
  const { userAgentData, platform }: NavigatorWithUserAgentData = navigator;
  return /mac|iphone|ipad|ipod/i.test(userAgentData?.platform || platform)
    ? 'mac'
    : 'other';
};

const getServerPlatform = (): ShortcutPlatform => 'other';

/**
 * The platform whose keyboard the user has. The server cannot know it and
 * renders `other`; the client corrects it right after hydration.
 */
export const useShortcutPlatform = (): ShortcutPlatform =>
  useSyncExternalStore(subscribe, getPlatform, getServerPlatform);
