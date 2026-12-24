import type {
  PlatformShortcut,
  Shortcut,
  ShortcutPlatform,
} from '@ledgerhq/lumen-utils-shared';
import type { ComponentPropsWithRef } from 'react';

export type KbdProps = {
  /**
   * The key, or the keys pressed together, in any order: modifiers are sorted
   * the way the platform writes them. Pass one shortcut per platform when they
   * differ beyond `mod`.
   * @required
   */
  keys: Shortcut | PlatformShortcut;
  /**
   * The size of the key.
   * @default md
   */
  size?: 'sm' | 'md';
  /**
   * Forces a platform, for tests and docs. Detected from the browser by default.
   */
  platform?: ShortcutPlatform;
} & Omit<ComponentPropsWithRef<'kbd'>, 'children'>;
