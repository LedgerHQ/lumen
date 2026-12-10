import type {
  LottieAnimation as SharedLottieAnimation,
  LottieAsset,
  LottieViewSharedProps,
  LottieViewRef,
} from '@ledgerhq/lumen-utils-shared';
import type { Ref } from 'react';
import type { StyledViewProps } from '../../../../styles';

export type LottieSource = string | number | { uri: string } | LottieAsset;

export type LottieAnimation = SharedLottieAnimation<LottieSource>;

export type LottieViewProps = LottieViewSharedProps<LottieSource> & {
  ref?: Ref<LottieViewRef>;
} & Omit<StyledViewProps, 'children' | 'ref'>;
