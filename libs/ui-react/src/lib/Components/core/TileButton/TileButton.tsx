import { cn } from '@ledgerhq/lumen-design-core/cn';
import { useDisabledContext } from '@ledgerhq/lumen-utils-shared';
import { cva } from 'class-variance-authority';
import { useCallback } from 'react';
import { useRender } from '../../../../utils/useRender';
import type { TileButtonProps } from './types';

const tileButtonVariants = cva(
  [
    'flex flex-col items-center gap-8 rounded-md p-12',
    'bg-surface body-2-semi-bold transition-colors',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus',
  ],
  {
    variants: {
      appearance: {
        gray: 'text-base',
        red: 'text-error',
      },
      disabled: {
        true: 'cursor-not-allowed bg-disabled text-disabled',
        false:
          'cursor-pointer hover:bg-surface-hover active:bg-surface-pressed',
      },
      isFull: {
        true: 'w-full',
      },
    },
    defaultVariants: {
      appearance: 'gray',
      disabled: false,
      isFull: false,
    },
  },
);

const iconVariants = cva('shrink-0', {
  variants: {
    appearance: {
      gray: 'text-base',
      red: 'text-error',
    },
    disabled: {
      true: 'text-disabled',
    },
  },
  defaultVariants: {
    appearance: 'gray',
    disabled: false,
  },
});

/**
 * A compact button component displaying an icon above a label in a vertical layout.
 * Ideal for grids, toolbars, or quick action menus.
 *
 * @see {@link https://ldls.vercel.app/?path=/docs/react-tilebutton--docs Storybook}
 *
 * @example
 * import { TileButton } from '@ledgerhq/lumen-ui-react';
 * import { Settings } from '@ledgerhq/lumen-ui-react/symbols';
 *
 * <TileButton icon={Settings} onClick={() => console.log('clicked')}>
 *   Settings
 * </TileButton>
 *
 * @example
 * // Rendered as a router link
 * import { Link } from 'react-router-dom';
 *
 * <TileButton render={<Link to="/settings" />} icon={Settings}>
 *   Settings
 * </TileButton>
 */
export const TileButton = ({
  ref,
  icon: Icon,
  children,
  onClick,
  disabled: disabledProp = false,
  isFull = false,
  appearance = 'gray',
  className,
  render,
  'aria-label': ariaLabel,
  ...props
}: TileButtonProps) => {
  const disabled = useDisabledContext({
    consumerName: 'TileButton',
    mergeWith: { disabled: disabledProp },
  });
  const handleClick = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      if (disabled) {
        event.preventDefault();
        return;
      }
      onClick?.(event);
    },
    [disabled, onClick],
  );

  return useRender({
    render,
    defaultTagName: 'button',
    ref,
    props: {
      type: render ? undefined : 'button',
      className: cn(
        tileButtonVariants({ disabled, isFull, appearance }),
        className,
      ),
      onClick: handleClick,
      disabled,
      'data-disabled': disabled || undefined,
      'aria-label': ariaLabel,
      ...props,
      children: (
        <>
          <Icon size={20} className={iconVariants({ disabled, appearance })} />
          <span className='line-clamp-2 text-center'>{children}</span>
        </>
      ),
    },
  });
};
