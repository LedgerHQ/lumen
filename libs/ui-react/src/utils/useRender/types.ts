import type { HTMLProps } from '@base-ui/react/types';
import type {
  RenderProp as SharedRenderProp,
  WithRenderProp as SharedWithRenderProp,
} from '@ledgerhq/lumen-utils-shared';
import type { JSX, Ref } from 'react';

export type RenderState = Record<string, unknown>;

/** Web render prop: an element, or `(props, state) => element` with HTML props to spread. */
export type RenderProp<State = RenderState> = SharedRenderProp<
  HTMLProps,
  State
>;

/** Adds the `render` prop to a component's props. */
export type WithRenderProp<State = RenderState> = SharedWithRenderProp<
  HTMLProps,
  State
>;

export type UseRenderParams<State, El extends Element> = {
  render?: RenderProp<State>;
  /** Element rendered when no `render` is given. */
  defaultTagName?: keyof JSX.IntrinsicElements;
  /** Props for the rendered element, with `className` already resolved by the component. */
  props?: Record<string, unknown> & { className?: string };
  ref?: Ref<El>;
  /** Exposed to the render function and as `data-*` attributes. */
  state?: State;
};
