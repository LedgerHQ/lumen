import { describe, expect, it, jest } from '@jest/globals';
import { ledgerLiveThemes } from '@ledgerhq/lumen-design-core';
import { render, screen } from '@testing-library/react-native';
import type { ReactNode } from 'react';
import type { StyledPressableProps } from '../../../styles';
import { ThemeProvider } from '../../Components/core/ThemeProvider/ThemeProvider';
import { Pressable } from '../../Components/primitives';
import type { RenderProp } from '../useRender';
import type { ButtonRenderState } from './useButtonRender';
import { useButtonRender } from './useButtonRender';

const TestWrapper = ({ children }: { children: ReactNode }) => (
  <ThemeProvider themes={ledgerLiveThemes} colorScheme='dark' locale='en'>
    {children}
  </ThemeProvider>
);

type TestButtonProps = {
  disabled?: boolean;
  interactive?: boolean;
  render?: RenderProp<
    ButtonRenderState<{ active: boolean }>,
    StyledPressableProps
  >;
} & StyledPressableProps;

const TestButton = ({
  disabled,
  interactive,
  render: renderProp,
  ...props
}: TestButtonProps) =>
  useButtonRender({
    render: renderProp,
    defaultComponent: Pressable,
    disabled,
    interactive,
    state: { active: true },
    props: { testID: 'root', ...props },
  });

const renderButton = (props: TestButtonProps = {}) =>
  render(<TestButton {...props} />, { wrapper: TestWrapper });

describe('useButtonRender', () => {
  it('should give the root the button role and an enabled state', () => {
    renderButton();
    const root = screen.getByTestId('root');
    expect(root.props.accessibilityRole).toBe('button');
    expect(root.props.accessibilityState).toMatchObject({ disabled: false });
  });

  it('should disable the root and expose it in the accessibility state', () => {
    renderButton({ disabled: true });
    const root = screen.getByTestId('root');
    expect(root.props.accessibilityState).toMatchObject({ disabled: true });
  });

  it('should keep the caller accessibility state alongside disabled', () => {
    renderButton({ disabled: true, accessibilityState: { selected: true } });
    expect(screen.getByTestId('root').props.accessibilityState).toMatchObject({
      disabled: true,
      selected: true,
    });
  });

  it('should let the caller override the role', () => {
    renderButton({ accessibilityRole: 'link' });
    expect(screen.getByTestId('root').props.accessibilityRole).toBe('link');
  });

  it('should pass the props through untouched when not interactive', () => {
    renderButton({ interactive: false, disabled: true });
    const root = screen.getByTestId('root');
    expect(root.props.accessibilityRole).toBeUndefined();
    expect(root.props.accessibilityState?.disabled).toBeUndefined();
  });

  it('should add disabled to the render state', () => {
    const renderSpy = jest.fn();
    renderButton({
      disabled: true,
      render: (props, state) => {
        renderSpy(state);
        return <Pressable {...props} />;
      },
    });
    expect(renderSpy).toHaveBeenCalledWith({ active: true, disabled: true });
  });

  it('should apply the button props to a render element', () => {
    renderButton({
      disabled: true,
      render: <Pressable testID='custom' />,
    });
    const root = screen.getByTestId('custom');
    expect(root.props.accessibilityRole).toBe('button');
    expect(root.props.accessibilityState).toMatchObject({ disabled: true });
  });
});
