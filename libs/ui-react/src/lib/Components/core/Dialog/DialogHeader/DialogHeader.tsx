import { cn } from '@ledgerhq/lumen-design-core/cn';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { cva } from 'class-variance-authority';
import type { FC } from 'react';
import { useCommonTranslation } from '../../../../../translations';
import { ArrowLeft, Close } from '../../../symbols';
import { IconButton } from '../../IconButton';
import { DialogClose } from '../DialogClose/DialogClose';
import type { DialogHeaderProps } from '../types';

const dialogHeaderVariants = cva('flex px-24 text-base', {
  variants: {
    density: {
      compact: 'mb-12 h-64 min-h-64 flex-row items-center gap-12',
      expanded: 'flex-col gap-16 pt-10 pb-12',
    },
  },
});

const BackButton: FC<{ onBack: () => void }> = ({ onBack }) => {
  const { t } = useCommonTranslation();

  return (
    <IconButton
      appearance='no-background'
      size='sm'
      icon={ArrowLeft}
      onClick={onBack}
      className='-ms-12 shrink-0'
      aria-label={t('components.dialogHeader.goBackAriaLabel')}
    />
  );
};

const CloseButton: FC<{ onClose?: () => void }> = ({ onClose }) => {
  const { t } = useCommonTranslation();

  return (
    <DialogClose
      render={
        <IconButton
          appearance='gray'
          size='xs'
          icon={Close}
          onClick={onClose}
          className='-me-8 shrink-0'
          aria-label={t('components.dialogHeader.closeAriaLabel')}
        />
      }
    />
  );
};

/**
 * Internal component for accessible dialog titles.
 *
 * @internal
 * This component is used internally by DialogHeader to provide proper
 * accessibility labeling. It ensures screen readers announce the dialog
 * correctly by providing a title element that Radix Dialog requires.
 */
const DialogTitle: FC<
  React.ComponentProps<typeof DialogPrimitive.Title> & { hidden?: boolean }
> = ({ hidden, className, ...props }) => {
  return (
    <DialogPrimitive.Title
      data-slot='dialog-title'
      className={cn(hidden && 'sr-only', className)}
      {...props}
    />
  );
};

/**
 * Internal component for accessible dialog descriptions.
 *
 * @internal
 * This component is used internally by DialogHeader to provide optional
 * accessibility context. It works with DialogTitle to give screen readers
 * a complete understanding of the dialog's purpose.
 */
const DialogDescription: FC<
  React.ComponentProps<typeof DialogPrimitive.Description> & {
    hidden?: boolean;
  }
> = ({ hidden, className, ...props }) => {
  return (
    <DialogPrimitive.Description
      data-slot='dialog-description'
      className={cn(hidden && 'sr-only', className)}
      {...props}
    />
  );
};

const DialogHeaderComponent = ({
  ref,
  className,
  density = 'compact',
  title,
  description,
  onClose,
  onBack,
  ...props
}: DialogHeaderProps) => {
  return (
    <div
      ref={ref}
      className={dialogHeaderVariants({ density, className })}
      {...props}
    >
      {density === 'compact' && (
        <>
          {onBack && <BackButton onBack={onBack} />}
          <div
            className={cn('flex min-w-0 flex-1 flex-col', {
              'ps-40': !onBack,
            })}
          >
            {title && (
              <div className='truncate text-center heading-5-semi-bold'>
                {title}
              </div>
            )}
            {description && (
              <div className='truncate text-center body-2 text-muted'>
                {description}
              </div>
            )}
          </div>
          <CloseButton onClose={onClose} />
        </>
      )}
      {density === 'expanded' && (
        <>
          <div className='flex h-40 flex-row items-center'>
            {onBack && <BackButton onBack={onBack} />}
            <div className='ms-auto'>
              <CloseButton onClose={onClose} />
            </div>
          </div>
          {(title || description) && (
            <div className='flex flex-col gap-4'>
              {title && <div className='heading-3-semi-bold'>{title}</div>}
              {description && (
                <div className='body-2 text-muted'>{description}</div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export const DialogHeader = ({
  ref,
  title = '',
  description,
  density = 'compact',
  ...props
}: DialogHeaderProps) => {
  return (
    <>
      <DialogHeaderComponent
        ref={ref}
        title={title}
        description={description}
        density={density}
        {...props}
      />
      {/* Accessibility Note: Even though the visible header/description are
      rendered by DialogHeader, Radix Dialog still requires DialogTitle (and
      optionally DialogDescription) for proper labeling. These hidden elements
      ensure assistive technologies announce the dialog correctly without
      duplicating visible text. */}
      <DialogTitle hidden>{title}</DialogTitle>
      {description && (
        <DialogDescription hidden>{description}</DialogDescription>
      )}
    </>
  );
};
