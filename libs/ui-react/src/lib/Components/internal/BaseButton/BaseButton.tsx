import { cn } from '@ledgerhq/lumen-design-core/cn';
import { useDisabledContext } from '@ledgerhq/lumen-utils-shared';
import { cva } from 'class-variance-authority';
import { useRender } from '../../../../utils/useRender';
import { Spinner } from '../../core/Spinner';
import type { IconSize } from '../../symbols/Icon';
import type { BaseButtonProps } from './types';

export const baseButtonVariants = cva(
  'inline-flex size-fit cursor-pointer items-center justify-center rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus',
  {
    variants: {
      appearance: {
        base: 'bg-interactive text-on-interactive hover:bg-interactive-hover active:bg-interactive-pressed',
        gray: 'bg-muted text-base hover:bg-muted-hover active:bg-muted-pressed',
        accent:
          'bg-accent text-on-accent hover:bg-accent-hover active:bg-accent-pressed',
        transparent:
          'bg-muted-transparent text-base hover:bg-muted-transparent-hover active:bg-muted-transparent-pressed',
        'no-background':
          'bg-transparent text-base hover:bg-base-transparent-hover active:bg-base-transparent-pressed disabled:bg-base-transparent',
        red: 'bg-error-transparent text-error hover:bg-error-transparent-hover active:bg-error-transparent-pressed',
        green:
          'bg-success-transparent text-success hover:bg-success-transparent-hover active:bg-success-transparent-pressed',
      },
      disabled: {
        true: '',
        false: '',
      },
      loading: {
        true: '',
        false: '',
      },
      size: {
        xs: 'p-8',
        sm: 'p-10',
        md: 'p-12',
        lg: 'p-16',
      },
      isFull: {
        true: 'w-full',
      },
    },
    compoundVariants: [
      {
        disabled: true,
        loading: false,
        class:
          'cursor-not-allowed bg-disabled text-disabled hover:bg-disabled hover:text-disabled active:bg-disabled active:text-disabled',
      },
      {
        disabled: true,
        loading: true,
        class:
          'cursor-not-allowed bg-disabled text-disabled hover:bg-disabled hover:text-disabled active:bg-disabled active:text-disabled',
      },
    ],
    defaultVariants: {
      appearance: 'base',
      size: 'md',
      isFull: false,
    },
  },
);

const iconVariants = cva('shrink-0', {
  variants: {
    appearance: {
      base: 'text-on-interactive',
      accent: 'text-on-accent',
      red: 'text-error',
      green: 'text-success',
      gray: 'text-base',
      'no-background': 'text-base',
      transparent: 'text-base',
    },
    disabled: {
      true: 'text-disabled',
    },
  },
});

export const BaseButton = ({
  ref,
  className,
  appearance = 'base',
  size,
  isFull,
  disabled: disabledProp = false,
  render,
  icon: Icon,
  loading = false,
  children,
  ...props
}: BaseButtonProps) => {
  const disabled = useDisabledContext({
    consumerName: 'BaseButton',
    mergeWith: { disabled: disabledProp },
  });
  const iconSizeMap: Record<string, IconSize> = {
    xs: 16,
    sm: 20,
    md: 24,
    lg: 24,
  };

  const calculatedIconSize = size ? iconSizeMap[size] : 24;

  return useRender({
    render,
    defaultTagName: 'button',
    ref,
    props: {
      className: cn(
        baseButtonVariants({ disabled, loading, appearance, size, isFull }),
        className,
      ),
      'data-disabled': disabled || undefined,
      disabled,
      // A render element (e.g. an anchor) is not a native button.
      ...(render ? {} : { type: 'button' as const }),
      ...props,
      children: (
        <>
          {loading && (
            <Spinner
              size={calculatedIconSize}
              className={iconVariants({ appearance, disabled })}
            />
          )}
          {!loading && Icon && (
            <Icon
              size={calculatedIconSize}
              className={iconVariants({ appearance, disabled })}
            />
          )}
          {children && (
            <span className='line-clamp-2 text-start'>{children}</span>
          )}
        </>
      ),
    },
  });
};
