import { cn } from '@ledgerhq/lumen-design-core/cn';
import {
  createSafeContext,
  DisabledProvider,
  getButtonA11yProps,
} from '@ledgerhq/lumen-utils-shared';
import { cva } from 'class-variance-authority';
import { useMemo } from 'react';
import { useRender } from '../../../../utils/useRender';
import { ChevronDown, ChevronUp } from '../../symbols';
import type {
  CardContentAlignContextValue,
  CardContentDescriptionProps,
  CardContentProps,
  CardContentRowProps,
  CardContentTitleProps,
  CardContextValue,
  CardFooterActionsProps,
  CardFooterProps,
  CardHeaderProps,
  CardLeadingProps,
  CardProps,
  CardTrailingProps,
  CardType,
} from './types';

export const resolveCardInnerContext = ({
  type,
  expanded,
  onClick,
  disabled,
}: {
  type: CardType;
  expanded: CardProps['expanded'];
  onClick: CardProps['onClick'];
  disabled: CardProps['disabled'];
}): CardContextValue => {
  switch (type) {
    case 'interactive':
      return {
        cardClickable: !!onClick,
        headerClickable: false,
        footerExpanded: true,
        disabled: !!disabled,
        onHeaderClick: undefined,
      };
    case 'expandable':
      return {
        cardClickable: false,
        headerClickable: !!onClick && !disabled,
        footerExpanded: Boolean(expanded),
        disabled: !!disabled,
        onHeaderClick: onClick,
      };
    case 'info':
      return {
        cardClickable: false,
        headerClickable: false,
        footerExpanded: true,
        disabled: !!disabled,
        onHeaderClick: undefined,
      };
  }
};

const [CardProvider, useCardContext] = createSafeContext<CardContextValue>(
  'Card',
  {
    cardClickable: false,
    headerClickable: false,
    footerExpanded: true,
    disabled: false,
  },
);

const [CardContentAlignProvider, useCardContentAlignContext] =
  createSafeContext<CardContentAlignContextValue>('CardContentAlign', {
    align: 'left',
  });

const cardVariants = cva(
  'relative flex w-full flex-col overflow-clip rounded-lg bg-surface text-base transition-colors',
  {
    variants: {
      interactive: {
        true: 'cursor-pointer hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus active:bg-surface-pressed',
        false: '',
      },
      disabled: {
        true: 'cursor-default',
        false: '',
      },
    },
    compoundVariants: [
      {
        interactive: true,
        disabled: true,
        className: 'cursor-default hover:bg-surface active:bg-surface',
      },
    ],
    defaultVariants: {
      interactive: false,
      disabled: false,
    },
  },
);

/**
 * A flexible card component that uses a composite pattern for maximum customization.
 *
 * - `type="interactive"` (default): whole card is clickable with hover/pressed states.
 * - `type="expandable"`: only CardHeader is clickable, toggles footer visibility.
 * - `type="info"`: data-display only, no built-in click handling.
 *
 * @example
 * <Card onClick={handleClick}>
 *   <CardHeader>
 *     <CardLeading>
 *       <CryptoIcon ledgerId="bitcoin" ticker="BTC" size="40px" />
 *       <CardContent>
 *         <CardContentTitle>Bitcoin</CardContentTitle>
 *         <CardContentDescription>BTC</CardContentDescription>
 *       </CardContent>
 *     </CardLeading>
 *   </CardHeader>
 * </Card>
 *
 * // The whole card as a router link (type="interactive" only)
 * <Card render={<RouterLink to="/assets/btc" />}>…</Card>
 */
export const Card = ({
  ref,
  className,
  type = 'interactive',
  expanded,
  outlined = false,
  disabled = false,
  onClick,
  render,
  children,
  ...props
}: CardProps) => {
  const innerContext = useMemo(
    () =>
      resolveCardInnerContext({
        type,
        expanded,
        onClick,
        disabled,
      }),
    [type, expanded, onClick, disabled],
  );

  // A render element (e.g. a link) brings its own semantics, so the div
  // button fallback only applies to the default element.
  const interactive =
    innerContext.cardClickable || (type === 'interactive' && !!render);
  const card = useRender({
    render,
    ref,
    props: {
      ...(innerContext.cardClickable &&
        (render ? { onClick } : getButtonA11yProps({ onClick, disabled }))),
      className: cn(cardVariants({ interactive, disabled }), className),
      ...props,
      children: (
        <>
          {children}
          {outlined && (
            <span
              data-testid='card-outline'
              className='pointer-events-none absolute inset-0 rounded-[inherit] border-2 border-active'
              aria-hidden='true'
            />
          )}
        </>
      ),
    },
  });

  return (
    <CardProvider value={innerContext}>
      <DisabledProvider value={{ disabled }}>{card}</DisabledProvider>
    </CardProvider>
  );
};

/**
 * Header row container for the card. Lays out CardLeading and CardTrailing horizontally.
 * When the card `type` is `"expandable"`, the header becomes the click target with hover/pressed states.
 */
