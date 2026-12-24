import type { ReactElement } from 'react';
import type { View } from 'react-native';
import type { StyledPressableProps } from '../../../styles';
import type { RenderState, UseRenderParams } from '../useRender';
import { useRender } from '../useRender';

export type ButtonRenderState<State extends RenderState = RenderState> =
  State & { disabled: boolean };

export type UseButtonRenderParams<State extends RenderState = RenderState> =
  Omit<
    UseRenderParams<ButtonRenderState<State>, StyledPressableProps, View>,
    'state'
  > & {
    /** @default false */
    disabled?: boolean;
    /**
     * Set to `false` for a root that is only sometimes pressable (a card
     * without `onPress`): the props then pass through untouched.
     * @default true
     */
    interactive?: boolean;
    state?: State;
  };

/**
 * `useRender` for a pressable root with button semantics: the `button` role,
 * `disabled`, and an `accessibilityState` that always carries `disabled`.
 * `disabled` is also added to the render state. Mirrors the web
 * `useButtonRender`.
 */
export const useButtonRender = <State extends RenderState = RenderState>({
  disabled = false,
  interactive = true,
  props,
  state,
  ...params
}: UseButtonRenderParams<State>): ReactElement =>
  useRender<ButtonRenderState<State>, StyledPressableProps, View>({
    ...params,
    state: { ...(state as State), disabled },
    props: interactive
      ? {
          disabled,
          accessibilityRole: 'button',
          ...props,
          accessibilityState: { disabled, ...props?.accessibilityState },
        }
      : props,
  });
