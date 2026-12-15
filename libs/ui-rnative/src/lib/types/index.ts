import type { ComponentPropsWithRef, ComponentRef } from 'react';
import type { Pressable, View } from 'react-native';

type ViewPropsWithRef = ComponentPropsWithRef<typeof View>;
type ViewRef = ComponentRef<typeof View>;
type PressableRef = ComponentRef<typeof Pressable>;

type PressablePropsWithRef = ComponentPropsWithRef<typeof Pressable> & {
  /**
   * Platform: WEB ONLY
   */
  onKeyDown?: (ev: KeyboardEvent) => void;
  /**
   * Platform: WEB ONLY
   */
  onKeyUp?: (ev: KeyboardEvent) => void;
};

type ForceMountable = {
  forceMount?: true | undefined;
};

export type {
  ForceMountable,
  PressableRef,
  PressablePropsWithRef,
  ViewPropsWithRef,
  ViewRef,
};
