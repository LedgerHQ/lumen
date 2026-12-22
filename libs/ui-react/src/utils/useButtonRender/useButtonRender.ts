import { useMergedRef } from '@ledgerhq/lumen-utils-shared';
import type { ComponentPropsWithoutRef, ReactElement } from 'react';
import type { RenderState, UseRenderParams } from '../useRender';
import { useRender } from '../useRender';
import type { UseButtonParams } from './useButton';
import { useButton } from './useButton';

/** The state a render function receives: the component's own, plus `disabled`. */
export type ButtonRenderState<State extends RenderState = RenderState> =
  State & { disabled: boolean };

export type UseButtonRenderParams<
  State extends RenderState = RenderState,
  El extends Element = Element,
> = Omit<UseRenderParams<ButtonRenderState<State>, El>, 'state'> &
  Omit<UseButtonParams, 'render' | 'defaultTagName'> & {
    /** The component's state. `disabled` is added to it. */
    state?: State;
  };

/**
 * `useRender` for a root the user presses. On top of swapping the element, it
 * makes the root behave and be announced as a button, whatever `render`
 * turns it into: `type`, disabled handling, `role`, `tabIndex` and keyboard
 * activation. See `useButton` for what each kind of root gets.
 *
 * The default root is a `button`. Set `defaultTagName` for another one, such as
 * a `div`, and its kind follows. `kind` forces the kind when it cannot be
 * worked out.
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
 *   ref,
 *   disabled,
 *   props: { className, ...props, children },
 * });
 */
export const useButtonRender = <
  State extends RenderState = RenderState,
  El extends Element = Element,
>({
  disabled = false,
  focusableWhenDisabled,
  interactive,
  kind,
  render,
  defaultTagName = 'button',
  props,
  state,
  ref,
}: UseButtonRenderParams<State, El>): ReactElement => {
  const { getButtonProps, ref: buttonRef } = useButton({
    disabled,
    focusableWhenDisabled,
    interactive,
    render,
    defaultTagName,
    kind,
  });
  const mergedRef = useMergedRef<El>(ref, buttonRef);
  const buttonState: ButtonRenderState<State> = {
    ...(state as State),
    disabled,
  };

  return useRender<ButtonRenderState<State>, El>({
    render,
    defaultTagName,
    ref: mergedRef,
    state: buttonState,
    props: getButtonProps(props as ComponentPropsWithoutRef<'button'>),
  });
};
