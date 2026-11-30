import type { ReactElement, ReactNode } from 'react';
import { isValidElement } from 'react';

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

type AsChildToRenderInput<Props, State> = {
  asChild?: boolean;
  children?: ReactNode;
  render?: RenderProp<Props, State>;
};

type AsChildToRenderOutput<Props, State> = {
  render?: RenderProp<Props, State>;
  children?: ReactNode;
};

/**
 * Bridges the deprecated `asChild` API onto `render`: the single child becomes
 * the rendered element, and its own children become the component's children.
 * An explicit `render` wins over `asChild`.
 */
export const asChildToRender = <Props, State>({
  asChild,
  children,
  render,
}: AsChildToRenderInput<Props, State>): AsChildToRenderOutput<Props, State> => {
  if (render || !asChild || !isValidElement(children)) {
    return { render, children };
  }
  const { children: childChildren } = children.props as {
    children?: ReactNode;
  };
  return { render: children, children: childChildren };
};
