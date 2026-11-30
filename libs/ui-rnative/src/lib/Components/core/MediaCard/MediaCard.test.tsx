import { describe, it, expect, jest } from '@jest/globals';
import { ledgerLiveThemes } from '@ledgerhq/lumen-design-core';
import { fireEvent, render, screen } from '@testing-library/react-native';
import type { ReactNode } from 'react';
import { Pressable } from 'react-native';
import { ThemeProvider } from '../ThemeProvider/ThemeProvider';
import { MediaCard, MediaCardTitle } from './MediaCard';

const TestWrapper = ({ children }: { children: ReactNode }) => (
  <ThemeProvider themes={ledgerLiveThemes} colorScheme='dark' locale='en'>
    {children}
  </ThemeProvider>
);

const makeProps = () => ({
  imageUrl: 'https://example.com/image.jpg',
  onPress: jest.fn(),
  onClose: jest.fn(),
});

describe('MediaCard', () => {
  it('should render title', () => {
    const { getByText } = render(
      <TestWrapper>
        <MediaCard {...makeProps()}>
          <MediaCardTitle>Title</MediaCardTitle>
        </MediaCard>
      </TestWrapper>,
    );

    getByText('Title');
  });

  it('should render leading content and title', () => {
    const { getByText } = render(
      <TestWrapper>
        <MediaCard {...makeProps()}>
          <MediaCardTitle>Tag</MediaCardTitle>
          <MediaCardTitle>Title</MediaCardTitle>
        </MediaCard>
      </TestWrapper>,
    );

    getByText('Tag');
    getByText('Title');
  });

  it('should fire onPress on press', () => {
    const props = makeProps();
    const { getByTestId } = render(
      <TestWrapper>
        <MediaCard {...props} testID='media-card'>
          <MediaCardTitle>Title</MediaCardTitle>
        </MediaCard>
      </TestWrapper>,
    );

    fireEvent.press(getByTestId('media-card'));
    expect(props.onPress).toHaveBeenCalledTimes(1);
  });

  it('should render image when imageUrl is provided', () => {
    const { getByTestId } = render(
      <TestWrapper>
        <MediaCard {...makeProps()}>
          <MediaCardTitle>Title</MediaCardTitle>
        </MediaCard>
      </TestWrapper>,
    );

    expect(getByTestId('media-card-image')).toBeTruthy();
  });

  it('should hide image on error', () => {
    const { getByTestId, queryByTestId } = render(
      <TestWrapper>
        <MediaCard {...makeProps()}>
          <MediaCardTitle>Title</MediaCardTitle>
        </MediaCard>
      </TestWrapper>,
    );

    const img = getByTestId('media-card-image');
    fireEvent(img, 'onError');

    expect(queryByTestId('media-card-image')).toBeNull();
  });

  it('should fire onClose on close button press', () => {
    const props = makeProps();
    const { getByTestId } = render(
      <TestWrapper>
        <MediaCard {...props}>
          <MediaCardTitle>Title</MediaCardTitle>
        </MediaCard>
      </TestWrapper>,
    );

    fireEvent.press(getByTestId('media-card-close-button'));
    expect(props.onClose).toHaveBeenCalledTimes(1);
  });

  it('should not render close button when onClose is not provided', () => {
    const { queryByTestId } = render(
      <TestWrapper>
        <MediaCard imageUrl='https://example.com/image.jpg'>
          <MediaCardTitle>Title</MediaCardTitle>
        </MediaCard>
      </TestWrapper>,
    );

    expect(queryByTestId('media-card-close-button')).toBeNull();
  });

  it('should not have button role when onPress is not provided', () => {
    const { getByTestId } = render(
      <TestWrapper>
        <MediaCard imageUrl='https://example.com/image.jpg' testID='media-card'>
          <MediaCardTitle>Title</MediaCardTitle>
        </MediaCard>
      </TestWrapper>,
    );

    expect(getByTestId('media-card').props.accessibilityRole).toBeUndefined();
  });

  describe('Render prop', () => {
    it('should render the given element, keep the children and merge onPress', () => {
      const onPress = jest.fn();
      const onElementPress = jest.fn();
      render(
        <TestWrapper>
          <MediaCard
            imageUrl='https://example.com/image.jpg'
            onPress={onPress}
            render={<Pressable testID='custom-root' onPress={onElementPress} />}
          >
            <MediaCardTitle>Title</MediaCardTitle>
          </MediaCard>
        </TestWrapper>,
      );

      expect(screen.getByText('Title')).toBeTruthy();
      fireEvent.press(screen.getByTestId('custom-root'));
      expect(onElementPress).toHaveBeenCalledTimes(1);
      expect(onPress).toHaveBeenCalledTimes(1);
    });
  });
});
