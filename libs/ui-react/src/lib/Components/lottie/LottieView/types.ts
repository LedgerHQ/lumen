import type {
  LottieViewSharedProps,
  LottieViewRef,
} from '@ledgerhq/lumen-utils-shared';
import type { ComponentPropsWithoutRef, Ref } from 'react';

type DivProps = Omit<ComponentPropsWithoutRef<'div'>, 'children'>;

export type LottieViewProps = LottieViewSharedProps & {
  ref?: Ref<LottieViewRef>;
} & Omit<DivProps, keyof LottieViewSharedProps>;
