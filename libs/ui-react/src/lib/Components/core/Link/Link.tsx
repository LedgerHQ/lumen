import { cn } from '@ledgerhq/lumen-design-core/cn';
import {
  useDisabledContext,
  resolveRenderLabel,
} from '@ledgerhq/lumen-utils-shared';
import { cva } from 'class-variance-authority';
import { useCommonTranslation } from '../../../../translations';
import { useRender } from '../../../../utils/useRender';
import { ExternalLink } from '../../symbols';
import type { IconSize } from '../../symbols/Icon';
import type { LinkProps } from './types';

const linkVariants = cva(
  'inline-flex w-fit max-w-full items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus',
  {
    variants: {
      appearance: {
        base: 'text-base hover:text-base-hover active:text-base-pressed',
        accent:
          'text-interactive hover:text-interactive-hover active:text-interactive-pressed',
        gray: 'text-muted hover:text-muted-hover active:text-muted-pressed',
        inherit: '',
      },
      size: {
        sm: 'gap-4 body-2-semi-bold',
        md: 'gap-8 body-1-semi-bold',
        inherit: 'gap-4',
      },
      underline: {
        true: 'underline underline-offset-2',
        false: '',
      },
      disabled: {
        true: 'pointer-events-none text-disabled',
        false: '',
      },
    },
    defaultVariants: {
      appearance: 'inherit',
      size: 'inherit',
      underline: true,
      disabled: false,
    },
  },
);

/**
 * A customizable link component that supports multiple color appearances, optional underline, sizes, icons, and external link handling.
 *
 * @see {@link https://ldls.vercel.app/?path=/docs/react-link--docs Guidelines}
 *
 * @warning The `className` prop should only be used for layout adjustments like margins or positioning.
 * Do not use it to modify the link's core appearance (colors, padding, etc). Use the `appearance` and `underline` props instead.
 *
 * @example
 * import { Link } from '@ledgerhq/lumen-ui-react';
 *
 * // Default link with underline and inherited appearance and size
 * <Link href="/page">
 *   Go to Page
 * </Link>
 *
 * // Accent link with icon
 * import { ArrowRight } from '@ledgerhq/lumen-ui-react/symbols';
 *
 * <Link appearance="accent" size="sm" href="https://example.com" isExternal icon={ArrowRight}>
 *   External Site
 * </Link>
 *
 * // Link with inherited styles
 * <Link appearance="inherit" size="inherit" href="/page">
 *   Inherit Styles
 * </Link>
 *
 * // Rendered as a router link, keeping the icon and external-link handling
 * import { Link as RouterLink } from 'react-router-dom';
 *
 * <Link render={<RouterLink to="/dashboard" />}>Dashboard</Link>
 */
export function Link({
  ref,
  className,
  children,
  appearance,
  size = 'inherit',
  underline = true,
  icon,
  isExternal = false,
  render,
  disabled: disabledProp,
  ...props
}: LinkProps) {
  const { t } = useCommonTranslation();
  const disabled = useDisabledContext({
    consumerName: 'Link',
    mergeWith: { disabled: disabledProp },
  });
  const iconSizeMap: Record<string, IconSize> = {
    sm: 16,
    md: 20,
  };

  const calculatedIconSize = size ? iconSizeMap[size] : 20;
  const IconComponent = icon;

  const label = resolveRenderLabel(children, render);

  return useRender({
    render,
    defaultTagName: 'a',
    ref,
    props: {
      className: cn(
        linkVariants({
          appearance,
          size,
          underline,
          disabled,
        }),
        className,
      ),
      'aria-disabled': disabled || undefined,
      target: isExternal ? '_blank' : undefined,
      rel: isExternal ? 'noopener noreferrer' : undefined,
      ...props,
      children: (
        <>
          {IconComponent && <IconComponent size={calculatedIconSize} />}
          <span className='min-w-0 truncate'>{label}</span>
          {isExternal && (
            <>
              <ExternalLink size={calculatedIconSize} aria-hidden='true' />
              <span className='sr-only'>
                {t('components.link.opensInNewTabAriaLabel')}
              </span>
            </>
          )}
        </>
      ),
    },
  });
}
