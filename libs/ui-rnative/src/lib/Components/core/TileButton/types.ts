import type { ComponentType, ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import type { StyledPressableProps } from '../../../../styles';
import type { ButtonRenderState } from '../../../utils/useButtonRender';
import type { WithRenderProp } from '../../../utils/useRender';
import type { IconSize } from '../../symbols/Icon';

export type TileButtonProps = {
  /**
   * The icon component to render above the label.
   * Will be rendered at 20px size.
   */
  icon: ComponentType<{ size?: IconSize; style?: StyleProp<ViewStyle> }>;
  /**
   * The content of the button (label text).
   */
  children: ReactNode;
  /**
   * Whether the button is disabled.
   * @default false
   */
  disabled?: boolean;
  /**
   * If true, the button expands to full width of its container.
   * @default false
   */
  isFull?: boolean;
  /**
   * The visual appearance of the button.
   * @default 'gray'
   */
  appearance?: 'gray' | 'red';
  /**
   * Maximum number of lines for the label text.
   * Text will be truncated with ellipsis if it exceeds this limit.
   * @default 2
   */
  numberOfLines?: number;
} & WithRenderProp<ButtonRenderState, StyledPressableProps> &
  Omit<StyledPressableProps, 'children'>;
