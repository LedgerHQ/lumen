import { describe, it, expect, jest } from '@jest/globals';
import { ledgerLiveThemes } from '@ledgerhq/lumen-design-core';
import { render, fireEvent, screen } from '@testing-library/react-native';
import { Pressable } from 'react-native';

import { Settings } from '../../symbols';
import { Tag } from '../Tag';
import { ThemeProvider } from '../ThemeProvider/ThemeProvider';
import {
  Tile,
  TileContent,
  TileTitle,
  TileDescription,
  TileTrailingContent,
} from './Tile';

const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <ThemeProvider themes={ledgerLiveThemes} colorScheme='dark' locale='en'>
    {children}
  </ThemeProvider>
);

describe('Tile Component', () => {
  describe('Basic Rendering', () => {
    it('should render correctly with composite API', () => {
      const { getByText, getByTestId } = render(
        <TestWrapper>
          <Tile testID='tile'>
            <Settings size={24} />
            <TileContent>
              <TileTitle>Test Title</TileTitle>
            </TileContent>
          </Tile>
        </TestWrapper>,
      );

      expect(getByTestId('tile')).toBeTruthy();
      expect(getByText('Test Title')).toBeTruthy();
    });

    it('should render custom content', () => {
      const tagText = 'Test Tag';
      const { getByText } = render(
        <TestWrapper>
          <Tile testID='tile'>
            <Settings size={24} />
            <TileContent>
              <TileTitle>Test Title</TileTitle>
              <TileTrailingContent>
                <Tag label={tagText} />
              </TileTrailingContent>
            </TileContent>
          </Tile>
        </TestWrapper>,
      );

      expect(getByText('Test Title')).toBeTruthy();
      expect(getByText(tagText)).toBeTruthy();
    });
  });

  describe('Press Handlers', () => {
    it('should call onPress handler when pressed', () => {
      const handlePress = jest.fn();
      const { getByTestId } = render(
        <TestWrapper>
          <Tile onPress={handlePress} testID='tile'>
            <Settings size={24} />
            <TileContent>
              <TileTitle>Test Title</TileTitle>
            </TileContent>
          </Tile>
        </TestWrapper>,
      );

      fireEvent.press(getByTestId('tile'));

      expect(handlePress).toHaveBeenCalledTimes(1);
    });

    it('should call onLongPress handler when long pressed', () => {
      const handleLongPress = jest.fn();
      const { getByTestId } = render(
        <TestWrapper>
          <Tile onLongPress={handleLongPress} testID='tile'>
            <Settings size={24} />
            <TileContent>
              <TileTitle>Test Title</TileTitle>
            </TileContent>
          </Tile>
        </TestWrapper>,
      );

      fireEvent(getByTestId('tile'), 'onLongPress');

      expect(handleLongPress).toHaveBeenCalledTimes(1);
    });

    it('should support both onPress and onLongPress', () => {
      const handlePress = jest.fn();
      const handleLongPress = jest.fn();
      const { getByTestId } = render(
        <TestWrapper>
          <Tile
            onPress={handlePress}
            onLongPress={handleLongPress}
            testID='tile'
          >
            <Settings size={24} />
            <TileContent>
              <TileTitle>Test Title</TileTitle>
            </TileContent>
          </Tile>
        </TestWrapper>,
      );

      fireEvent.press(getByTestId('tile'));
      expect(handlePress).toHaveBeenCalledTimes(1);
      expect(handleLongPress).not.toHaveBeenCalled();

      fireEvent(getByTestId('tile'), 'onLongPress');
      expect(handleLongPress).toHaveBeenCalledTimes(1);
      expect(handlePress).toHaveBeenCalledTimes(1);
    });
  });

  describe('Context Propagation', () => {
    it('should propagate disabled state to pressable', () => {
      const { getByTestId } = render(
        <TestWrapper>
          <Tile disabled testID='tile'>
            <Settings size={24} />
            <TileContent>
              <TileTitle>Test Title</TileTitle>
            </TileContent>
          </Tile>
        </TestWrapper>,
      );

      const pressable = getByTestId('tile');
      expect(pressable.props.accessibilityState?.disabled).toBe(true);
    });

    it('should propagate disabled state to text components', () => {
      const { getByText } = render(
        <TestWrapper>
          <Tile disabled testID='tile'>
            <Settings size={24} />
            <TileContent>
              <TileTitle>Test Title</TileTitle>
              <TileDescription>Test Description</TileDescription>
            </TileContent>
          </Tile>
        </TestWrapper>,
      );

      expect(getByText('Test Title')).toBeTruthy();
      expect(getByText('Test Description')).toBeTruthy();
    });
  });

  describe('Accessibility', () => {
    it('should support custom accessibility label', () => {
      const customLabel = 'Custom accessibility label';
      const { getByTestId } = render(
        <TestWrapper>
          <Tile testID='tile' accessibilityLabel={customLabel}>
            <Settings size={24} />
            <TileContent>
              <TileTitle>Test Title</TileTitle>
            </TileContent>
          </Tile>
        </TestWrapper>,
      );

      const pressable = getByTestId('tile');
      expect(pressable.props.accessibilityLabel).toBe(customLabel);
    });

    it('should set accessibility role to button', () => {
      const { getByTestId } = render(
        <TestWrapper>
          <Tile testID='tile'>
            <Settings size={24} />
            <TileContent>
              <TileTitle>Test Title</TileTitle>
            </TileContent>
          </Tile>
        </TestWrapper>,
      );

      const pressable = getByTestId('tile');
      expect(pressable.props.accessibilityRole).toBe('button');
    });
  });

  describe('Complex Scenarios', () => {
    it('should render with all features combined', () => {
      const description = 'Full description';
      const tagText = 'Tag Label';

      const { getByText, getByTestId } = render(
        <TestWrapper>
          <Tile
            appearance='card'
            onPress={jest.fn()}
            onLongPress={jest.fn()}
            testID='tile'
          >
            <Settings size={24} />
            <TileContent>
              <TileTitle>Test Title</TileTitle>
              <TileDescription>{description}</TileDescription>
              <TileTrailingContent>
                <Tag label={tagText} />
              </TileTrailingContent>
            </TileContent>
          </Tile>
        </TestWrapper>,
      );

      expect(getByTestId('tile')).toBeTruthy();
      expect(getByText('Test Title')).toBeTruthy();
      expect(getByText(description)).toBeTruthy();
      expect(getByText(tagText)).toBeTruthy();
    });
  });

  describe('Render prop', () => {
    it('should render the given element, keep the children and merge onPress', () => {
      const onPress = jest.fn();
      const onElementPress = jest.fn();
      render(
        <TestWrapper>
          <Tile
            onPress={onPress}
            render={<Pressable testID='custom-root' onPress={onElementPress} />}
          >
            <TileContent>
              <TileTitle>Title</TileTitle>
            </TileContent>
          </Tile>
        </TestWrapper>,
      );

      expect(screen.getByText('Title')).toBeTruthy();
      fireEvent.press(screen.getByTestId('custom-root'));
      expect(onElementPress).toHaveBeenCalledTimes(1);
      expect(onPress).toHaveBeenCalledTimes(1);
    });
  });

  describe('numberOfLines', () => {
    const renderText = (props: { numberOfLines?: number } = {}) =>
      render(
        <TestWrapper>
          <Tile>
            <Settings size={24} />
            <TileContent>
              <TileTitle {...props}>Long title</TileTitle>
              <TileDescription {...props}>Long description</TileDescription>
            </TileContent>
          </Tile>
        </TestWrapper>,
      );

    it('truncates title and description to one line by default', () => {
      const { getByTestId } = renderText();

      expect(getByTestId('tile-title').props.numberOfLines).toBe(1);
      expect(getByTestId('tile-description').props.numberOfLines).toBe(1);
    });

    it('clamps title and description to the given number of lines', () => {
      const { getByTestId } = renderText({ numberOfLines: 3 });

      expect(getByTestId('tile-title').props.numberOfLines).toBe(3);
      expect(getByTestId('tile-description').props.numberOfLines).toBe(3);
    });

    it('falls back to one line when numberOfLines is undefined', () => {
      const { getByTestId } = renderText({ numberOfLines: undefined });

      expect(getByTestId('tile-title').props.numberOfLines).toBe(1);
      expect(getByTestId('tile-description').props.numberOfLines).toBe(1);
    });

    it('removes the limit when numberOfLines is 0', () => {
      const { getByTestId } = renderText({ numberOfLines: 0 });

      expect(getByTestId('tile-title').props.numberOfLines).toBe(0);
      expect(getByTestId('tile-description').props.numberOfLines).toBe(0);
    });
  });
});
