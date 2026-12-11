import { DotLottieReact, type DotLottie } from '@lottiefiles/dotlottie-react';
import type { Ref } from 'react';
import { useEffect, useImperativeHandle, useState } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import { View } from 'react-native';

type LottieViewMethods = {
  play: () => void;
  pause: () => void;
  resume: () => void;
  reset: () => void;
};

type LottieViewMockProps = {
  ref?: Ref<LottieViewMethods>;
  source: string | number | { uri: string };
  loop?: boolean;
  speed?: number;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  onAnimationLoaded?: () => void;
  onAnimationFinish?: (isCancelled: boolean) => void;
  onAnimationFailure?: (error: string) => void;
};

const toSrc = (source: LottieViewMockProps['source']): string | undefined => {
  if (typeof source === 'number') {
    return undefined;
  }
  return typeof source === 'string' ? source : source.uri;
};

const LottieView = ({
  ref,
  source,
  loop,
  speed,
  style,
  testID,
  onAnimationLoaded,
  onAnimationFinish,
  onAnimationFailure,
}: LottieViewMockProps) => {
  const [player, setPlayer] = useState<DotLottie | null>(null);

  useImperativeHandle(
    ref,
    () => ({
      play: () => player?.play(),
      pause: () => player?.pause(),
      resume: () => player?.play(),
      reset: () => player?.stop(),
    }),
    [player],
  );

  useEffect(() => {
    if (!player) {
      return;
    }
    const handleLoad = (): void => onAnimationLoaded?.();
    const handleComplete = (): void => onAnimationFinish?.(false);
    const handleLoadError = ({ error }: { error: Error }): void =>
      onAnimationFailure?.(error.message);

    player.addEventListener('load', handleLoad);
    player.addEventListener('complete', handleComplete);
    player.addEventListener('loadError', handleLoadError);
    return () => {
      player.removeEventListener('load', handleLoad);
      player.removeEventListener('complete', handleComplete);
      player.removeEventListener('loadError', handleLoadError);
    };
  }, [player, onAnimationLoaded, onAnimationFinish, onAnimationFailure]);

  return (
    <View style={style} testID={testID}>
      <DotLottieReact
        src={toSrc(source)}
        autoplay={false}
        loop={loop}
        speed={speed}
        dotLottieRefCallback={setPlayer}
        style={{ width: '100%', height: '100%' }}
      />
    </View>
  );
};

export default LottieView;
