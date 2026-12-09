import { useMergedRef } from '@ledgerhq/lumen-utils-shared';
import type { ComponentType, ReactElement, Ref } from 'react';
import { cloneElement, isValidElement } from 'react';
import { Pressable } from 'react-native';
import { mergeProps } from '../mergeProps';
import type { RenderPropProps, RenderState, UseRenderParams } from './types';

const getElementRef = <El,>(element: unknown): Ref<El> | undefined =>
  isValidElement<{ ref?: Ref<El> }>(element) ? element.props.ref : undefined;

/**
 * Renders a component's root element, letting consumers swap it through a
 * `render` prop. Call it in place of the root JSX. Same contract as the web
 * `useRender`: element props are merged (handlers chained, styles combined,
 * refs merged), a render function receives `(props, state)` to spread itself.
 */
export const useRender = <
  State extends RenderState = RenderState,
  Props extends object = RenderPropProps,
  El = unknown,
>({
  render,
  // Pressable matches the default `Props`; a caller that changes `Props` passes
  // its own `defaultComponent`, which is then checked against them.
  defaultComponent: DefaultComponent = Pressable as ComponentType<
    Props & { ref?: Ref<El> }
  >,
  props,
  ref,
  state,
}: UseRenderParams<State, Props, El>): ReactElement => {
  const mergedRef = useMergedRef<El>(ref, getElementRef<El>(render));
  const ownProps = (props ?? {}) as Props;

  if (typeof render === 'function') {
    return render({ ...ownProps, ref }, (state ?? {}) as State);
  }

  if (isValidElement<Record<string, unknown>>(render)) {
    // The component's own children (icon, label) win over the element's; an
    // element carrying the content itself (a trigger) is left as it is.
    const { children: _elementChildren, ...elementProps } = render.props;
    const hasOwnChildren =
      (ownProps as { children?: unknown }).children != null;
    return cloneElement(render, {
      ...mergeProps(ownProps, hasOwnChildren ? elementProps : render.props),
      ref: mergedRef,
    });
  }

  return <DefaultComponent {...ownProps} ref={ref} />;
};
