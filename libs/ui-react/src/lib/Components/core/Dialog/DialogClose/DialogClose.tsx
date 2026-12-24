import * as DialogPrimitive from '@radix-ui/react-dialog';
import { useRender } from '../../../../../utils/useRender';
import type { DialogCloseProps } from '../types';

/**
 * A button that closes the dialog when clicked.
 *
 * Use it inside the dialog content for an explicit close action, such as a
 * "Cancel" or "Done" button. Renders a `button` by default; use `render` to
 * close from another element, such as a Lumen `Button`.
 *
 * @see {@link https://lumen-storybook-react.ledger.com/?path=/docs/react-dialog--docs Storybook}
 *
 * @example
 * import { DialogClose, Button } from '@ledgerhq/lumen-ui-react';
 *
 * <DialogClose render={<Button appearance='gray'>Cancel</Button>} />
 */
export function DialogClose({ ref, render, ...props }: DialogCloseProps) {
  const close = useRender({
    render,
    defaultTagName: 'button',
    ref,
    props: { ...(render ? {} : { type: 'button' as const }), ...props },
  });

  return (
    <DialogPrimitive.Close data-slot='dialog-close' asChild>
      {close}
    </DialogPrimitive.Close>
  );
}
