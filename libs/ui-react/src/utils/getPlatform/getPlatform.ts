import type { ShortcutPlatform } from '@ledgerhq/lumen-utils-shared';

type NavigatorWithUserAgentData = Navigator & {
  userAgentData?: { platform?: string };
};

/** The platform whose keyboard the user has. Browser only. */
export const getPlatform = (): ShortcutPlatform => {
  const { userAgentData, platform }: NavigatorWithUserAgentData = navigator;
  return /mac|iphone|ipad|ipod/i.test(userAgentData?.platform || platform)
    ? 'mac'
    : 'other';
};
