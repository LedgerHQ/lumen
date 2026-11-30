import { cn } from '@ledgerhq/lumen-design-core/cn';
import { useDisabledContext } from '@ledgerhq/lumen-utils-shared';
import { cva } from 'class-variance-authority';
import { useRender } from '../../../../utils/useRender';
import { ChevronRight } from '../../symbols';
import type { CardButtonProps } from './types';

const buttonVariants = cva(
  'group inline-flex h-fit w-full cursor-pointer items-center gap-12 rounded-sm p-12 transition-colors focus-visible:outline-2 focus-visible:outline-focus disabled:cursor-default disabled:text-disabled',
  {
    variants: {
      appearance: {
        base: 'bg-surface text-base hover:bg-surface-hover active:bg-surface-pressed disabled:bg-disabled',
        outline:
          'bg-base-transparent text-base outline-1 outline-muted-subtle outline-dashed hover:bg-base-transparent-hover hover:outline-muted-subtle-hover focus-visible:outline-hidden focus-visible:outline-offset-0 active:bg-base-transparent-pressed active:outline-muted-subtle-pressed disabled:bg-base-transparent disabled:outline-disabled',
      },
    },
    defaultVariants: {
      appearance: 'base',
    },
  },
);

/**
 * A customizable card button component that displays an optional icon, a required title, an optional description, and an optional chevron arrow.
 *
 * It supports different appearances. takes full width by default. The chevron can be hidden if needed.
 *
 * @deprecated Use Card instead.
 *
 * @see {@link https://ldls.vercel.app/?path=/docs/react-cardbutton--docs Guidelines}
 *
 * @warning The `className` prop should only be used for layout adjustments like margins or positioning.
 * Do not use it to modify the card button's core appearance (colors, padding, etc). Use the `appearance` prop instead.
 *
 * @example
 * // Basic card button
 * import { CardButton } from '@ledgerhq/lumen-ui-react';
 *
 * <CardButton title="Click Me" onClick={() => console.log('Clicked!')} />
 *
 * // Card button with icon and description
 * import { CardButton } from '@ledgerhq/lumen-ui-react';
 * import { Info } from '@ledgerhq/lumen-ui-react/symbols';
 *
 * <CardButton
 *   icon={Info}
 *   title="Information"
 *   description="Additional details here"
 *   appearance="outline"
 * />
 */
export const CardButton = ({
  ref,
  className,
  appearance,
  icon,
  title,
  description,
  hideChevron,
  disabled: disabledProp,
  render,
  ...props
}: CardButtonProps) => {
  const disabled = useDisabledContext({
    consumerName: 'CardButton',
    mergeWith: { disabled: disabledProp },
  });
  const IconComponent = icon;

  return useRender({
    render,
    defaultTagName: 'button',
    ref,
    props: {
      className: cn(buttonVariants({ appearance }), className),
      disabled,
      ...(render ? {} : { type: 'button' as const }),
      ...props,
      children: (
        <>
          {IconComponent && <IconComponent size={24} />}
          <div className='flex min-w-0 flex-1 flex-col gap-4 text-start'>
            <div className='min-w-0 truncate body-2-semi-bold'>{title}</div>
            {description && (
              <div className='line-clamp-2 min-w-0 body-3 text-muted group-disabled:text-disabled'>
                {description}
              </div>
            )}
          </div>
          {!hideChevron && (
            <ChevronRight
              size={24}
              className='text-muted group-disabled:text-disabled'
            />
          )}
        </>
      ),
    },
  });
};
