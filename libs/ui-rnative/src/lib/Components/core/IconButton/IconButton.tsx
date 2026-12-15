import { BaseButton } from '../../internal/BaseButton';
import type { IconButtonProps } from './types';

export function IconButton(props: IconButtonProps) {
  return <BaseButton {...props} />;
}
