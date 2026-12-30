import { cn } from '@ledgerhq/lumen-design-core/cn';
import { createSafeContext, useMergedRef } from '@ledgerhq/lumen-utils-shared';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { cva } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { useRender } from '../../../../utils/useRender';
import { useScopedColorScheme } from '../ThemeProvider';
import { DialogHeader } from './DialogHeader/DialogHeader';
import type {
  DialogBodyProps,
  DialogBodyStickyContentProps,
  DialogContentProps,
  DialogFooterProps,
  DialogHeight,
  DialogOverlayProps,
  DialogProps,
  DialogTriggerProps,
} from './types';
import { useAnimatedHeight } from './useAnimatedHeight/useAnimatedHeight';

const [DialogContextProvider, useDialogContext] = createSafeContext<{
  height: DialogHeight;
  animated: boolean;
}>('Dialog');

const dialogContentVariants = cva(
  [
    'flex w-400 max-w-[calc(100%-2rem)] flex-col overflow-hidden rounded-2xl bg-canvas-sheet pb-24',
    'fixed top-[50%] left-[50%] z-dialog-content translate-[-50%]',
    'data-[state=closed]:animate-content-hide data-[state=open]:animate-content-show',
  ],
  {
    variants: {
      height: {
        fit: 'max-h-560',
        fixed: 'h-560',
      },
    },
    defaultVariants: {
      height: 'fit',
    },
  },
);
/**
 * The root component that manages the dialog's open/closed state and contains the trigger and content.
 *
 * This component wraps the Radix UI Dialog Root. It manages the dialog's visibility
 * state and coordinates between the trigger and content components.
 *
 * @see {@link https://lumen-storybook-react.ledger.com/?path=/docs/react-dialog--docs Storybook}
 *
 * @example
 * import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogBody, Button } from '@ledgerhq/lumen-ui-react';
 *
 * function MyComponent() {
 *   return (
 *     <Dialog>
 *       <DialogTrigger render={<Button>Open Dialog</Button>} />
 *       <DialogContent>
 *         <DialogHeader
 *           density='compact'
 *           title='Dialog Title'
 *           description='Dialog Description'
 *           onBack={() => {}}
 *           onClose={() => {}}
 *         />
 *         <DialogBody>
 *           <p>This is a dialog!</p>
 *         </DialogBody>
 *       </DialogContent>
 *     </Dialog>
 *   );
 * }
 */
export function Dialog({
  height = 'fit',
  animated = false,
  ...props
}: DialogProps) {
  return (
    <DialogContextProvider value={{ height, animated }}>
      <DialogPrimitive.Root data-slot='dialog' {...props} />
    </DialogContextProvider>
  );
}

/**
 * The element that opens the dialog when clicked.
 *
 * Renders a `button` by default. Use `render` to make another element the
 * trigger, such as a Lumen `Button`; its props and behavior are merged.
 *
 * @see {@link https://lumen-storybook-react.ledger.com/?path=/docs/react-dialog--docs Storybook}
 *
 * @example
 * import { DialogTrigger, Button } from '@ledgerhq/lumen-ui-react';
 *
 * <DialogTrigger render={<Button>Click me for a dialog</Button>} />
 */
export function DialogTrigger({ ref, render, ...props }: DialogTriggerProps) {
  const trigger = useRender({
    render,
    defaultTagName: 'button',
    ref,
    props: { ...(render ? {} : { type: 'button' as const }), ...props },
  });

  return (
    <DialogPrimitive.Trigger data-slot='dialog-trigger' asChild>
      {trigger}
    </DialogPrimitive.Trigger>
  );
}

export { DialogClose } from './DialogClose/DialogClose';

/**
 * A portal component that renders the dialog content into a new DOM context.
 *
 * This component is used internally by DialogContent to render the dialog
 * outside of the normal DOM hierarchy, typically at the body level to avoid
 * styling conflicts and ensure proper stacking context.
 *
 * @see {@link https://lumen-storybook-react.ledger.com/?path=/docs/react-dialog--docs Storybook}
 *
 * @example
 * // Used internally
 * <DialogPortal container={document.getElementById('portal-root')}>
 *   // content
 * </DialogPortal>
 */
function DialogPortal({
  ...props
}: ComponentProps<typeof DialogPrimitive.Portal>) {
  return <DialogPrimitive.Portal data-slot='dialog-portal' {...props} />;
}

/**
 * The overlay that covers the background when the dialog is open.
 *
 * This component renders a semi-transparent overlay behind the dialog content
 * to dim the background and focus attention on the dialog. It also prevents
 * interaction with underlying elements.
 *
 * @see {@link https://lumen-storybook-react.ledger.com/?path=/docs/react-dialog--docs Storybook}
 *
 * @warning The `className` prop should only be used for layout adjustments.
 * Do not use it to modify the overlay's core appearance (colors, opacity, etc).
 *
 * @example
 * <DialogOverlay className="bg-opacity-50" />
 */
