import { describe, expect, it, jest } from '@jest/globals';
import type { PressableStateCallbackType } from 'react-native';
import { mergeProps } from './mergeProps';

const pressed = { pressed: true } as PressableStateCallbackType;

describe('mergeProps', () => {
  it('should let element props override own props', () => {
    expect(
      mergeProps({ testID: 'own', hitSlop: 4 }, { testID: 'element' }),
    ).toEqual({ testID: 'element', hitSlop: 4 });
  });

  it('should chain handlers, element first', () => {
    const calls: string[] = [];
    const merged = mergeProps(
      { onPress: () => calls.push('own') },
      { onPress: () => calls.push('element') },
    );
    merged.onPress();
    expect(calls).toEqual(['element', 'own']);
  });

  it('should keep the own handler when the element sets it undefined', () => {
    const onPress = jest.fn();
    const merged = mergeProps({ onPress }, { onPress: undefined });
    expect(merged.onPress).toBe(onPress);
  });

  it('should combine object styles, element last', () => {
    expect(
      mergeProps(
        { style: { padding: 1, margin: 1 } },
        { style: { padding: 2 } },
      ).style,
    ).toEqual({ padding: 2, margin: 1 });
  });

  it('should combine style functions with objects', () => {
    const ownFn = (state: PressableStateCallbackType) => ({
      opacity: state.pressed ? 0.5 : 1,
    });
    const elementFn = (state: PressableStateCallbackType) => ({
      margin: state.pressed ? 2 : 0,
    });

    expect(
      mergeProps({ style: ownFn }, { style: elementFn }).style(pressed),
    ).toEqual({
      opacity: 0.5,
      margin: 2,
    });
    expect(
      mergeProps({ style: ownFn }, { style: { margin: 3 } }).style(pressed),
    ).toEqual({ opacity: 0.5, margin: 3 });
    expect(
      mergeProps({ style: { padding: 1 } }, { style: elementFn }).style(
        pressed,
      ),
    ).toEqual({ padding: 1, margin: 2 });
    expect(mergeProps({}, { style: elementFn }).style(pressed)).toEqual({
      margin: 2,
    });
  });
});
