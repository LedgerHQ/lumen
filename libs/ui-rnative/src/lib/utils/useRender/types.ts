import type {
  RenderProp as SharedRenderProp,
  WithRenderProp as SharedWithRenderProp,
} from '@ledgerhq/lumen-utils-shared';
import type { ComponentType, Ref } from 'react';
import type { PressableProps, View } from 'react-native';

export type RenderState = Record<string, unknown>;

/** Props handed to a render function: Pressable props plus the merged ref. */
export type RenderPropProps = PressableProps & { ref?: Ref<View> };

/**
 * React Native render prop: an element, or `(props, state) => element` with
 * Pressable props to spread. The element must accept Pressable-like props
 * (`onPress`, `style`, `ref`, `children`).
 */
export type RenderProp<
  State = RenderState,
  Props = RenderPropProps,
> = SharedRenderProp<Props, State>;

/** Adds the `render` prop to a component's props. */
export type WithRenderProp<
  State = RenderState,
  Props = RenderPropProps,
> = SharedWithRenderProp<Props, State>;

export type UseRenderParams<State, Props, El> = {
  render?: RenderProp<State, Props>;
  /** Component rendered when no `render` is given. */
  defaultComponent?: ComponentType<any>;
  props?: Props;
  ref?: Ref<El>;
  /** Passed to the render function. */
  state?: State;
};
