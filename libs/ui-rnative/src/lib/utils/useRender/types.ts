import type {
  BaseRenderProp,
  BaseWithRenderProp,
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
> = BaseRenderProp<State, Props>;

/** Adds the `render` prop to a component's props. */
export type WithRenderProp<
  State = RenderState,
  Props = RenderPropProps,
> = BaseWithRenderProp<State, Props>;

// `render` and `ref` alone infer the types (hence `NoInfer` on the rest), so a
// call needs no type arguments and its props are checked against `render`.
export type UseRenderParams<State, Props, El> = {
  render?: RenderProp<State, Props>;
  /** Component rendered when no `render` is given. */
  defaultComponent?: ComponentType<NoInfer<Props> & { ref?: Ref<El> }>;
  props?: NoInfer<Props>;
  ref?: Ref<El>;
  /** Passed to the render function. */
  state?: NoInfer<State>;
};
