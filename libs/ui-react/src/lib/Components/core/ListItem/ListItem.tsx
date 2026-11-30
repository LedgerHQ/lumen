import { cn } from '@ledgerhq/lumen-design-core/cn';
import {
  createSafeContext,
  DisabledProvider,
  getButtonA11yProps,
  type Priority,
  useDisabledContext,
} from '@ledgerhq/lumen-utils-shared';

import { cva } from 'class-variance-authority';
import { useRender } from '../../../../utils/useRender';

import type {
  ListItemContentProps,
  ListItemDescriptionProps,
  ListItemLeadingProps,
  ListItemProps,
  ListItemContentRowProps,
  ListItemTitleProps,
  ListItemTrailingProps,
} from './types';

const [ListItemTrailingProvider, useListItemTrailingContext] =
  createSafeContext<{ isInTrailing: boolean }>('ListItemTrailing', {
    isInTrailing: false,
  });

const [ListItemPriorityProvider, useListItemPriorityContext] =
  createSafeContext<{ priority?: Priority }>('ListItemPriority', {
    priority: undefined,
  });

const listItemVariants = cva(
  [
    'flex w-full items-center gap-16 overflow-hidden px-8',
    'rounded-md bg-base-transparent text-base transition-colors',
  ],
  {
    variants: {
      density: {
        compact: 'h-40',
        expanded: 'h-64',
      },
      interactive: {
        true: '',
        false: '',
      },
      active: {
        true: '',
        false: '',
      },
      disabled: {
        true: 'cursor-default bg-base-transparent text-disabled',
        false: '',
      },
    },
    compoundVariants: [
      {
        interactive: true,
        disabled: false,
        className:
          'cursor-pointer hover:bg-base-transparent-hover focus-visible:outline-2 focus-visible:outline-focus active:bg-base-transparent-pressed',
      },
      {
        active: true,
        disabled: false,
        className: 'bg-muted',
      },
      {
        active: true,
        disabled: true,
        className: 'bg-disabled',
      },
      {
        active: true,
        interactive: true,
        disabled: false,
        className: 'hover:bg-muted-hover active:bg-muted-pressed',
      },
    ],
  },
);

/**
 * A flexible list item component that provides a composable structure for displaying
 * interactive list items with leading content, title, description, and trailing content.
 *
 * @see {@link https://ldls.vercel.app/?path=/docs/react-listitem--docs Guidelines}
 *
 * @example
 *
 * <ListItem onClick={() => console.log('Clicked!')}>
 *   <ListItemLeading>
 *     <Spot size={48} icon={Wallet} />
 *     <ListItemContent>
 *       <ListItemTitle>Balance</ListItemTitle>
 *       <ListItemDescription>Optional description</ListItemDescription>
 *     </ListItemContent>
 *   </ListItemLeading>
 *   <ListItemTrailing>
 *     <ChevronRight size={24} />
 *   </ListItemTrailing>
 * </ListItem>
 *
 * // Rendered as a router link
 * <ListItem render={<RouterLink to="/accounts" />}>…</ListItem>
 */
export const ListItem = ({ onClick, ref, render, ...props }: ListItemProps) => {
  const {
    children,
    className,
    disabled: disabledProp = false,
    density = 'expanded',
    priority = 'end',
    active = false,
    ...buttonProps
  } = props;
  const disabled = useDisabledContext({
    consumerName: 'ListItem',
    mergeWith: { disabled: disabledProp },
  });

  const item = useRender({
    render,
    ref,
    props: {
      // A render element (e.g. a link) brings its own semantics, so the div
      // button fallback only applies to the default element.
      ...(render ? { onClick } : getButtonA11yProps({ onClick, disabled })),
      'aria-selected': active || undefined,
      className: cn(
        listItemVariants({
          density,
          interactive: !!onClick || !!render,
          active,
          disabled,
        }),
        className,
      ),
      ...buttonProps,
      children,
    },
  });

  return (
    <DisabledProvider value={{ disabled }}>
      <ListItemPriorityProvider value={{ priority }}>
        {item}
      </ListItemPriorityProvider>
    </DisabledProvider>
  );
};

