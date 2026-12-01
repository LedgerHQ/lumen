import type { ReactElement } from 'react';

/**
 * Replaces the element a component renders while it keeps its behavior,
 * styles and children. Pass an element to have the component's props merged
 * onto it, or a function to spread them yourself.
 *
 * Each platform narrows `Props` (HTML attributes on web, Pressable props on
 * React Native) and `State` (what the component exposes, e.g. `disabled`).
 */
export type RenderProp<Props, State = Record<string, never>> =
  | ReactElement
  | ((props: Props, state: State) => ReactElement);

export type WithRenderProp<Props, State = Record<string, never>> = {
  /**
   * Replaces the rendered element. The component's own content stays as
   * `children`; only the outer element changes.
   * @example render={<RouterLink to='/swap' />}
   * @example render={(props, state) => <RouterLink {...props} to='/swap' />}
   */
  render?: RenderProp<Props, State>;
};
