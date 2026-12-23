import { Box } from '../../primitives';
import type { DividerProps } from './types';

/**
 * A simple divider component for separating content sections.
 *
 * The Divider renders a horizontal or vertical line to create visual separation
 * between content areas. It uses design system tokens for consistent styling.
 *
 * @see {@link https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-divider--docs Storybook}
 *
 * @example
 * // Horizontal divider (default)
 * <Divider />
 *
 * @example
 * // Vertical divider
 * <Divider orientation="vertical" />
 *
 * @example
 * // With custom styling using lx props
 * <Divider lx={{ marginVertical: 's16' }} />
 */
export function Divider({
  lx = {},
  orientation = 'horizontal',
  ...props
}: DividerProps) {
  return (
    <Box
      accessibilityRole='none'
      lx={{
        ...(orientation === 'horizontal'
          ? {
              alignSelf: 'stretch',
              borderTopWidth: 's1',
              borderTopColor: 'mutedSubtle',
            }
          : {
              alignSelf: 'stretch',
              borderStartWidth: 's1',
              borderStartColor: 'mutedSubtle',
            }),
        ...lx,
      }}
      {...props}
    />
  );
}
