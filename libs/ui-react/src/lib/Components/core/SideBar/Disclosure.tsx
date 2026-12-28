import { cn } from '@ledgerhq/lumen-design-core/cn';
import type { ComponentPropsWithRef } from 'react';

type DisclosureProps = {
  open: boolean;
} & ComponentPropsWithRef<'div'>;

/**
 * Collapsible panel shared by sub-menus and sections.
 */
export function Disclosure({
  open,
  className,
  children,
  ...props
}: DisclosureProps) {
  return (
    <div
      {...props}
      inert={!open}
      data-open={open || undefined}
      className={cn(
        'grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none',
        open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        className,
      )}
    >
      <div className='min-h-0 overflow-hidden'>{children}</div>
    </div>
  );
}
