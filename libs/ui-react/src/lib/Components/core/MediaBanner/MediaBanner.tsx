import { cn } from '@ledgerhq/lumen-design-core/cn';
import { cva } from 'class-variance-authority';
import { useEffect, useState } from 'react';
import { useCommonTranslation } from '../../../../translations';
import { useButtonRender } from '../../../../utils/useButtonRender';
import { Close } from '../../symbols';
import { InteractiveIcon } from '../InteractiveIcon';
import type {
  MediaBannerDescriptionProps,
  MediaBannerProps,
  MediaBannerTitleProps,
} from './types';

const mediaBannerVariants = cva(
  'flex h-72 w-full flex-row overflow-hidden rounded-md bg-surface text-start select-none',
  {
    variants: {
      interactive: {
        true: 'group relative cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus',
        false: 'cursor-default',
      },
    },
    defaultVariants: { interactive: false },
  },
);

/**
 * A promotional banner with a background image, title, description, and an optional close button.
 *
 * @see {@link https://lumen-storybook-react.ledger.com/?path=/docs/react-mediabanner--docs Storybook}
 */
export function MediaBanner({
  ref,
  imageUrl,
  onClose,
  closeAriaLabel,
  children,
  className,
  onClick,
  ...props
}: MediaBannerProps) {
  const { t } = useCommonTranslation();
  const [imageLoadError, setImageLoadError] = useState(false);

  useEffect(() => {
    setImageLoadError(false);
  }, [imageUrl]);

  const showImage = imageUrl && !imageLoadError;

  const banner = useButtonRender({
    ref,
    defaultTagName: 'div',
    interactive: !!onClick,
    props: {
      onClick,
      className: mediaBannerVariants({ interactive: !!onClick }),
      ...props,
      children: (
        <>
          <div className='flex flex-1 items-center px-12 py-2'>
            <div className='flex flex-col gap-4 py-12'>{children}</div>
          </div>
          <div className='relative w-128'>
            {showImage && (
              <img
                src={imageUrl}
                alt=''
                aria-hidden
                className='absolute inset-0 size-full object-cover'
                onError={() => setImageLoadError(true)}
              />
            )}
            <div className='absolute inset-0 bg-linear-[45deg] from-black/0 from-67% to-black/80' />
          </div>
          {!!onClick && (
            <div
              aria-hidden
              className='pointer-events-none absolute inset-0 group-hover:bg-base-transparent-hover group-active:bg-base-transparent-pressed'
            />
          )}
        </>
      ),
    },
  });

  return (
    <div className={cn('relative w-full', className)}>
      {banner}
      {onClose && (
        <InteractiveIcon
          data-testid='media-banner-close-button'
          type='button'
          iconType='stroked'
          appearance='white'
          icon={Close}
          size={16}
          className='absolute end-8 top-8'
          onClick={onClose}
          aria-label={closeAriaLabel || t('components.banner.closeAriaLabel')}
        />
      )}
    </div>
  );
}

/**
 * The title of the MediaBanner. Clamps at 1 line.
 */
export function MediaBannerTitle({
  children,
  className,
  ...props
}: MediaBannerTitleProps) {
  return (
    <div
      className={cn('line-clamp-1 body-2-semi-bold text-base', className)}
      {...props}
    >
      {children}
    </div>
  );
}

/**
 * The description of the MediaBanner. Clamps at 2 lines.
 */
export function MediaBannerDescription({
  children,
  className,
  ...props
}: MediaBannerDescriptionProps) {
  return (
    <div className={cn('line-clamp-2 body-3 text-muted', className)} {...props}>
      {children}
    </div>
  );
}
