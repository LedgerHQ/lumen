import { useRender as useBaseUIRender } from '@base-ui/react/use-render';
import { cn } from '@ledgerhq/lumen-design-core/cn';
import type { ReactElement, ReactNode } from 'react';
import { cloneElement, isValidElement } from 'react';
import type { RenderState, UseRenderParams } from './types';

/**
 * Renders a component's root element, letting consumers swap it through a
 * `render` prop. Call it in place of the root JSX.
 *
 * Wraps Base UI's `useRender`, which merges props, chains event handlers and
 * merges refs. On top of it, the render element's `className` goes through
 * tailwind-merge instead of plain concatenation, so a consumer class overrides
 * a conflicting Lumen utility.
 */
export const useRender = <
  State extends RenderState = RenderState,
  El extends Element = Element,
>({
  render,
  defaultTagName = 'div',
  props = {},
  ref,
  state,
}: UseRenderParams<State, El>): ReactElement => {
  let resolvedRender = render;
  let className = props.className;

  if (isValidElement<{ className?: unknown; children?: unknown }>(render)) {
    const overrides: { className?: undefined; children?: ReactNode } = {};
    const renderClassName = render.props.className;
    if (typeof renderClassName === 'string') {
      className = cn(className, renderClassName);
      overrides.className = undefined;
    }
    // The component's own children (icon, label) win over the element's; an
    // element carrying the content itself (a trigger) is left as it is.
    if (props.children != null) {
      overrides.children = props.children as ReactNode;
    }
    if (Object.keys(overrides).length > 0) {
      resolvedRender = cloneElement(render, overrides);
    }
  }

  return useBaseUIRender<State, El, undefined>({
    render: resolvedRender,
    defaultTagName,
    // An undefined className would still render an empty `class` attribute.
    props: className ? { ...props, className } : omitClassName(props),
    ref,
    state,
  });
};

const omitClassName = ({
  className: _className,
  ...rest
}: NonNullable<UseRenderParams<RenderState, Element>['props']>): Record<
  string,
  unknown
> => rest;
