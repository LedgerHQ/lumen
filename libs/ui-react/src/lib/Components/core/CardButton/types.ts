import type { ComponentPropsWithRef, ComponentType } from 'react';
import type { WithRenderProp } from '../../../../utils/useRender';
import type { IconSize } from '../../symbols/Icon';

export type CardButtonProps = {
  /**
   * The visual style of the card button.
   * @default base
   */
  appearance?: 'base' | 'outline';
  /**
   * An optional icon component to render on the left side.
   */
  icon?: ComponentType<{ size?: IconSize; className?: string }>;
  /**
   * The main title of the card button.
   * @required
   */
  title: string;
  /**
   * Optional descriptive text displayed below the title.
   */
  description?: string;
  /**
   * If true, hides the chevron arrow on the right side.
   * @default false
   */
  hideChevron?: boolean;
  /**
   * The native button `type`. Defaults to `'button'` so the card button does
   * not accidentally submit a surrounding `<form>`. Set `'submit'` or `'reset'`
   * to opt into form behavior.
   * @default 'button'
   */
  type?: 'button' | 'submit' | 'reset';
} & WithRenderProp &
  Omit<ComponentPropsWithRef<'button'>, 'children'>;