/**
 * Container for the leading (left) part of the list item.
 * Contains the visual element (Spot, Avatar, Icon) and the content (title + description).
 */
export const ListItemLeading = ({
  ref,
  children,
  className,
  ...props
}: ListItemLeadingProps) => {
  const { priority } = useListItemPriorityContext({
    consumerName: 'ListItemLeading',
    contextRequired: false,
  });

  return (
    <div
      ref={ref}
      className={cn(
        'flex min-w-0 grow items-center gap-12',
        priority === 'end' ? 'shrink' : 'shrink-0',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
};

/**
 * Container for the text content (title and description) within the leading area.
 */
export const ListItemContent = ({
  ref,
  children,
  className,
  ...props
}: ListItemContentProps) => {
  const { priority } = useListItemPriorityContext({
    consumerName: 'ListItemContent',
    contextRequired: false,
  });

  return (
    <div
      ref={ref}
      className={cn(
        'flex min-w-0 flex-col gap-4',
        priority === 'start' ? 'shrink grow-0 basis-auto' : 'flex-1',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
};

/**
 * Horizontal row container within ListItemContent to place a title or description
 * alongside additional inline content (e.g. Tag) while preserving text truncation.
 */
export const ListItemContentRow = ({
  ref,
  children,
  className,
  ...props
}: ListItemContentRowProps) => {
  const { isInTrailing } = useListItemTrailingContext({
    consumerName: 'ListItemContentRow',
    contextRequired: false,
  });

  return (
    <div
      ref={ref}
      className={cn(
        'flex min-w-0 items-center gap-8',
        isInTrailing && 'justify-end',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
};

/**
 * The main title of the list item.
 */
export const ListItemTitle = ({
  ref,
  children,
  className,
  ...props
}: ListItemTitleProps) => {
  const disabled = useDisabledContext({
    consumerName: 'ListItemTitle',
    contextRequired: true,
  });
  const { isInTrailing } = useListItemTrailingContext({
    consumerName: 'ListItemTitle',
    contextRequired: false,
  });

  return (
    <div
      ref={ref}
      className={cn(
        'min-w-0 truncate body-2-semi-bold',
        isInTrailing ? 'justify-end text-end' : 'justify-start text-start',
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
 * Optional description text below the title.
 * Automatically applies disabled styling when the parent ListItem is disabled.
 */
export const ListItemDescription = ({
  ref,
  children,
  className,
  ...props
}: ListItemDescriptionProps) => {
  const disabled = useDisabledContext({
    consumerName: 'ListItemDescription',
    contextRequired: true,
  });
  const { isInTrailing } = useListItemTrailingContext({
    consumerName: 'ListItemDescription',
    contextRequired: false,
  });

  return (
    <div
      ref={ref}
      className={cn(
        'min-w-0 items-center truncate body-3 text-muted',
        isInTrailing ? 'justify-end text-end' : 'justify-start text-start',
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
 * Container for the trailing (right) content of the list item.
 * Used for icons, switches, values, tags, chevrons, etc.
 */
export const ListItemTrailing = ({
  ref,
  children,
  className,
  ...props
}: ListItemTrailingProps) => {
  const disabled = useDisabledContext({
    consumerName: 'ListItemTrailing',
    contextRequired: true,
  });
  const { priority } = useListItemPriorityContext({
    consumerName: 'ListItemTrailing',
    contextRequired: false,
  });

  return (
    <ListItemTrailingProvider value={{ isInTrailing: true }}>
      <div
        ref={ref}
        className={cn(
          'flex items-center',
          priority === 'start' ? 'min-w-0 shrink' : 'shrink-0',
          disabled && 'text-disabled',
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </ListItemTrailingProvider>
  );
};
