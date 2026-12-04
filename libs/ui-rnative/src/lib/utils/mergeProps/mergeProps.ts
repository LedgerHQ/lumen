import type {
  ImageStyle,
  PressableProps,
  PressableStateCallbackType,
  StyleProp,
} from 'react-native';
import { StyleSheet } from 'react-native';

type AnyProps = Record<string, any>;
type Style = PressableProps['style'] | StyleProp<ImageStyle>;
type CombinedStyle = Style | ((state: PressableStateCallbackType) => unknown);

/**
 * Merges the props a component sets onto an element it does not own (a Slot
 * child or a `render` element). The element's props win, except event
 * handlers, which both run (element first), and `style`, which is combined.
 */
export const mergeProps = (
  ownProps: AnyProps,
  elementProps: AnyProps,
): AnyProps => {
  const overrideProps = { ...elementProps };

  for (const propName in elementProps) {
    const ownValue = ownProps[propName];
    const elementValue = elementProps[propName];

    if (/^on[A-Z]/.test(propName)) {
      if (ownValue && elementValue) {
        overrideProps[propName] = (...args: unknown[]) => {
          elementValue(...args);
          ownValue(...args);
        };
      } else if (ownValue) {
        overrideProps[propName] = ownValue;
      }
    } else if (propName === 'style') {
      overrideProps[propName] = combineStyles(ownValue, elementValue);
    }
  }

  return { ...ownProps, ...overrideProps };
};

const combineStyles = (
  ownStyle?: Style,
  elementStyle?: Style,
): CombinedStyle => {
  if (typeof ownStyle === 'function' && typeof elementStyle === 'function') {
    return (state: PressableStateCallbackType) =>
      StyleSheet.flatten([ownStyle(state), elementStyle(state)]);
  }
  if (typeof ownStyle === 'function') {
    return (state: PressableStateCallbackType) =>
      elementStyle
        ? StyleSheet.flatten([ownStyle(state), elementStyle])
        : ownStyle(state);
  }
  if (typeof elementStyle === 'function') {
    return (state: PressableStateCallbackType) =>
      ownStyle
        ? StyleSheet.flatten([ownStyle, elementStyle(state)])
        : elementStyle(state);
  }

  return StyleSheet.flatten([ownStyle, elementStyle].filter(Boolean));
};
