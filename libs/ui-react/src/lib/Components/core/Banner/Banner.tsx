import { cn } from '@ledgerhq/lumen-design-core/cn';
import { createSafeContext } from '@ledgerhq/lumen-utils-shared';
import { cva } from 'class-variance-authority';
import { useCommonTranslation } from '../../../../translations';
import { useRender } from '../../../../utils/useRender';
import { Close } from '../../symbols';
import { IconButton } from '../IconButton';
import type {
  BannerActionsProps,
  BannerContentProps,
  BannerContextValue,
  BannerDescriptionProps,
  BannerProps,
  BannerTitleProps,
  BannerTrailingProps,
} from './types';

const [BannerProvider, useBannerContext] =
  createSafeContext<BannerContextValue>('Banner');

// Lets the text parts require BannerContent, so they never land in the trailing area by mistake.
const [BannerContentProvider, useBannerContentContext] =
  createSafeContext<Record<string, never>>('BannerContent');

const bannerVariants = {
  root: cva('w-full text-base', {
    variants: {
      layout: {
        card: 'flex items-start gap-8 rounded-md p-12',
        // Equal side columns keep the content centered on the full width.
        bar: 'relative grid grid-cols-[1fr_auto_1fr] items-center gap-8 px-16 py-12',
      },
      appearance: {
        base: 'border-muted-subtle bg-canvas',
        gray: 'bg-surface',
        accent: 'bg-active-subtle',
        red: 'bg-error-transparent',
        green: 'bg-success-transparent',
        yellow: 'bg-warning-transparent',
      },
      closable: {
        true: '',
        false: '',
      },
    },
    compoundVariants: [
      { layout: 'card', appearance: 'base', className: 'border' },
      { layout: 'bar', appearance: 'base', className: 'border-b' },
      { layout: 'bar', closable: true, className: 'px-56' },
    ],
  }),
  close: cva('', {
    variants: {
      layout: {
        card: '',
        bar: 'absolute end-16 top-1/2 -translate-y-1/2',
      },
    },
  }),
  content: cva('flex min-w-0 gap-8', {
    variants: {
      layout: {
        card: 'flex-1 items-start',
        bar: 'col-start-2 items-center',
      },
    },
  }),
  icon: cva('', {
    variants: {
      appearance: {
        base: 'text-base',
        gray: 'text-base',
        accent: 'text-base',
        red: 'text-error',
        green: 'text-success',
        yellow: 'text-warning',
      },
    },
  }),
  title: cva('', {
    variants: {
      layout: {
        card: 'line-clamp-2 body-1-semi-bold',
        bar: 'min-w-0 body-2-semi-bold',
      },
    },
  }),
  description: cva('body-2', {
    variants: {
      layout: {
        // Aligns a description without a title on the icon's center.
        card: 'first:mt-2',
        bar: 'min-w-0',
      },
    },
  }),
  actions: cva('flex gap-4', {
    variants: {
      layout: {
        card: 'mt-4 flex-wrap',
        bar: 'shrink-0',
      },
    },
  }),
  trailing: cva('flex items-center gap-8', {
    variants: {
      layout: {
        card: 'shrink-0',
        bar: 'col-start-3 justify-self-end',
      },
    },
  }),
};

/**
 * A message about the page or the app, with an optional icon, title, actions and close button.
 *
 * The `card` layout sits in the content. The `bar` layout spans the page above it,
 * with its content centered and `BannerTrailing` and the close button at the end.
 *
 * @see {@link https://lumen-storybook-react.ledger.com/?path=/docs/react-banner--docs Guidelines}
 *
 * @warning The `className` prop should only be used for layout adjustments like margins or positioning.
 * Do not use it to modify the banner's core appearance (colors, padding, etc). Use the `appearance` prop instead.
 *
 * @example
 * import {
 *   Banner,
 *   BannerContent,
 *   BannerTitle,
 *   BannerDescription,
 *   BannerActions,
 * } from '@ledgerhq/lumen-ui-react';
 * import { WarningFill } from '@ledgerhq/lumen-ui-react/symbols';
 *
 * <Banner appearance='yellow' icon={WarningFill} onClose={hide}>
 *   <BannerContent>
 *     <BannerTitle>Network congestion</BannerTitle>
 *     <BannerDescription>Transactions may take longer.</BannerDescription>
 *     <BannerActions>
 *       <Button size='sm'>Learn more</Button>
 *     </BannerActions>
 *   </BannerContent>
 * </Banner>
 *
 * <Banner layout='bar' appearance='accent' aria-label='Announcement' onClose={hide}>
 *   <BannerContent>
 *     <BannerDescription>Ledger Live 3.0 is out.</BannerDescription>
 *   </BannerContent>
 * </Banner>
 */
