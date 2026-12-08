import { describe, it, expect, jest } from '@jest/globals';
import { ledgerLiveThemes } from '@ledgerhq/lumen-design-core';
import { render, fireEvent } from '@testing-library/react-native';
import { createRef } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ThemeProvider } from '../ThemeProvider/ThemeProvider';
import { GlobalTooltipBottomSheet } from './GlobalTooltipBottomSheet';
import { GlobalTooltipProvider } from './GlobalTooltipContext';
import { Tooltip, TooltipTrigger, TooltipContent } from './Tooltip';

const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <ThemeProvider themes={ledgerLiveThemes} colorScheme='dark' locale='en'>
    <GlobalTooltipProvider>
      {children}
      <GlobalTooltipBottomSheet />
    </GlobalTooltipProvider>
  </ThemeProvider>
);

describe('Tooltip', () => {
  it('renders and triggers tooltip', () => {
    const { getByText } = render(
      <TestWrapper>
        <Tooltip>
          <TooltipTrigger>
            <View>
              <Text>Press me</Text>
            </View>
          </TooltipTrigger>
          <TooltipContent
            title='Help'
            content={<Text>Helpful information</Text>}
          />
        </Tooltip>
      </TestWrapper>,
    );

    expect(getByText('Press me')).toBeTruthy();

    fireEvent.press(getByText('Press me'));

    expect(getByText('Help')).toBeTruthy();
    expect(getByText('Helpful information')).toBeTruthy();
  });

  it('works in controlled mode', () => {
    const onOpenChange = jest.fn();
    const { getByText } = render(
      <TestWrapper>
        <Tooltip onOpenChange={onOpenChange}>
          <TooltipTrigger>
            <View>
              <Text>Press me</Text>
            </View>
          </TooltipTrigger>
          <TooltipContent title='Help' content={<Text>Info</Text>} />
        </Tooltip>
      </TestWrapper>,
    );

    fireEvent.press(getByText('Press me'));
    expect(onOpenChange).toHaveBeenCalledWith(true);
  });

  it('requires GlobalTooltipProvider', () => {
    const originalError = console.error;
    console.error = jest.fn();

    expect(() => {
      render(
        <Tooltip>
          <TooltipTrigger>
            <Text>Trigger</Text>
          </TooltipTrigger>
          <TooltipContent title='Title' content={<Text>Content</Text>} />
        </Tooltip>,
      );
    }).toThrow();

    console.error = originalError;
  });
});

describe('TooltipTrigger prop forwarding', () => {
  it('forwards ref, lx and element props', () => {
    const ref = createRef<View>();
    const { getByTestId } = render(
      <TestWrapper>
        <Tooltip>
          <TooltipTrigger ref={ref} testID='trigger' lx={{ padding: 's8' }}>
            <Text>Press me</Text>
          </TooltipTrigger>
          <TooltipContent content={<Text>Info</Text>} />
        </Tooltip>
      </TestWrapper>,
    );

    const trigger = getByTestId('trigger');
    expect(ref.current).not.toBeNull();
    expect(StyleSheet.flatten(trigger.props.style).padding).toBe(8);
  });

  it('applies lx to an asChild trigger', () => {
    const { getByTestId } = render(
      <TestWrapper>
        <Tooltip>
          <TooltipTrigger asChild lx={{ padding: 's8' }}>
            <Pressable testID='trigger'>
              <Text>Press me</Text>
            </Pressable>
          </TooltipTrigger>
          <TooltipContent content={<Text>Info</Text>} />
        </Tooltip>
      </TestWrapper>,
    );

    expect(StyleSheet.flatten(getByTestId('trigger').props.style).padding).toBe(
      8,
    );
  });

  it('calls the consumer onPress after opening the tooltip', () => {
    const onPress = jest.fn();
    const { getByTestId, getByText } = render(
      <TestWrapper>
        <Tooltip>
          <TooltipTrigger testID='trigger' onPress={onPress}>
            <Text>Press me</Text>
          </TooltipTrigger>
          <TooltipContent content={<Text>Info</Text>} />
        </Tooltip>
      </TestWrapper>,
    );

    fireEvent.press(getByTestId('trigger'));

    expect(onPress).toHaveBeenCalledTimes(1);
    expect(getByText('Info')).toBeTruthy();
  });
});
