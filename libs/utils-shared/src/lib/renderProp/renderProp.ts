import type { ReactElement } from 'react';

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
