import { cn } from '@ledgerhq/lumen-design-core/cn';
import {
  useDisabledContext,
  resolveRenderLabel,
} from '@ledgerhq/lumen-utils-shared';
import { cva } from 'class-variance-authority';
import { useButtonRender } from '../../../../utils/useButtonRender';
import { baseButtonVariants } from '../../internal/BaseButton';
import { ChevronDown } from '../../symbols';
import type { MediaButtonProps } from './types';

const triggerVariants = cva('gap-8', {
  variants: {
    size: {
      sm: 'body-2-semi-bold',
      md: 'body-1-semi-bold',
    },
    leadingContentShape: {
      flat: '',
      rounded: '',
      none: '',
    },
    hasChevron: {
      true: '',
      false: '',
    },
  },
  compoundVariants: [
    {
      size: 'md',
      leadingContentShape: ['flat', 'none'],
      hasChevron: true,
      class: 'py-14 ps-16 pe-12',
    },
    {
      size: 'sm',
      leadingContentShape: ['flat', 'none'],
      hasChevron: true,
      class: 'py-10 ps-12 pe-8',
    },
    {
      size: 'md',
      leadingContentShape: 'rounded',
      hasChevron: true,
      class: 'py-8 ps-8 pe-12',
    },
    {
      size: 'sm',
      leadingContentShape: 'rounded',
      hasChevron: true,
      class: 'p-8',
    },
    {
      size: 'md',
      leadingContentShape: 'flat',
      hasChevron: false,
      class: 'px-16 py-12',
    },
    {
      size: 'md',
      leadingContentShape: 'none',
      hasChevron: false,
      class: 'px-16 py-14',
    },
    {
      size: 'sm',
      leadingContentShape: ['flat', 'none'],
      hasChevron: false,
      class: 'px-12 py-10',
    },
    {
      size: 'md',
      leadingContentShape: 'rounded',
      hasChevron: false,
      class: 'py-8 ps-8 pe-16',
    },
    {
      size: 'sm',
      leadingContentShape: 'rounded',
      hasChevron: false,
      class: 'py-8 ps-8 pe-10',
    },
  ],
  defaultVariants: {
    size: 'md',
    leadingContentShape: 'none',
    hasChevron: true,
  },
});

/**
 * Media button for select/dropdown components. Displays a label with an optional
 * leading icon and a trailing chevron indicator.
 *
 * This component is intended to be used exclusively as the trigger inside a Select or
 * dropdown pattern. It should not be used as a standalone action button — use `Button`
 * or `IconButton` instead.
 *
 * @see {@link https://www.figma.com/design/JxaLVMTWirCpU0rsbZ30k7/2.-Components-Library?node-id=6389-45680 Figma}
 *
 * @example
 * import { MediaButton } from '@ledgerhq/lumen-ui-react';
 * import { Settings } from '@ledgerhq/lumen-ui-react/symbols';
 *
 * // With flat interface icon
 * <MediaButton leadingContent={<Settings size={24} />} leadingContentShape="flat">
 *   Network
 * </MediaButton>
 *
 * // With rounded crypto icon
 * <MediaButton leadingContent={<CryptoIcon ledgerId="bitcoin" size={32} />} leadingContentShape="rounded">
 *   Bitcoin
 * </MediaButton>
 *
 * // Without icon
 * <MediaButton>All accounts</MediaButton>
 */
export function MediaButton({
  ref,
  className,
  appearance = 'gray',
  size = 'md',
  disabled: disabledProp = false,
  render,
  leadingContent,
  leadingContentShape = 'flat',
  hideChevron = false,
  children,
  ...props
}: MediaButtonProps) {
  const disabled = useDisabledContext({
    consumerName: 'MediaButton',
    mergeWith: { disabled: disabledProp },
  });
  const effectiveLeadingContentShape = leadingContent
    ? leadingContentShape
    : 'none';

  const label = resolveRenderLabel(children, render);

  return useButtonRender({
    render,
    ref,
    disabled,
    props: {
      className: cn(
        baseButtonVariants({
          appearance,
          disabled,
          loading: false,
        }),
        triggerVariants({
          size,
          leadingContentShape: effectiveLeadingContentShape,
          hasChevron: !hideChevron,
        }),
        className,
      ),
      ...props,
      children: (
        <>
          {leadingContent && (
            <span className='inline-flex shrink-0 items-center'>
              {leadingContent}
            </span>
          )}
          <span className='flex items-center gap-2'>
            <span className='line-clamp-1 text-start'>{label}</span>
            {!hideChevron && <ChevronDown size={size === 'md' ? 24 : 20} />}
          </span>
        </>
      ),
    },
  });
}