function DialogOverlay({ className, ...props }: DialogOverlayProps) {
  return (
    <DialogPrimitive.Overlay
      data-slot='dialog-overlay'
      className={cn(
        'fixed inset-0 z-dialog-overlay bg-canvas-overlay backdrop-blur-sm data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in',
        className,
      )}
      {...props}
    />
  );
}

/**
 * The content container that displays the dialog information.
 *
 * This component renders the actual dialog content with custom styling.
 * The content is automatically positioned in the center of the viewport.
 *
 * @see {@link https://lumen-storybook-react.ledger.com/?path=/docs/react-dialog--docs Storybook}
 *
 * @warning The `className` prop should only be used for layout adjustments like margins or positioning.
 * Do not use it to modify the dialog's core appearance (colors, padding, etc).
 *
 * @example
 * import { DialogContent } from '@ledgerhq/lumen-ui-react';
 *
 * <DialogContent>
 *   <p>This is a dialog!</p>
 * </DialogContent>
 *
 * // With custom styling for layout
 * <DialogContent className="max-w-md">
 *   <div className="space-y-4">
 *     <h4 className="heading-5-semi-bold">Dialog Title</h4>
 *     <p>Detailed content here.</p>
 *   </div>
 * </DialogContent>
 */
export function DialogContent({
  ref,
  className,
  children,
  ...props
}: DialogContentProps) {
  const { height, animated } = useDialogContext({
    consumerName: 'DialogContent',
    contextRequired: true,
  });
  const isAnimated = animated && height === 'fit';
  const scopedColorScheme = useScopedColorScheme();
  const animatedRef = useMergedRef(ref, useAnimatedHeight(isAnimated));

  return (
    <DialogPortal data-slot='dialog-portal'>
      <DialogOverlay />
      <DialogPrimitive.Content
        ref={animatedRef}
        data-slot='dialog-content'
        className={cn(
          dialogContentVariants({ height }),
          scopedColorScheme,
          className,
        )}
        {...props}
      >
        {children}
      </DialogPrimitive.Content>
    </DialogPortal>
  );
}

/**
 * The scrollable body area of the dialog.
 *
 * This component provides a scrollable container that expands to fill the
 * remaining space between the header and footer. Use it when you have
 * content that may overflow the dialog height.
 *
 * @see {@link https://lumen-storybook-react.ledger.com/?path=/docs/react-dialog--docs Storybook}
 *
 * @example
 * <DialogContent>
 *   <DialogHeader title="Title" onClose={handleClose} />
 *   <DialogBody>
 *     <p>Scrollable content here</p>
 *   </DialogBody>
 *   <DialogFooter>
 *     <Button>Action</Button>
 *   </DialogFooter>
 * </DialogContent>
 */
export function DialogBody({
  className,
  children,
  scrollbarWidth = 'auto',
  style,
  ...props
}: DialogBodyProps) {
  const { height } = useDialogContext({
    consumerName: 'DialogBody',
    contextRequired: true,
  });
  return (
    <div
      data-slot='dialog-body'
      style={style}
      className={cn(
        '-mb-24 flex min-h-0 grow flex-col overflow-y-auto px-24 pb-24',
        height === 'fit' ? 'basis-auto' : 'basis-0',
        scrollbarWidth === 'auto' ? 'scrollbar-custom' : 'scrollbar-none',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/**
 * A sticky region inside the dialog body.
 *
 * This component is useful for content that should remain visible while the
 * dialog body scrolls, such as search inputs, filters, or section controls.
 * It should be used inside `DialogBody`.
 *
 * @see {@link https://lumen-storybook-react.ledger.com/?path=/docs/react-dialog--docs Storybook}
 *
 * @example
 * <DialogBody>
 *   <DialogBodyStickyContent>
 *     <SearchInput placeholder="Search item..." />
 *   </DialogBodyStickyContent>
 *   <div>Scrollable content</div>
 * </DialogBody>
 */
export function DialogBodyStickyContent({
  className,
  children,
  ...props
}: DialogBodyStickyContentProps) {
  return (
    <div
      data-slot='dialog-body-sticky-content'
      className={cn('sticky top-0 bg-canvas-sheet py-8', className)}
      {...props}
    >
      {children}
    </div>
  );
}

/**
 * The fixed footer area of the dialog.
 *
 * This component provides a fixed container at the bottom of the dialog
 * for actions like buttons. It stays in place while the body content scrolls.
 *
 * @see {@link https://lumen-storybook-react.ledger.com/?path=/docs/react-dialog--docs Storybook}
 *
 * @example
 * <DialogContent>
 *   <DialogHeader title="Title" onClose={handleClose} />
 *   <DialogBody>
 *     <p>Content</p>
 *   </DialogBody>
 *   <DialogFooter>
 *     <Button>Cancel</Button>
 *     <Button>Confirm</Button>
 *   </DialogFooter>
 * </DialogContent>
 */
export function DialogFooter({
  className,
  children,
  ...props
}: DialogFooterProps) {
  return (
    <div
      data-slot='dialog-footer'
      className={cn('flex shrink-0 justify-end gap-8 px-24 pt-24', className)}
      {...props}
    >
      {children}
    </div>
  );
}

export { DialogHeader };
