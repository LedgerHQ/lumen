import { describe, expect, it, jest } from '@jest/globals';
import { ledgerLiveThemes } from '@ledgerhq/lumen-design-core';
import { fireEvent, render, screen } from '@testing-library/react-native';
import type { ReactNode, Ref } from 'react';
import { createRef } from 'react';
import type { PressableProps, ViewProps } from 'react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ThemeProvider } from '../../Components/core/ThemeProvider/ThemeProvider';
import type { RenderState, WithRenderProp } from './types';
import { useRender } from './useRender';

const TestWrapper = ({ children }: { children: ReactNode }) => (
  <ThemeProvider themes={ledgerLiveThemes} colorScheme='dark' locale='en'>
    {children}
  </ThemeProvider>
);

type State = { disabled: boolean };

type TestButtonProps = PressableProps &
  WithRenderProp<State> & { ref?: Ref<View>; disabled?: boolean };

const TestButton = ({
  render: renderProp,
  ref,
  disabled = false,
  children,
  ...props
}: TestButtonProps) =>
  useRender<State, PressableProps, View>({
    render: renderProp,
    ref,
    state: { disabled },
    props: {
      ...props,
      testID: 'test-button',
      style: { padding: 12 },
      children: <Text>{children as ReactNode}</Text>,
    },
  });

const flatStyle = (testID: string): Record<string, unknown> =>
  StyleSheet.flatten(screen.getByTestId(testID).props.style) ?? {};

describe('useRender', () => {
  describe('Rendering', () => {
    it('should render a Pressable by default', () => {
      render(<TestButton>Label</TestButton>, { wrapper: TestWrapper });
      expect(screen.getByText('Label')).toBeTruthy();
      expect(flatStyle('test-button')).toMatchObject({ padding: 12 });
    });

    it('should render the given default component', () => {
      const Plain = () =>
        useRender<RenderState, ViewProps, View>({
          defaultComponent: View,
          props: { testID: 'plain' },
        });
      render(<Plain />, { wrapper: TestWrapper });
      expect(screen.getByTestId('plain')).toBeTruthy();
    });

    it('should keep the component children over the element children', () => {
      render(
        <TestButton
          render={
            <Pressable testID='own'>
              <Text>Own</Text>
            </Pressable>
          }
        >
          Label
        </TestButton>,
        { wrapper: TestWrapper },
      );
      expect(screen.getByText('Label')).toBeTruthy();
      expect(screen.queryByText('Own')).toBeNull();
    });

    it('should keep the element children when the component has none', () => {
      const Plain = () =>
        useRender({
          render: (
            <Pressable>
              <Text>Own</Text>
            </Pressable>
          ),
          props: {},
        });
      render(<Plain />, { wrapper: TestWrapper });
      expect(screen.getByText('Own')).toBeTruthy();
    });

    it('should render the given element and keep the component children', () => {
      render(
        <TestButton render={<Pressable accessibilityHint='custom' />}>
          Swap
        </TestButton>,
        { wrapper: TestWrapper },
      );
      expect(screen.getByText('Swap')).toBeTruthy();
      expect(screen.getByTestId('test-button').props.accessibilityHint).toBe(
        'custom',
      );
    });

    it('should call a render function with props and state', () => {
      const spy = jest.fn();
      const renderView = (props: object, state: State) => {
        spy(state);
        return <View {...props} accessibilityLabel='from-render' />;
      };
      render(
        <TestButton disabled render={renderView}>
          Go
        </TestButton>,
        { wrapper: TestWrapper },
      );

      expect(spy).toHaveBeenCalledWith({ disabled: true });
      expect(screen.getByLabelText('from-render')).toBeTruthy();
    });
  });

  describe('Styling', () => {
    it('should combine the component and element styles, element last', () => {
      render(
        <TestButton render={<Pressable style={{ padding: 4, margin: 2 }} />}>
          Go
        </TestButton>,
        { wrapper: TestWrapper },
      );
      expect(flatStyle('test-button')).toMatchObject({ padding: 4, margin: 2 });
    });
  });

  describe('Interactions', () => {
    it('should run both the component and the element press handlers', () => {
      const onComponentPress = jest.fn();
      const onElementPress = jest.fn();
      render(
        <TestButton
          onPress={onComponentPress}
          render={<Pressable onPress={onElementPress} />}
        >
          Go
        </TestButton>,
        { wrapper: TestWrapper },
      );

      fireEvent.press(screen.getByTestId('test-button'));

      expect(onComponentPress).toHaveBeenCalledTimes(1);
      expect(onElementPress).toHaveBeenCalledTimes(1);
    });
  });

  describe('Refs', () => {
    it('should set both the component and the element refs', () => {
      const componentRef = createRef<View>();
      const elementRef = createRef<View>();
      render(
        <TestButton ref={componentRef} render={<Pressable ref={elementRef} />}>
          Go
        </TestButton>,
        { wrapper: TestWrapper },
      );

      expect(componentRef.current).toBeTruthy();
      expect(elementRef.current).toBe(componentRef.current);
    });
  });
});
