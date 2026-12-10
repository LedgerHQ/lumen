import type {
  LottieAnimation as SharedLottieAnimation,
  LottieAsset,
  LottieViewSharedProps,
  LottieViewRef,
} from '@ledgerhq/lumen-utils-shared';
import type { ComponentPropsWithoutRef, Ref } from 'react';

export type LottieSource = string | LottieAsset;

export type LottieAnimation = SharedLottieAnimation<LottieSource>;

type DivProps = Omit<ComponentPropsWithoutRef<'div'>, 'children'>;

export type LottieViewProps = LottieViewSharedProps<LottieSource> & {
  ref?: Ref<LottieViewRef>;
} & Omit<DivProps, keyof LottieViewSharedProps<LottieSource>>;
