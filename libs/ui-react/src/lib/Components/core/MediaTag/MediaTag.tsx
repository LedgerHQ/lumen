import { BaseTag } from '../../internal/BaseTag';
import type { MediaTagProps } from './types';

/**
 * A compact label used to categorize, classify, or highlight information with a required media element (image, crypto icon, etc.).
 *
 * The appearance determines the color scheme used.
 *
 * @see {@link https://lumen-storybook-react.ledger.com/?path=/docs/react-mediatag--docs Storybook}
 *
 * @example
 * import { MediaTag, MediaImage } from '@ledgerhq/lumen-ui-react';
 *
 * // MediaTag with image
 * <MediaTag
 *   label='Ethereum'
 *   leadingContent={<MediaImage src='https://crypto-icons.ledger.com/ETH.png' alt='Ethereum' size={16} shape='square' />}
 * />
 *
 * // Small MediaTag
 * <MediaTag label='Bitcoin' size='sm' leadingContent={myIcon} />
 */
export function MediaTag({ leadingContent, ...props }: MediaTagProps) {
  return (
    <BaseTag
      {...props}
      variant='media'
      consumerName='MediaTag'
      leadingContent={leadingContent}
    />
  );
}
