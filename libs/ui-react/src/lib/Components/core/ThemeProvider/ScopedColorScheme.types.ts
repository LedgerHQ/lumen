import type { ColorScheme } from '@ledgerhq/lumen-utils-shared';
import type { ComponentPropsWithRef } from 'react';
import type { WithRenderProp } from '../../../../utils/useRender';

export type ScopedColorSchemeProps = {
  /**
   * The color scheme forced on everything inside, whatever the page's scheme.
   */
  colorScheme: ColorScheme;
} & WithRenderProp &
  ComponentPropsWithRef<'div'>;
