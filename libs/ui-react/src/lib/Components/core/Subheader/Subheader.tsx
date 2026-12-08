import { cn } from '@ledgerhq/lumen-design-core/cn';
import type { Ref } from 'react';
import { useCommonTranslation } from '../../../../translations';
import { ChevronRight, Information } from '../../symbols';
import { InteractiveIcon } from '../InteractiveIcon';
import type {
  SubheaderCountProps,
  SubheaderDescriptionProps,
  SubheaderInfoProps,
  SubheaderProps,
  SubheaderRowProps,
  SubheaderShowMoreProps,
  SubheaderTitleProps,
} from './types';

/**
 * Title component for the Subheader. Displays the main heading.
 * Use the `as` prop to control heading semantics and avoid multiple h2s on a page.
 *
 * @example
 * <SubheaderTitle>Section Title</SubheaderTitle>
 *
 * @example
 * // With custom heading level
 * <SubheaderTitle as="h3">Section Title</SubheaderTitle>
 */
export const SubheaderTitle = ({
  ref,
  children,
  as: Component = 'h2',
  className,
  ...props
}: SubheaderTitleProps) => {
  return (
    <Component
      // The tag comes from `as`, so the ref is cast to fit any of them.
      ref={ref as Ref<HTMLHeadingElement & HTMLDivElement & HTMLSpanElement>}
      className={cn(
        'min-w-0 truncate pe-1 heading-4-semi-bold text-base group-hover/row:text-base-hover',
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
};

/**
 * Row component for the Subheader. Layout container to horizontally align title, count, hint, and action.
 * Can optionally be interactive with an onClick handler.
 */
export const SubheaderRow = ({
  ref,
  children,
  onClick,
  className,
  ...props
}: SubheaderRowProps) => {
  const Component = onClick ? 'button' : 'div';

  return (
    <Component
      // The element is a button only when clickable; the ref type follows the div.
      ref={ref as Ref<HTMLDivElement & HTMLButtonElement>}
      className={cn(
        'group/row flex items-center gap-4',
        onClick && 'cursor-pointer',
        className,
      )}
      onClick={onClick}
      {...props}
    >
      {children}
    </Component>
  );
};

/**
 * Count component for the Subheader. Displays a formatted number.
 */
export const SubheaderCount = ({
  ref,
  value,
  format,
  className,
  ...props
}: SubheaderCountProps) => {
  const formatted = format ? format(value) : `(${value})`;
  return (
    <span
      ref={ref}
      className={cn('shrink-0 ps-2 body-2 text-muted', className)}
      {...props}
    >
      {formatted}
    </span>
  );
};

/**
 * Info component for the Subheader. Displays an information icon that can be wrapped in a Tooltip.
 */
export const SubheaderInfo = ({
  ref,
  iconType = 'stroked',
  className,
  ...props
}: SubheaderInfoProps) => {
  const { t } = useCommonTranslation();
  return (
    <span className='flex shrink-0 items-center'>
      <InteractiveIcon
        ref={ref}
        iconType={iconType}
        icon={Information}
        size={16}
        className={className}
        aria-label={t('components.subheader.moreInfoAriaLabel')}
        {...props}
      />
    </span>
  );
};

/**
 * ShowMore component for the Subheader. Displays a static chevron right icon to indicate expandable content.
 * Position this after SubheaderCount and before other elements.
 */
export const SubheaderShowMore = ({
  ref,
  className,
  ...props
}: SubheaderShowMoreProps) => {
  return (
    <span
      ref={ref}
      className={cn(
        'inline-flex size-fit items-center justify-center rounded-full bg-base-transparent text-muted transition-colors group-hover/row:bg-base-transparent-hover group-hover/row:text-muted-hover',
        '-ms-2',
        className,
      )}
      {...props}
    >
      <ChevronRight size={24} />
    </span>
  );
};

/**
 * Description component for the Subheader. Displays descriptive text below the title row.
 */
export const SubheaderDescription = ({
  ref,
  children,
  className,
  ...props
}: SubheaderDescriptionProps) => {
  return (
    <p ref={ref} className={cn('body-3 text-muted', className)} {...props}>
      {children}
    </p>
  );
};

/**
 * A subheader component for displaying section titles with optional count, hints, descriptions, and action elements.
 * Uses a composable API where you explicitly nest sub-components to define the layout.
 *
 * @see {@link https://ldls.vercel.app/?path=/docs/react-subheader--docs Guidelines}
 *
 * @warning The `className` prop should only be used for layout adjustments like margins or positioning.
 * Do not use it to modify the subheader's core appearance (colors, padding, etc).
 *
 * @example
 * // Simple subheader without row
 * <Subheader>
 *   <SubheaderTitle>Section Title</SubheaderTitle>
 *   <SubheaderDescription>Description text</SubheaderDescription>
 * </Subheader>
 *
 * @example
 * // Subheader with row for horizontal layout
 * <Subheader>
 *   <SubheaderRow>
 *     <SubheaderTitle>Section Title</SubheaderTitle>
 *     <SubheaderCount value={30} />
 *     <Tooltip>
 *       <TooltipTrigger>
 *         <SubheaderInfo />
 *       </TooltipTrigger>
 *       <TooltipContent>Additional information</TooltipContent>
 *     </Tooltip>
 *   </SubheaderRow>
 *   <SubheaderDescription>Description text</SubheaderDescription>
 * </Subheader>
 *
 * @example
 * // Interactive row
 * <Subheader>
 *   <SubheaderRow onClick={handleClick}>
 *     <SubheaderTitle>Accounts</SubheaderTitle>
 *     <SubheaderCount value={12} />
 *   </SubheaderRow>
 * </Subheader>
 */
export const Subheader = ({
  ref,
  className,
  children,
  ...props
}: SubheaderProps) => {
  return (
    <div ref={ref} className={cn('flex flex-col gap-4', className)} {...props}>
      {children}
    </div>
  );
};
