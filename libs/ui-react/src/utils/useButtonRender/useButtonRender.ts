import type { ComponentPropsWithoutRef, ReactElement } from 'react';
import type { RenderState, UseRenderParams } from '../useRender';
import { useRender } from '../useRender';
import type { UseButtonParams } from './useButton';
import { useButton } from './useButton';

export type UseButtonRenderParams<
  State extends RenderState = RenderState,
  El extends Element = Element,
> = UseRenderParams<State, El> & Omit<UseButtonParams, 'render'>;

/**
 * `useRender` for a root the user presses. On top of swapping the element, it
 * makes the root behave and be announced as a button, whatever `render`
 * turns it into: `type`, disabled handling, `role`, `tabIndex` and keyboard
 * activation. See `useButton` for what each kind of root gets.
 *
 * `disabled` is also added to the `state`, so it reaches a render function and
 * the `data-disabled` attribute.
 *
 * Use plain `useRender` for a root that is not pressed (a header, a wrapper) or
 * whose primitive already gives it button behavior (Dialog and Tooltip triggers).
 *
 * @example
 * return useButtonRender({
 *   render,
 *   defaultTagName: 'button',
 *   ref,
 *   disabled,
 *   props: { className, ...props, children },
 * });
 */
export const useButtonRender = <
  State extends RenderState = RenderState,
  El extends Element = Element,
>({
  disabled,
  focusableWhenDisabled,
  nativeButton,
  isLink,
  defaultKind,
  render,
  props,
  state,
  ...rest
}: UseButtonRenderParams<State, El>): ReactElement => {
  const { getButtonProps } = useButton({
    disabled,
    focusableWhenDisabled,
    render,
    nativeButton,
    isLink,
    defaultKind,
  });

  return useRender<State, El>({
    ...rest,
    render,
    state: { ...state, disabled: !!disabled } as unknown as State,
    props: getButtonProps(props as ComponentPropsWithoutRef<'button'>),
  });
};
