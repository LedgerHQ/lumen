import type { ReactElement, ReactNode } from 'react';
import { isValidElement } from 'react';

/**
 * Platform-neutral base of the `render` prop. Each platform narrows it into its
 * own `RenderProp` (HTML props on web, Pressable props on React Native), which
 * is the type components and consumers use.
 *
 * Replaces the element a component renders while it keeps its behavior,
 * styles and children. Pass an element to have the component's props merged
 * onto it, or a function to spread them yourself.
 */
export type BaseRenderProp<State, Props> =
  | ReactElement
  | ((props: Props, state: State) => ReactElement);

export type BaseWithRenderProp<State, Props> = {
  /**
   * Replaces the rendered element. The component's own content stays as
   * `children`; only the outer element changes.
   * @example render={<RouterLink to='/swap' />}
   * @example render={(props, state) => <RouterLink {...props} to='/swap' />}
   */
  render?: BaseRenderProp<State, Props>;
};

/**
 * The label a component wraps in its own markup: its `children`, or, when it
 * has none, the children of its `render` element. A component that always
 * renders its own content (icon, spinner, label wrapper) would otherwise drop a
 * label written inside the element, as in `render={<a href='/x'>Label</a>}`.
 */
export const resolveRenderLabel = (
  children: ReactNode,
  render: unknown,
): ReactNode => {
  if (children != null) {
    return children;
  }
  return isValidElement<{ children?: ReactNode }>(render)
    ? render.props.children
    : undefined;
};
