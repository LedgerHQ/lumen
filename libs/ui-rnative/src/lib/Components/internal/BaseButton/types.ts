import type { ComponentType, ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import type { StyledPressableProps } from '../../../../styles';
import type { ButtonRenderState } from '../../../utils/useButtonRender';
import type { WithRenderProp } from '../../../utils/useRender';
import type { IconSize } from '../../symbols/Icon';

export type BaseButtonProps = {
  /**
   * The visual style of the button.
   */
  appearance?:
    | 'base'
    | 'gray'
    | 'accent'
    | 'transparent'
    | 'no-background'
    | 'red'
    | 'green';
  /**
   * The size variant of the button.
   * @default md
   */
  size?: 'xs' | 'sm' | 'md' | 'lg';
  /**
   * If true, the button expands to full width of its container.
   */
  isFull?: boolean;
  /**
   * If true, shows a loading spinner and disables the button.
   */
  loading?: boolean;
  /**
   * An optional icon component to render inside the button.
   */
  icon?: ComponentType<{ size?: IconSize; style?: StyleProp<ViewStyle> }>;
  /**
   * Whether the button is disabled.
   */
  disabled?: boolean;
  /**
   * The content to display inside the button.
   */
  children?: ReactNode;
} & WithRenderProp<
  ButtonRenderState<{ loading: boolean }>,
  StyledPressableProps
> &
  Omit<StyledPressableProps, 'children'>;