export const CardHeader = ({
  ref,
  children,
  className,
  ...props
}: CardHeaderProps) => {
  const { disabled, headerClickable, footerExpanded, onHeaderClick } =
    useCardContext({
      consumerName: 'CardHeader',
      contextRequired: false,
    });

  return (
    <div
      ref={ref}
      aria-expanded={onHeaderClick ? footerExpanded : undefined}
      {...getButtonA11yProps({ onClick: onHeaderClick, disabled })}
      className={cn(
        'flex items-center gap-12 p-12',
        headerClickable &&
          'cursor-pointer -outline-offset-6 transition-colors hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-focus active:bg-surface-pressed',
        className,
      )}
      {...props}
    >
      {children}

      {onHeaderClick && (
        <>
          {footerExpanded && <ChevronUp className='text-muted' size={20} />}
          {!footerExpanded && <ChevronDown className='text-muted' size={20} />}
        </>
      )}
    </div>
  );
};

/**
 * Leading section container. Wraps icon + CardContent.
 * Reusable inside both CardHeader and CardFooter.
 */
export const CardLeading = ({
  ref,
  children,
  className,
  ...props
}: CardLeadingProps) => {
  return (
    <div
      ref={ref}
      className={cn('flex min-w-0 flex-1 items-center gap-12', className)}
      {...props}
    >
      {children}
    </div>
  );
};

/**
 * Flex column wrapper for CardContentTitle and CardContentDescription.
 * Supports right alignment via the `align` prop for trailing value displays.
 */
export const CardContent = ({
  ref,
  children,
  className,
  ...props
}: CardContentProps) => {
  const { align } = useCardContentAlignContext({
    consumerName: 'CardContent',
    contextRequired: false,
  });
  return (
    <div
      ref={ref}
      className={cn(
        'flex min-w-0 flex-1 flex-col gap-4',
        align === 'right' && 'items-end text-end',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
};

/**
 * Horizontal row wrapper for placing a CardContentTitle or CardContentDescription
 * alongside additional inline content (e.g. Tag) while preserving text truncation.
 */
export const CardContentRow = ({
  ref,
  children,
  className,
  ...props
}: CardContentRowProps) => {
  const { align } = useCardContentAlignContext({
    consumerName: 'CardContentRow',
    contextRequired: false,
  });

  return (
    <div
      ref={ref}
      className={cn(
        'flex min-w-0 items-center gap-8',
        align === 'right' && 'justify-end',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
};

/**
 * Primary text of the card. Inherits the disabled state from the parent Card via context.
 */
export const CardContentTitle = ({
  ref,
  children,
  className,
  ...props
}: CardContentTitleProps) => {
  const { disabled } = useCardContext({
    consumerName: 'CardContentTitle',
    contextRequired: false,
  });

  return (
    <div
      ref={ref}
      className={cn(
        'truncate body-2-semi-bold',
        disabled && 'text-disabled',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
};

/**
 * Secondary text of the card. Inherits the disabled state from the parent Card via context.
 */
export const CardContentDescription = ({
  ref,
  children,
  className,
  ...props
}: CardContentDescriptionProps) => {
  const { disabled } = useCardContext({
    consumerName: 'CardContentDescription',
    contextRequired: false,
  });

  return (
    <div
      ref={ref}
      className={cn(
        'truncate body-3',
        disabled ? 'text-disabled' : 'text-muted',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
};

/**
 * Trailing content container in the header. Used for Button, Tag, or right-aligned CardContent.
 * Inherits the disabled state from the parent Card via context.
 */
export const CardTrailing = ({
  ref,
  children,
  className,
  ...props
}: CardTrailingProps) => {
  const { disabled } = useCardContext({
    consumerName: 'CardTrailing',
    contextRequired: false,
  });

  return (
    <CardContentAlignProvider value={{ align: 'right' }}>
      <div
        ref={ref}
        className={cn(
          'flex shrink-0 items-center gap-12',
          disabled && 'text-disabled',
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </CardContentAlignProvider>
  );
};

const cardFooterVariants = cva(
  'grid flex-1 transition-[grid-template-rows] duration-300',
  {
    variants: {
      appearance: {
        plain: 'bg-muted-transparent',
        'no-background': '',
      },
    },
    defaultVariants: {
      appearance: 'plain',
    },
  },
);

/**
 * Footer container for the card. Collapses with a 300ms transition
 * when `footerExpanded` is `false` (only happens in `"expandable"` mode).
 */
export const CardFooter = ({
  ref,
  children,
  className,
  appearance = 'plain',
  ...props
}: CardFooterProps) => {
  const { disabled, footerExpanded } = useCardContext({
    consumerName: 'CardFooter',
    contextRequired: false,
  });

  return (
    <div
      className={cn(
        cardFooterVariants({ appearance }),
        footerExpanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
      )}
    >
      <div className='overflow-hidden'>
        <div
          ref={ref}
          className={cn(
            'flex w-full flex-col gap-8 px-12 py-10',
            disabled && 'text-disabled',
            className,
          )}
          {...props}
        >
          {children}
        </div>
      </div>
    </div>
  );
};

/**
 * Horizontal row container for action buttons inside CardFooter.
 */
export const CardFooterActions = ({
  ref,
  children,
  className,
  ...props
}: CardFooterActionsProps) => (
  <div
    ref={ref}
    className={cn('flex flex-row justify-end gap-10', className)}
    {...props}
  >
    {children}
  </div>
);
