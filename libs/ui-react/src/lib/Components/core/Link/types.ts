import type { ComponentPropsWithRef, ComponentType, ReactNode } from 'react';
import type { WithRenderProp } from '../../../../utils/useRender';
import type { IconSize } from '../../symbols/Icon';

export type LinkProps = {
  /**
   * The visual style of the link.
   * @default inherit
   */
  appearance?: 'base' | 'accent' | 'gray' | 'inherit';
  /**
   * The size variant of the link.
   * @default inherit
   */
  size?: 'sm' | 'md' | 'inherit';
  /**
   * Whether to underline the link text.
   * @default true
   */
  underline?: boolean;
  /**
   * An optional icon component to render inside the link.
   * The icon styles are defined by the link. Please do not override them.
   */
  icon?: ComponentType<{ size?: IconSize; className?: string }>;
  /**
   * If true, adds target="_blank" and rel="noopener noreferrer" for external links.
   * @default false
   */
  isExternal?: boolean;
  /**
   * Whether the link is disabled.
   * @default false
   */
  disabled?: boolean;
  /**
   * The link's content, typically text.
   */
  children: ReactNode;
} & WithRenderProp &
  ComponentPropsWithRef<'a'>;
