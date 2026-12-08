import { cn } from '@ledgerhq/lumen-design-core/cn';
import { cva } from 'class-variance-authority';
import type {
  SectionHeaderLeadingProps,
  SectionHeaderProps,
  SectionHeaderTitleProps,
} from './types';

const sectionHeaderVariants = cva('flex w-full min-w-0 items-center gap-4', {
  variants: {
    appearance: {
      'no-background': '',
      plain: 'rounded-xs bg-surface px-8 py-1',
    },
  },
  defaultVariants: {
    appearance: 'no-background',
  },
});

/**
 * Leading slot for the SectionHeader. Use for optional icons or other leading content.
 *
 * @example
 * <SectionHeaderLeading>
 *   <Settings size={16} />
 * </SectionHeaderLeading>
 */
export const SectionHeaderLeading = ({
  ref,
  children,
  className,
  ...props
}: SectionHeaderLeadingProps) => {
  return (
    <span
      ref={ref}
      className={cn('inline-flex shrink-0 items-center', className)}
      {...props}
    >
      {children}
    </span>
  );
};

/**
 * Title component for the SectionHeader. Displays the muted label text.
 *
 * @example
 * <SectionHeaderTitle>Label</SectionHeaderTitle>
 */
export const SectionHeaderTitle = ({
  ref,
  children,
  className,
  ...props
}: SectionHeaderTitleProps) => {
  return (
    <span
      ref={ref}
      className={cn(
        'min-w-0 shrink truncate body-2-semi-bold text-muted',
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
};

/**
 * A compact section label used to title grouped content areas.
 * Uses a composable API where you explicitly nest sub-components to define the layout.
 *
 * @see {@link https://ldls.vercel.app/?path=/docs/react-sectionheader--docs Guidelines}
 *
 * @warning The `className` prop should only be used for layout adjustments like margins or positioning.
 * Do not use it to modify the section header's core appearance (colors, padding, etc).
 *
 * @example
 * <SectionHeader>
 *   <SectionHeaderTitle>Label</SectionHeaderTitle>
 * </SectionHeader>
 */
export const SectionHeader = ({
  ref,
  appearance = 'no-background',
  className,
  children,
  ...props
}: SectionHeaderProps) => {
  return (
    <div
      ref={ref}
      className={cn(sectionHeaderVariants({ appearance }), className)}
      {...props}
    >
      {children}
    </div>
  );
};
