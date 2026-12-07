import type {
  ComponentRef,
  ComponentPropsWithoutRef,
  ComponentPropsWithRef,
  RefObject,
} from 'react';
import { isValidElement, cloneElement } from 'react';
import type {
  View,
  Pressable,
  Text,
  Image,
  PressableProps,
  ViewProps,
  TextProps,
  ImageProps,
  PressableStateCallbackType,
} from 'react-native';
import { mergeProps } from '../../../utils/mergeProps';

type AnyProps = Record<string, any>;

const SlotPressable = ({
  ref,
  ...props
}: PressableProps & ComponentPropsWithRef<typeof Pressable>) => {
  const { children, ...pressableSlotProps } = props;

  if (!isValidElement(children)) {
    // eslint-disable-next-line no-console
    console.error('Slot.Pressable - Invalid asChild element', children);
    return null;
  }

  return cloneElement<
    ComponentPropsWithoutRef<typeof Pressable>,
    ComponentRef<typeof Pressable>
  >(isTextChildren(children) ? <></> : children, {
    ...mergeProps(pressableSlotProps, children.props as AnyProps),
    ref: ref ? composeRefs(ref, (children as any).ref) : (children as any).ref,
  });
};

const SlotView = ({
  ref,
  ...props
}: ViewProps & ComponentPropsWithRef<typeof View>) => {
  const { children, ...viewSlotProps } = props;

  if (!isValidElement(children)) {
    // eslint-disable-next-line no-console
    console.error('Slot.View - Invalid asChild element', children);
    return null;
  }

  return cloneElement<
    React.ComponentPropsWithoutRef<typeof View>,
    ComponentRef<typeof View>
  >(isTextChildren(children) ? <></> : children, {
    ...mergeProps(viewSlotProps, children.props as AnyProps),
    ref: ref ? composeRefs(ref, (children as any).ref) : (children as any).ref,
  });
};

const SlotText = ({
  ref,
  ...props
}: TextProps & ComponentPropsWithRef<typeof Text>) => {
  const { children, ...textSlotProps } = props;

  if (!isValidElement(children)) {
    // eslint-disable-next-line no-console
    console.error('Slot.Text - Invalid asChild element', children);
    return null;
  }

  return cloneElement<
    React.ComponentPropsWithoutRef<typeof Text>,
    ComponentRef<typeof Text>
  >(isTextChildren(children) ? <></> : children, {
    ...mergeProps(textSlotProps, children.props as AnyProps),
    ref: ref ? composeRefs(ref, (children as any).ref) : (children as any).ref,
  });
};

type SlotImageSlotProps = ImageProps & {
  children?: React.ReactNode;
} & ComponentPropsWithRef<typeof Image>;

const SlotImage = ({ ref, ...props }: SlotImageSlotProps) => {
  const { children, ...imageSlotProps } = props;

  if (!isValidElement(children)) {
    // eslint-disable-next-line no-console
    console.error('Slot.Image - Invalid asChild element', children);
    return null;
  }

  return cloneElement<
    React.ComponentPropsWithoutRef<typeof Image>,
    ComponentRef<typeof Image>
  >(isTextChildren(children) ? <></> : children, {
    ...mergeProps(imageSlotProps, children.props as AnyProps),
    ref: ref ? composeRefs(ref, (children as any).ref) : (children as any).ref,
  });
};

function composeRefs<T>(...refs: (React.Ref<T> | undefined)[]) {
  return (node: T) =>
    refs.forEach((ref) => {
      if (typeof ref === 'function') {
        ref(node);
      } else if (ref != null) {
        (ref as RefObject<T>).current = node;
      }
    });
}

export function isTextChildren(
  children:
    | React.ReactNode
    | ((state: PressableStateCallbackType) => React.ReactNode),
) {
  return Array.isArray(children)
    ? children.every((child) => typeof child === 'string')
    : typeof children === 'string';
}

export { SlotImage, SlotPressable, SlotText, SlotView };
