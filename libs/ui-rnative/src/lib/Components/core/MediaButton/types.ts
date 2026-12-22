import type { ReactNode } from 'react';
import type { StyledPressableProps } from '../../../../styles';
import type { ButtonRenderState } from '../../../utils/useButtonRender';
import type { WithRenderProp } from '../../../utils/useRender';
import type { BaseButtonProps } from '../../internal/BaseButton';

export type MediaButtonProps = {
  /**
   * The visual style of the media button.
   * @default 'gray'
   */
  appearance?: 'gray' | 'transparent' | 'no-background';
  /**
   * The size variant of the media button.
   * @default 'md'
   */
  size?: 'sm' | 'md';
  /**
   * An optional leading content, usually a pre-rendered icon.
   * Consumer is responsible for sizing the icon (20px for `sm`, 24px for `md`, same as Button).
   */
  leadingContent?: ReactNode;
  /**
   * Determines the padding scheme when `leadingContent` is present.
   * - `'flat'`: Standard padding for line/interface icons.
   * - `'rounded'`: Tighter left padding for circular icons with their own background (e.g., crypto icons).
   *
   * Only relevant when `leadingContent` is provided.
   * @default 'flat'
   */
  leadingContentShape?: 'flat' | 'rounded';
  /**
   * When true, hides the trailing chevron indicator.
   * @default false
   */
  hideChevron?: boolean;
  /**
   * The label content of the media button.
   */
  children: ReactNode;
} & Pick<BaseButtonProps, 'disabled'> &
  WithRenderProp<ButtonRenderState, StyledPressableProps> &
  Omit<StyledPressableProps, 'children'>;
