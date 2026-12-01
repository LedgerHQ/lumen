import { useRender as useBaseUIRender } from '@base-ui/react/use-render';
import { cn } from '@ledgerhq/lumen-design-core/cn';
import type { ReactElement } from 'react';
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

  if (isValidElement<{ className?: unknown }>(render)) {
    const renderClassName = render.props.className;
    if (typeof renderClassName === 'string') {
      className = cn(className, renderClassName);
      resolvedRender = cloneElement(render, { className: undefined });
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
