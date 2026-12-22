import { describe, expect, it, jest } from '@jest/globals';
import { ledgerLiveThemes } from '@ledgerhq/lumen-design-core';
import { fireEvent, render, screen } from '@testing-library/react-native';
import { Pressable } from 'react-native';
import { ThemeProvider } from '../ThemeProvider/ThemeProvider';
import { Button } from './Button';

const renderWithProvider = (component: React.ReactElement) => {
  return render(
    <ThemeProvider themes={ledgerLiveThemes} colorScheme='dark' locale='en'>
      {component}
    </ThemeProvider>,
  );
};

describe('Button', () => {
  it('should render its label and call onPress', () => {
    const onPress = jest.fn();
    renderWithProvider(<Button onPress={onPress}>Submit</Button>);

    fireEvent.press(screen.getByText('Submit'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('should render the given element, keep the label and merge onPress', () => {
    const onPress = jest.fn();
    const onElementPress = jest.fn();
    renderWithProvider(
      <Button
        onPress={onPress}
        render={<Pressable testID='custom-root' onPress={onElementPress} />}
      >
        Submit
      </Button>,
    );

    expect(screen.getByText('Submit')).toBeTruthy();
    fireEvent.press(screen.getByTestId('custom-root'));
    expect(onElementPress).toHaveBeenCalledTimes(1);
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
