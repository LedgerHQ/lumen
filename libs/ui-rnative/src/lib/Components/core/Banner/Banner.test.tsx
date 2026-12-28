import { describe, it, expect, jest } from '@jest/globals';
import { ledgerLiveThemes } from '@ledgerhq/lumen-design-core';
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { View } from 'react-native';
import { InformationFill, WarningFill } from '../../symbols';
import { Button } from '../Button';
import { ThemeProvider } from '../ThemeProvider/ThemeProvider';
import {
  Banner,
  BannerActions,
  BannerContent,
  BannerDescription,
  BannerTitle,
  BannerTrailing,
} from './Banner';
import type { BannerAppearance } from './types';

const { colors } = ledgerLiveThemes.dark;

const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <ThemeProvider themes={ledgerLiveThemes} colorScheme='dark' locale='en'>
    {children}
  </ThemeProvider>
);

describe('Banner', () => {
  describe('Rendering', () => {
    it('should render the title, description and actions', () => {
      render(
        <TestWrapper>
          <Banner>
            <BannerContent>
              <BannerTitle>Network congestion</BannerTitle>
              <BannerDescription>
                Transactions may take longer.
              </BannerDescription>
              <BannerActions>
                <Button size='sm'>Learn more</Button>
              </BannerActions>
            </BannerContent>
          </Banner>
        </TestWrapper>,
      );

      screen.getByText('Network congestion');
      screen.getByText('Transactions may take longer.');
      screen.getByText('Learn more');
    });

    it('should render non-text description children as they are', () => {
      render(
        <TestWrapper>
          <Banner>
            <BannerContent>
              <BannerDescription>
                <View testID='custom-description' />
              </BannerDescription>
            </BannerContent>
          </Banner>
        </TestWrapper>,
      );

      screen.getByTestId('custom-description');
    });

    it('should render the trailing content on both layouts', () => {
      const { rerender } = render(
        <TestWrapper>
          <Banner>
            <BannerContent>
              <BannerDescription>Message</BannerDescription>
            </BannerContent>
            <BannerTrailing>
              <Button size='sm'>Card trailing</Button>
            </BannerTrailing>
          </Banner>
        </TestWrapper>,
      );
      screen.getByText('Card trailing');

      rerender(
        <TestWrapper>
          <Banner layout='bar'>
            <BannerContent>
              <BannerDescription>Message</BannerDescription>
            </BannerContent>
            <BannerTrailing>
              <Button size='sm'>Bar trailing</Button>
            </BannerTrailing>
          </Banner>
        </TestWrapper>,
      );
      screen.getByText('Bar trailing');
    });

    it('should forward onLayout from BannerTrailing on the bar', () => {
      const onLayout = jest.fn();
      render(
        <TestWrapper>
          <Banner layout='bar'>
            <BannerContent>
              <BannerDescription>Message</BannerDescription>
            </BannerContent>
            <BannerTrailing testID='trailing' onLayout={onLayout}>
              <Button size='sm'>Trailing</Button>
            </BannerTrailing>
          </Banner>
        </TestWrapper>,
      );

      const event = { nativeEvent: { layout: { width: 80 } } };
      act(() => {
        fireEvent(screen.getByTestId('trailing'), 'layout', event);
      });

      expect(onLayout).toHaveBeenCalledWith(event);
    });

    it('should give the title the header role', () => {
      render(
        <TestWrapper>
          <Banner>
            <BannerContent>
              <BannerTitle>Title</BannerTitle>
            </BannerContent>
          </Banner>
        </TestWrapper>,
      );

      expect(screen.getByRole('header', { name: 'Title' })).toBeTruthy();
    });
  });

  describe('Appearances', () => {
    it.each<[BannerAppearance, string, string]>([
      ['base', colors.bg.canvas, colors.bg.canvas],
      ['gray', colors.bg.surface, colors.bg.surface],
      ['accent', colors.bg.activeSubtle, colors.bg.activeSubtle],
      ['red', colors.bg.errorTransparent, colors.bg.errorTransparent],
      ['green', colors.bg.successTransparent, colors.bg.successTransparent],
      ['yellow', colors.bg.warningTransparent, colors.bg.warningTransparent],
    ])(
      'should apply the %s fill on both layouts',
      (appearance, cardFill, barFill) => {
        const { rerender } = render(
          <TestWrapper>
            <Banner testID='banner' appearance={appearance}>
              <BannerContent>
                <BannerDescription>Message</BannerDescription>
              </BannerContent>
            </Banner>
          </TestWrapper>,
        );
        expect(screen.getByTestId('banner').props.style.backgroundColor).toBe(
          cardFill,
        );

        rerender(
          <TestWrapper>
            <Banner testID='banner' appearance={appearance} layout='bar'>
              <BannerContent>
                <BannerDescription>Message</BannerDescription>
              </BannerContent>
            </Banner>
          </TestWrapper>,
        );
        expect(screen.getByTestId('banner').props.style.backgroundColor).toBe(
          barFill,
        );
      },
    );

    it('should default to the gray appearance', () => {
      render(
        <TestWrapper>
          <Banner testID='banner'>
            <BannerContent>
              <BannerDescription>Message</BannerDescription>
            </BannerContent>
          </Banner>
        </TestWrapper>,
      );

      expect(screen.getByTestId('banner').props.style.backgroundColor).toBe(
        colors.bg.surface,
      );
    });
  });

  describe('Icon', () => {
    it.each(['card', 'bar'] as const)(
      'should show no icon on the %s by default',
      (layout) => {
        render(
          <TestWrapper>
            <Banner layout={layout} appearance='yellow'>
              <BannerContent>
                <BannerDescription>Message</BannerDescription>
              </BannerContent>
            </Banner>
          </TestWrapper>,
        );

        expect(screen.UNSAFE_queryByType(WarningFill)).toBeNull();
        expect(screen.UNSAFE_queryByType(InformationFill)).toBeNull();
      },
    );

    it.each(['card', 'bar'] as const)(
      'should render the icon on the %s',
      (layout) => {
        render(
          <TestWrapper>
            <Banner layout={layout} appearance='yellow' icon={WarningFill}>
              <BannerContent>
                <BannerDescription>Message</BannerDescription>
              </BannerContent>
            </Banner>
          </TestWrapper>,
        );

        expect(screen.UNSAFE_queryByType(WarningFill)).not.toBeNull();
      },
    );

    it.each<[BannerAppearance, string]>([
      ['base', 'base'],
      ['gray', 'base'],
      ['accent', 'base'],
      ['red', 'error'],
      ['green', 'success'],
      ['yellow', 'warning'],
    ])('should color the icon of the %s appearance', (appearance, color) => {
      render(
        <TestWrapper>
          <Banner appearance={appearance} icon={InformationFill}>
            <BannerContent>
              <BannerDescription>Message</BannerDescription>
            </BannerContent>
          </Banner>
        </TestWrapper>,
      );

      expect(screen.UNSAFE_getByType(InformationFill).props.lx).toEqual({
        color,
      });
    });
  });

  describe('Close button', () => {
    it('should not render without onClose', () => {
      render(
        <TestWrapper>
          <Banner>
            <BannerContent>
              <BannerDescription>Message</BannerDescription>
            </BannerContent>
          </Banner>
        </TestWrapper>,
      );

      expect(screen.queryByTestId('banner-close-button')).toBeNull();
    });

    it.each(['card', 'bar'] as const)(
      'should call onClose when pressed on the %s',
      (layout) => {
        const onClose = jest.fn();
        render(
          <TestWrapper>
            <Banner layout={layout} onClose={onClose}>
              <BannerContent>
                <BannerDescription>Message</BannerDescription>
              </BannerContent>
            </Banner>
          </TestWrapper>,
        );

        expect(onClose).not.toHaveBeenCalled();
        fireEvent.press(screen.getByTestId('banner-close-button'));
        expect(onClose).toHaveBeenCalledTimes(1);
      },
    );

    it('should use closeAriaLabel as its accessible label', () => {
      render(
        <TestWrapper>
          <Banner onClose={() => {}} closeAriaLabel='Dismiss update'>
            <BannerContent>
              <BannerDescription>Message</BannerDescription>
            </BannerContent>
          </Banner>
        </TestWrapper>,
      );

      expect(
        screen.getByTestId('banner-close-button').props.accessibilityLabel,
      ).toBe('Dismiss update');
    });

    it('should fall back to the translated label', () => {
      render(
        <TestWrapper>
          <Banner onClose={() => {}}>
            <BannerContent>
              <BannerDescription>Message</BannerDescription>
            </BannerContent>
          </Banner>
        </TestWrapper>,
      );

      expect(
        screen.getByTestId('banner-close-button').props.accessibilityLabel,
      ).toBe('Close');
    });
  });

  describe('Context', () => {
    it('should render BannerTitle as a header in a bar', () => {
      render(
        <TestWrapper>
          <Banner layout='bar'>
            <BannerContent>
              <BannerTitle>Title</BannerTitle>
            </BannerContent>
          </Banner>
        </TestWrapper>,
      );

      const title = screen.getByRole('header', { name: 'Title' });
      expect(title.props.numberOfLines).toBeUndefined();
    });

    it.each([
      [
        'BannerContent',
        <BannerContent key='content'>
          <View />
        </BannerContent>,
      ],
      ['BannerTitle', <BannerTitle key='title'>Title</BannerTitle>],
      [
        'BannerDescription',
        <BannerDescription key='description'>Message</BannerDescription>,
      ],
      [
        'BannerActions',
        <BannerActions key='actions'>
          <Button size='sm'>Action</Button>
        </BannerActions>,
      ],
      [
        'BannerTrailing',
        <BannerTrailing key='trailing'>
          <Button size='sm'>Action</Button>
        </BannerTrailing>,
      ],
    ])('should throw when %s is used outside Banner', (_, part) => {
      const errorSpy = jest
        .spyOn(console, 'error')
        .mockImplementation(() => undefined);

      expect(() => render(<TestWrapper>{part}</TestWrapper>)).toThrow(
        'must be used within Banner',
      );
      errorSpy.mockRestore();
    });

    it.each([
      ['BannerTitle', <BannerTitle key='title'>Title</BannerTitle>],
      [
        'BannerDescription',
        <BannerDescription key='description'>Message</BannerDescription>,
      ],
      [
        'BannerActions',
        <BannerActions key='actions'>
          <Button size='sm'>Action</Button>
        </BannerActions>,
      ],
    ])(
      'should throw when %s is used outside BannerContent',
      (consumerName, part) => {
        const errorSpy = jest
          .spyOn(console, 'error')
          .mockImplementation(() => undefined);

        expect(() =>
          render(
            <TestWrapper>
              <Banner>{part}</Banner>
            </TestWrapper>,
          ),
        ).toThrow(`${consumerName} must be used within BannerContent`);
        errorSpy.mockRestore();
      },
    );
  });
});
