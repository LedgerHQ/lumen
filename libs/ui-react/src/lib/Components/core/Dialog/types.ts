import type { Density } from '@ledgerhq/lumen-utils-shared';
import type { ComponentPropsWithRef, ReactNode } from 'react';

export type DialogHeight = 'fit' | 'fixed';

export type DialogProps = {
  /**
   * The content to display inside the dialog.
   */
  children?: ReactNode;
  /**
   * Callback function to handle open state change.
   * @param open - The new open state of the dialog.
   */
  onOpenChange?: (open: boolean) => void;
  /**
   * The open state of the dialog.
   * @default false
   */
  open?: boolean;
  /**
   * The default open state of the dialog.
   * @default false
   */
  defaultOpen?: boolean;
  /**
   * The height behavior of the dialog.
   * - `fit`: Content-fit height up to max 560px (default)
   * - `fixed`: Always exactly 560px height
   * @default 'fit'
   */
  height?: DialogHeight;
  /**
   * Smoothly transitions the dialog height when its content changes, e.g.
   * between steps of a multi-step flow. Has no effect with `height='fixed'`.
   * @default false
   */
  animated?: boolean;
  /**
   * Whether to render the dialog in modal mode.
   * When true, interaction with outside elements is disabled.
   * @default true
   */
  modal?: boolean;
};

export type DialogTriggerProps = {
  /**
   * The element that will trigger the dialog (e.g., button, icon, text).
   */
  children?: ReactNode;
  /**
   * Change the default rendered element for the one passed as a child, merging their props and behavior.
   */
  asChild?: boolean;
  /**
   * Additional custom CSS classes to apply. Do not use this prop to modify the component's core appearance.
   */
  className?: string;
} & ComponentPropsWithRef<'button'>;

export type DialogOverlayProps = {
  /**
   * Additional custom CSS classes to apply. Do not use this prop to modify the component's core appearance.
   */
  className?: string;
} & ComponentPropsWithRef<'div'>;

export type DialogContentProps = {
  /**
   * The content to display inside the dialog.
   */
  children?: ReactNode;
  /**
   * Change the default rendered element for the one passed as a child, merging their props and behavior.
   */
  asChild?: boolean;
  /**
   * Additional custom CSS classes to apply. Do not use this prop to modify the component's core appearance.
   */
  className?: string;
  /**
   * Event handler called when auto-focusing on open.
   * Can be prevented by calling `event.preventDefault()`.
   */
  onOpenAutoFocus?: (event: Event) => void;
  /**
   * Event handler called when auto-focusing on close.
   * Can be prevented by calling `event.preventDefault()`.
   */
  onCloseAutoFocus?: (event: Event) => void;
  /**
   * Event handler called when the escape key is pressed.
   * Can be prevented by calling `event.preventDefault()`.
   */
  onEscapeKeyDown?: (event: KeyboardEvent) => void;
  /**
   * Event handler called when a pointer event occurs outside the dialog.
   * Can be prevented by calling `event.preventDefault()`.
   */
  onPointerDownOutside?: (event: CustomEvent) => void;
  /**
   * Event handler called when any interaction occurs outside the dialog.
   * Can be prevented by calling `event.preventDefault()`.
   */
  onInteractOutside?: (event: CustomEvent) => void;
} & ComponentPropsWithRef<'div'>;

export type DialogHeaderProps = {
  /**
   * The density variant of the header.
   * @default 'compact'
   */
  density?: Density;
  /**
   * The main title to display in the header.
   */
  title?: string;
  /**
   * Optional description text to show below or beside the title.
   */
  description?: string;
  /**
   * Optional callback fired as a side-effect when the close button is clicked.
   *
   * Clicking the close button triggers the underlying Radix `DialogClose`
   * behavior:
   * - In uncontrolled mode (using `defaultOpen` and not controlling `open`),
   *   the dialog will close automatically.
   * - In controlled mode (when the `open` prop is provided), it will call
   *   `onOpenChange(false)` and consumers are responsible for updating their
   *   `open` state for the dialog to actually close.
   *
   * Use this callback for analytics, cleanup, or syncing additional
   * controlled state.
   */
  onClose?: () => void;
  /**
   * Optional callback for back navigation.
   */
  onBack?: () => void;
  /**
   * Additional custom CSS classes to apply.
   */
  className?: string;
} & Omit<ComponentPropsWithRef<'div'>, 'className'>;

export type DialogBodyProps = {
  /**
   * The content to display inside the dialog body.
   */
  children?: ReactNode;
  /**
   * Additional custom CSS classes to apply.
   */
  className?: string;
  /**
   * The width of the scrollbar
   * 'none' will keep the same DialogBody width and hide the scrollbar.
   * @default 'none'
   */
  scrollbarWidth?: 'none' | 'auto';
} & ComponentPropsWithRef<'div'>;

export type DialogBodyStickyContentProps = {
  /**
   * The content to display in the sticky region inside the dialog body.
   */
  children?: ReactNode;
  /**
   * Additional custom CSS classes to apply.
   */
  className?: string;
} & ComponentPropsWithRef<'div'>;

export type DialogFooterProps = {
  /**
   * The content to display inside the dialog footer.
   */
  children?: ReactNode;
  /**
   * Additional custom CSS classes to apply.
   */
  className?: string;
} & ComponentPropsWithRef<'div'>;

export type DialogCloseProps = {
  /**
   * Change the default rendered element for the one passed as a child,
   * merging their props and behavior.
   * @default false
   */
  asChild?: boolean;
} & ComponentPropsWithRef<'button'>;
