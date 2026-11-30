import type { ComponentPropsWithRef, ComponentRef } from 'react';
import type { Pressable, View } from 'react-native';

type SlottableViewProps = ComponentPropsWithRef<typeof View>;
type ViewRef = ComponentRef<typeof View>;
type PressableRef = ComponentRef<typeof Pressable>;

type SlottablePressableProps = ComponentPropsWithRef<typeof Pressable> & {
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
  SlottablePressableProps,
  SlottableViewProps,
  ViewRef,
};