export function Banner({
  appearance = 'gray',
  layout = 'card',
  icon,
  onClose,
  closeAriaLabel,
  className,
  children,
  ...props
}: BannerProps) {
  const { t } = useCommonTranslation();
  // The bar is a page-level landmark; a card is part of the content around it.
  // Typed as section: both take the same props, and the ref is an HTMLElement either way.
  const Root = (layout === 'bar' ? 'section' : 'div') as 'section';

  return (
    <BannerProvider value={{ layout, appearance, icon }}>
      <Root
        className={cn(
          bannerVariants.root({ layout, appearance, closable: !!onClose }),
          className,
        )}
        {...props}
      >
        {children}
        {onClose && (
          <IconButton
            className={bannerVariants.close({ layout })}
            appearance='transparent'
            size='xs'
            icon={Close}
            onClick={() => onClose()}
            aria-label={closeAriaLabel || t('components.banner.closeAriaLabel')}
          />
        )}
      </Root>
    </BannerProvider>
  );
}

/**
 * Holds the icon, title, description and actions. On the bar, it is the centered part.
 */
export function BannerContent({
  className,
  children,
  ...props
}: BannerContentProps) {
  const {
    layout,
    appearance,
    icon: Icon,
  } = useBannerContext({
    consumerName: 'BannerContent',
    contextRequired: true,
  });

  const iconElement = Icon && (
    <Icon className={bannerVariants.icon({ appearance })} />
  );

  return (
    <BannerContentProvider value={{}}>
      <div
        className={cn(bannerVariants.content({ layout }), className)}
        {...props}
      >
        {layout === 'card' ? (
          <>
            {iconElement && (
              <div className='flex shrink-0 items-start py-4'>
                {iconElement}
              </div>
            )}
            <div className='me-8 flex min-w-0 flex-1 flex-col gap-4 py-4'>
              {children}
            </div>
          </>
        ) : (
          <>
            {iconElement && <div className='flex shrink-0'>{iconElement}</div>}
            {children}
          </>
        )}
      </div>
    </BannerContentProvider>
  );
}

/**
 * The banner's title. Renders an `h3`; use `render` to change the heading level.
 */
export function BannerTitle({
  render,
  className,
  children,
  ...props
}: BannerTitleProps) {
  const { layout } = useBannerContext({
    consumerName: 'BannerTitle',
    contextRequired: true,
  });
  useBannerContentContext({
    consumerName: 'BannerTitle',
    contextRequired: true,
  });

  return useRender({
    render,
    defaultTagName: 'h3',
    props: {
      className: cn(bannerVariants.title({ layout }), className),
      children,
      ...props,
    },
  });
}

/**
 * The banner's message.
 */
export function BannerDescription({
  className,
  ...props
}: BannerDescriptionProps) {
  const { layout } = useBannerContext({
    consumerName: 'BannerDescription',
    contextRequired: true,
  });
  useBannerContentContext({
    consumerName: 'BannerDescription',
    contextRequired: true,
  });

  return (
    <div
      className={cn(bannerVariants.description({ layout }), className)}
      {...props}
    />
  );
}

/**
 * Holds up to two buttons, primary first.
 */
export function BannerActions({ className, ...props }: BannerActionsProps) {
  const { layout } = useBannerContext({
    consumerName: 'BannerActions',
    contextRequired: true,
  });
  useBannerContentContext({
    consumerName: 'BannerActions',
    contextRequired: true,
  });

  return (
    <div
      className={cn(bannerVariants.actions({ layout }), className)}
      {...props}
    />
  );
}

/**
 * Content placed at the end of the banner, before the close button, such as a link or the carousel controls.
 * A sibling of `BannerContent`.
 */
export function BannerTrailing({ className, ...props }: BannerTrailingProps) {
  const { layout } = useBannerContext({
    consumerName: 'BannerTrailing',
    contextRequired: true,
  });

  return (
    <div
      className={cn(bannerVariants.trailing({ layout }), className)}
      {...props}
    />
  );
}
