import { useState, useEffect, useCallback, useId } from 'react';
import type { GestureResponderEvent, View } from 'react-native';
import type { StyledPressableProps } from '../../../../styles';
import { useControllableState } from '../../../utils';
import { useRender } from '../../../utils/useRender';
import { Pressable } from '../../primitives';
import { useTooltipActions } from './GlobalTooltipContext';
import type { TooltipContentData } from './TooltipContext';
import {
  TooltipContextProvider,
  useTooltipSafeContext,
} from './TooltipContext';
import type {
  TooltipProps,
  TooltipTriggerProps,
  TooltipTriggerRenderState,
  TooltipContentProps,
} from './types';

/**
 * The root component that manages a specific tooltip's state.
 *
 * This component coordinates between the trigger and content components.
 * It works with GlobalTooltipProvider to ensure only one tooltip can be shown at a time.
 *
 * @see {@link https://ldls-react-native.vercel.app/?path=/docs/rnative-tooltip--docs Storybook}
 *
 * @example
 * import { GlobalTooltipProvider, Tooltip, TooltipTrigger, TooltipContent, GlobalTooltipBottomSheet } from '@ledgerhq/lumen-ui-rnative';
 *
 * function App() {
 *   return (
 *     <ThemeProvider>
 *       <Tooltip>
 *         <TooltipTrigger>
 *           <Button>Press me</Button>
 *         </TooltipTrigger>
 *         <TooltipContent title="Help" content={<Text>This is a tooltip!</Text>} />
 *       </Tooltip>
 *       <GlobalTooltipBottomSheet />
 *     </ThemeProvider>
 *   );
 * }
 */
export function Tooltip({ children, onOpenChange }: TooltipProps) {
  const tooltipId = useId();
  const [internalOpen, setInternalOpen] = useControllableState({
    defaultProp: false,
    onChange: onOpenChange,
  });
  const [contentData, setContentData] = useState<TooltipContentData | null>(
    null,
  );

  const setOpen = useCallback(
    (newOpen: boolean) => {
      setInternalOpen?.(newOpen);
    },
    [setInternalOpen],
  );

  return (
    <TooltipContextProvider
      tooltipId={tooltipId}
      open={internalOpen}
      setOpen={setOpen}
      contentData={contentData}
      setContentData={setContentData}
    >
      {children}
    </TooltipContextProvider>
  );
}

/**
 * The trigger element that opens the tooltip when pressed.
 *
 * @example
 * <TooltipTrigger render={<Button>Help</Button>} />
 */
export function TooltipTrigger({
  children,
  render,
  ref,
  onPress,
  ...props
}: TooltipTriggerProps) {
  const { tooltipId, open, setOpen, contentData } = useTooltipSafeContext({
    consumerName: 'TooltipTrigger',
    contextRequired: true,
  });
  /**
   * Use the optimized hook that doesn't subscribe to currentTooltip state
   * This prevents re-renders when other tooltips open/close
   */
  const { showTooltip } = useTooltipActions();

  const handlePress = (e: GestureResponderEvent): void => {
    if (contentData) {
      setOpen(true);
      showTooltip({
        id: tooltipId,
        content: contentData.content,
        title: contentData.title,
        setOpen,
      });
    }
    onPress?.(e);
  };

  return useRender<TooltipTriggerRenderState, StyledPressableProps, View>({
    render,
    defaultComponent: Pressable,
    ref,
    state: { open },
    props: { ...props, onPress: handlePress, children },
  });
}

export function TooltipContent({ title, content }: TooltipContentProps) {
  const { setContentData } = useTooltipSafeContext({
    consumerName: 'TooltipContent',
    contextRequired: true,
  });

  useEffect(() => {
    setContentData({ title, content });
    return () => {
      setContentData(null);
    };
  }, [title, content, setContentData]);

  return null;
}
