import { cn } from '@ledgerhq/lumen-design-core/cn';
import { resolveShortcut } from '@ledgerhq/lumen-utils-shared';
import { cva } from 'class-variance-authority';
import { useCommonTranslation } from '../../../../translations';
import { useShortcutPlatform } from '../../../../utils/useShortcutPlatform/useShortcutPlatform';
import type { KbdProps } from './types';

// Same look as a gray Tag, which renders a div and so cannot sit in a kbd.
const kbdStyles = cva(
  'inline-flex items-center justify-center rounded-xs bg-muted-transparent whitespace-nowrap text-muted select-none',
  {
    variants: {
      size: {
        md: 'px-8 py-4 body-3',
        sm: 'px-4 py-2 body-4',
      },
    },
  },
);

/**
 * Shows a keyboard key or shortcut, written the way the user's platform does.
 *
 * @see {@link https://lumen-storybook-react.ledger.com/?path=/docs/react-kbd--docs Storybook}
 * @see [Figma – shortcut-kbd](https://www.figma.com/design/JxaLVMTWirCpU0rsbZ30k7/2.-Components-Library?node-id=24826-124389&m=dev)
 *
 * @example
 * import { Kbd } from '@ledgerhq/lumen-ui-react';
 *
 * <Kbd keys='escape' />
 *
 * // ⌘ K on Mac, Ctrl+K elsewhere
 * <Kbd keys={['mod', 'k']} />
 *
 * // Different keys per platform
 * <Kbd keys={{ mac: ['mod', 'shift', 'z'], other: ['mod', 'y'] }} />
 */
export function Kbd({
  keys,
  size = 'md',
  platform,
  className,
  ...props
}: KbdProps) {
  const { t } = useCommonTranslation();
  const detectedPlatform = useShortcutPlatform();
  const resolvedPlatform = platform ?? detectedPlatform;
  const resolvedKeys = resolveShortcut(keys, resolvedPlatform);

  return (
    <kbd dir='ltr' className={cn(kbdStyles({ size }), className)} {...props}>
      <span aria-hidden className='pointer-events-none'>
        {resolvedKeys
          .map(({ glyph }) => glyph)
          .join(resolvedPlatform === 'mac' ? ' ' : '+')}
      </span>
      <span className='sr-only'>
        {resolvedKeys
          .map(({ glyph, name }) =>
            name ? t(`components.kbd.keys.${name}`) : glyph,
          )
          .join(' ')}
      </span>
    </kbd>
  );
}
