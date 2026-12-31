import { cn } from '@ledgerhq/lumen-design-core/cn';
import { cva } from 'class-variance-authority';
import { useState, useEffect } from 'react';
import { useCommonTranslation } from '../../../../translations';
import { User } from '../../symbols';
import { getAvatarFallbackTextColor } from './resolveAvatarColor';
import type { AvatarProps } from './types';

const avatarVariants = {
  root: cva(
    'relative inline-flex items-center justify-center rounded-full bg-base-transparent-hover align-middle transition-colors',
    {
      variants: {
        size: {
          '2xs': 'size-24',
          xs: 'size-32',
          sm: 'size-40',
          md: 'size-48',
          lg: 'size-56',
          xl: 'size-72',
          '2xl': 'size-128',
        },
      },
      defaultVariants: {
        size: 'md',
      },
    },
  ),
  text: cva('select-none', {
    variants: {
      size: {
        '2xs': 'body-4-semi-bold',
        xs: 'body-3-semi-bold',
        sm: 'body-1-semi-bold',
        md: 'heading-5-semi-bold',
        lg: 'heading-4-semi-bold',
        xl: 'heading-2-semi-bold',
        '2xl': 'heading-1-semi-bold',
      },
    },
  }),
};

const fallbackSizes = {
  '2xs': 12,
  xs: 16,
  sm: 16,
  md: 24,
  lg: 32,
  xl: 40,
  '2xl': 56,
} as const;

function FallbackContent({
  size,
  fallbackText,
  fallbackColor,
}: {
  size: NonNullable<AvatarProps['size']>;
  fallbackText?: string;
  fallbackColor?: string;
}) {
  const style = {
    color: getAvatarFallbackTextColor(fallbackColor),
  };
  return fallbackText ? (
    <span className={avatarVariants.text({ size })} style={style}>
      {fallbackText}
    </span>
  ) : (
    <User style={style} size={fallbackSizes[size]} aria-hidden='true' />
  );
}

/**
 * A circular avatar component that displays a user image or fallback icon.
 *
 * When the image fails to load or no src is provided, displays a User icon fallback.
 * Supports an optional notification indicator.
 *
 * @see {@link https://lumen-storybook-react.ledger.com/?path=/docs/react-avatar--docs Storybook}
 *
 * @example
 * import { Avatar } from '@ledgerhq/lumen-ui-react';
 *
 * <Avatar src="https://example.com/photo.jpg" size="md" />
 */
export function Avatar({
  className,
  src,
  alt,
  size = 'md',
  imgLoading,
  fallbackText,
  fallbackColor,
  appearance,
  ...props
}: AvatarProps) {
  const { t } = useCommonTranslation();
  const [error, setError] = useState<boolean>(false);

  const shouldFallback = !src || error;

  const resolvedAlt = alt || t('components.avatar.defaultAriaLabel');

  useEffect(() => {
    setError(false);
  }, [src]);

  const avatarContent = (
    <div
      className={cn(avatarVariants.root({ size }), className)}
      style={
        shouldFallback && fallbackColor
          ? { backgroundColor: fallbackColor }
          : undefined
      }
      role='img'
      aria-label={resolvedAlt}
      {...props}
    >
      {shouldFallback ? (
        <FallbackContent
          size={size}
          fallbackText={fallbackText}
          fallbackColor={fallbackColor}
        />
      ) : (
        <img
          src={src}
          alt=''
          loading={imgLoading}
          onError={() => setError(true)}
          className='size-full overflow-hidden rounded-full object-cover'
          aria-hidden='true'
        />
      )}
      {appearance && (
        <span
          className='pointer-events-none absolute inset-0 rounded-full'
          style={{
            boxShadow:
              appearance === 'thin'
                ? 'inset 0 0 0 1px var(--color-border-icon)'
                : 'inset 0 0 0 2px var(--color-border-muted-subtle-transparent)',
          }}
          aria-hidden='true'
        />
      )}
    </div>
  );

  return avatarContent;
}
