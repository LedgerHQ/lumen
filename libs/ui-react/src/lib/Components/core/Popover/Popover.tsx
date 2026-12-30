import { Popover as PopoverPrimitive } from '@base-ui/react/popover';
import { cn } from '@ledgerhq/lumen-design-core/cn';
import { createSafeContext } from '@ledgerhq/lumen-utils-shared';
import { cva } from 'class-variance-authority';
import { useScopedColorScheme } from '../ThemeProvider';
import type {
  PopoverProps,
  PopoverTriggerProps,
  PopoverContentProps,
  PopoverContextValue,
} from './types';

const [PopoverContextProvider, usePopoverContext] =
  createSafeContext<PopoverContextValue>('Popover');

const popoverContentStyles = cva(
  [
    'overflow-hidden rounded-md bg-canvas-sheet p-16 outline-none',
    'shadow-xl',
    'data-open:data-[side=top]:animate-slide-in-from-bottom',
    'data-closed:data-[side=top]:animate-slide-out-to-bottom',
    'data-open:data-[side=bottom]:animate-slide-in-from-top',
    'data-closed:data-[side=bottom]:animate-slide-out-to-top',
    'data-open:data-[side=left]:animate-slide-in-from-right',
    'data-closed:data-[side=left]:animate-slide-out-to-right',
    'data-open:data-[side=right]:animate-slide-in-from-left',
    'data-closed:data-[side=right]:animate-slide-out-to-left',
  ],
  {
    variants: {
      width: {
        fit: '',
        fixed: 'w-400',
      },
    },
    defaultVariants: {
      width: 'fit',
    },
  },
);

const popoverOverlayStyles = cn(
  'fixed inset-0 z-dialog-overlay bg-canvas-overlay-subtle',
  'data-open:animate-fade-in',
  'data-closed:animate-fade-out',
);

/**
 * The root component that manages the popover's open/closed state and
 * provides configuration to child components via context.
 *
 * @see {@link https://lumen-storybook-react.ledger.com/?path=/docs/react-popover--docs Storybook}
 *
 * @example
 * import { Popover, PopoverTrigger, PopoverContent } from '@ledgerhq/lumen-ui-react';
 *
 * function MyComponent() {
 *   return (
 *     <Popover>
 *       <PopoverTrigger render={<Button>Open</Button>} />
 *       <PopoverContent sideOffset={4} align="start">
 *         <p>Popover content</p>
 *       </PopoverContent>} />
 *     </Popover>
 *   );
 * }
 */
function Popover<Payload>({
  open,
  defaultOpen,
  onOpenChange,
  overlay = false,
  handle,
  children,
}: PopoverProps<Payload>) {
  return (
    <PopoverContextProvider value={{ overlay }}>
      <PopoverPrimitive.Root
        open={open}
        defaultOpen={defaultOpen}
        onOpenChange={onOpenChange}
        modal={overlay}
        handle={handle}
      >
        {children}
      </PopoverPrimitive.Root>
    </PopoverContextProvider>
  );
}

/**
 * The element that toggles the popover.
 * Requires the `render` prop to compose trigger behavior onto your component.
 *
 * @see {@link https://lumen-storybook-react.ledger.com/?path=/docs/react-popover--docs Storybook}
 */
function PopoverTrigger<Payload>({
  handle,
  payload,
  render,
  className,
  ...props
}: PopoverTriggerProps<Payload>) {
  return (
    <PopoverPrimitive.Trigger
      data-slot='popover-trigger'
      handle={handle}
      payload={payload}
      render={render}
      className={cn('data-popup-open:z-menu', className)}
      {...props}
    />
  );
}

/**
 * The content panel of the popover. Internally renders the Portal,
 * optional Backdrop, Positioner, and Popup.
 *
 * @see {@link https://lumen-storybook-react.ledger.com/?path=/docs/react-popover--docs Storybook}
 */
function PopoverContent({
  side = 'bottom',
  sideOffset = 8,
  align = 'start',
  width = 'fit',
  initialFocus = false,
  className,
  children,
  ...props
}: PopoverContentProps) {
  const scopedColorScheme = useScopedColorScheme();
  const { overlay } = usePopoverContext({
    consumerName: 'PopoverContent',
    contextRequired: true,
  });

  return (
    <PopoverPrimitive.Portal>
      {overlay && (
        <PopoverPrimitive.Backdrop
          data-slot='popover-overlay'
          className={popoverOverlayStyles}
        />
      )}
      <PopoverPrimitive.Positioner
        data-slot='popover-positioner'
        className='z-menu'
        side={side}
        sideOffset={sideOffset}
        align={align}
      >
        <PopoverPrimitive.Popup
          data-slot='popover-content'
          initialFocus={initialFocus}
          className={cn(
            popoverContentStyles({ width }),
            scopedColorScheme,
            className,
          )}
          {...props}
        >
          {children}
        </PopoverPrimitive.Popup>
      </PopoverPrimitive.Positioner>
    </PopoverPrimitive.Portal>
  );
}

/**
 * Creates a handle for connecting a `Popover` with detached `PopoverTrigger` components.
 *
 * @example
 * const handle = createPopoverHandle<{ id: string }>();
 *
 * <PopoverTrigger handle={handle} payload={{ id: '123' }} render={<Button>Open</Button>} />
 *
 * <Popover handle={handle} render={({ payload }) => (
 *   <PopoverContent>
 *     <p>Item: {payload?.id}</p>
 *   </PopoverContent>
 * )} />
 */
const createPopoverHandle = PopoverPrimitive.createHandle;

export { Popover, PopoverTrigger, PopoverContent, createPopoverHandle };
