import type { WrapProps } from './types';

export function Wrap({ if: condition, with: wrapper, children }: WrapProps) {
  return condition ? wrapper(children) : children;
}
