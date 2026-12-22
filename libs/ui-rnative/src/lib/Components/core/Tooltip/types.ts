import type { ReactNode, Ref } from 'react';
import type { View } from 'react-native';
import type { StyledPressableProps } from '../../../../styles';
import type { WithRenderProp } from '../../../utils/useRender';

export type TooltipProps = {
  /**
   * The children components (TooltipTrigger and TooltipContent).
   */
  children: ReactNode;
  /**
   * Callback when open state changes.
   */
  onOpenChange?: (open: boolean) => void;
};

export type TooltipTriggerRenderState = {
  open: boolean;
};

export type TooltipTriggerProps = {
  /**
   * The content of the trigger (e.g. an icon or text). Optional when `render`
   * is an element that brings its own children, such as a `Button`.
   */
  children?: ReactNode;
  ref?: Ref<View>;
} & WithRenderProp<TooltipTriggerRenderState, StyledPressableProps> &
  Omit<StyledPressableProps, 'children' | 'ref'>;

export type TooltipContentProps = {
  /**
   * The title of the tooltip (optional).
   */
  title?: string;
  /**
   * The content to display inside the tooltip.
   */
  content: ReactNode;
};
