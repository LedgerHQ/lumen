import type { ComponentPropsWithRef, ComponentType } from 'react';
import type { WithRenderProp } from '../../../../utils/useRender';
import type { IconSize } from '../../symbols/Icon';

export type BaseButtonProps = {
  /**
   * The visual style of the button.
   * @default base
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
   * @default false
   */
  isFull?: boolean;
  /**
   * If true, shows a loading spinner instead of the icon.
   * @default false
   */
  loading?: boolean;
  /**
   * An optional icon component to render inside the button.
   */
  icon?: ComponentType<{ size?: IconSize; className?: string }>;
} & WithRenderProp<{ disabled: boolean; loading: boolean }> &
  ComponentPropsWithRef<'button'>;
