import { describe, it, expect, jest } from '@jest/globals';
import { ledgerLiveThemes } from '@ledgerhq/lumen-design-core';
import { render, screen, fireEvent } from '@testing-library/react-native';
import { Pressable } from 'react-native';
import { ThemeProvider } from '../ThemeProvider/ThemeProvider';
import {
  NavBar,
  NavBarBackButton,
  NavBarCoinCapsule,
  NavBarContent,
  NavBarDescription,
  NavBarTitle,
  NavBarTrailing,
} from './NavBar';

const renderWithProvider = (component: React.ReactElement) => {
  return render(
    <ThemeProvider themes={ledgerLiveThemes} colorScheme='dark' locale='en'>
      {component}
    </ThemeProvider>,
  );
};

const MockIcon = () => <></>;

describe('NavBar', () => {
  describe('Rendering', () => {
    it('should render with title', () => {
      renderWithProvider(
        <NavBar testID='navbar' density='compact'>
          <NavBarContent>
            <NavBarTitle>Test Title</NavBarTitle>
          </NavBarContent>
        </NavBar>,
      );

      expect(screen.getByText('Test Title')).toBeTruthy();
      expect(screen.getByTestId('navbar')).toBeTruthy();
    });

    it('should render with title and description', () => {
      renderWithProvider(
        <NavBar testID='navbar' density='expanded'>
          <NavBarContent>
            <NavBarTitle>Test Title</NavBarTitle>
            <NavBarDescription>Test Description</NavBarDescription>
          </NavBarContent>
        </NavBar>,
      );

      expect(screen.getByText('Test Title')).toBeTruthy();
      expect(screen.getByText('Test Description')).toBeTruthy();
    });

    it('should render with back button', () => {
      const onPress = jest.fn();
      renderWithProvider(
        <NavBar testID='navbar' density='compact'>
          <NavBarBackButton onPress={onPress} />
          <NavBarContent>
            <NavBarTitle>Test Title</NavBarTitle>
          </NavBarContent>
        </NavBar>,
      );

      expect(screen.getByLabelText('Go back')).toBeTruthy();
    });

    it('should render with coin capsule', () => {
      renderWithProvider(
        <NavBar testID='navbar' density='compact'>
          <NavBarContent>
            <NavBarCoinCapsule ticker='BTC' leadingContent={<MockIcon />} />
          </NavBarContent>
        </NavBar>,
      );

      expect(screen.getByText('BTC')).toBeTruthy();
    });

    it('should render with all components', () => {
      const onPress = jest.fn();
      renderWithProvider(
        <NavBar testID='navbar' density='expanded'>
          <NavBarBackButton onPress={onPress} />
          <NavBarContent>
            <NavBarTitle>Test Title</NavBarTitle>
            <NavBarDescription>Test Description</NavBarDescription>
          </NavBarContent>
        </NavBar>,
      );

      expect(screen.getByLabelText('Go back')).toBeTruthy();
      expect(screen.getByText('Test Title')).toBeTruthy();
      expect(screen.getByText('Test Description')).toBeTruthy();
    });
  });

  describe('Density', () => {
    it.each(['compact', 'expanded'] as const)(
      'should render with %s density',
      (density) => {
        renderWithProvider(
          <NavBar testID='navbar' density={density}>
            <NavBarContent>
              <NavBarTitle>Test Title</NavBarTitle>
            </NavBarContent>
          </NavBar>,
        );

        expect(screen.getByTestId('navbar')).toBeTruthy();
      },
    );
  });

  describe('NavBarTitle', () => {
    it('should truncate to 1 line in compact mode', () => {
      renderWithProvider(
        <NavBar density='compact'>
          <NavBarContent>
            <NavBarTitle testID='title'>Very long title text</NavBarTitle>
          </NavBarContent>
        </NavBar>,
      );

      const title = screen.getByTestId('title');
      expect(title.props.numberOfLines).toBe(1);
    });

    it('should truncate to 2 lines in expanded mode', () => {
      renderWithProvider(
        <NavBar density='expanded'>
          <NavBarContent>
            <NavBarTitle testID='title'>Very long title text</NavBarTitle>
          </NavBarContent>
        </NavBar>,
      );

      const title = screen.getByTestId('title');
      expect(title.props.numberOfLines).toBe(2);
    });

    it('should accept custom style prop', () => {
      const customStyle = { opacity: 0.5 };
      renderWithProvider(
        <NavBar density='compact'>
          <NavBarContent>
            <NavBarTitle testID='title' style={customStyle}>
              Test
            </NavBarTitle>
          </NavBarContent>
        </NavBar>,
      );

      const title = screen.getByTestId('title');
      const styles = Array.isArray(title.props.style)
        ? title.props.style
        : [title.props.style];
      expect(styles.some((s: { opacity?: number }) => s?.opacity === 0.5)).toBe(
        true,
      );
    });
  });

  describe('NavBarDescription', () => {
    it('should truncate to 1 line in compact mode', () => {
      renderWithProvider(
        <NavBar density='compact'>
          <NavBarContent>
            <NavBarTitle>Title</NavBarTitle>
            <NavBarDescription testID='description'>
              Very long description text
            </NavBarDescription>
          </NavBarContent>
        </NavBar>,
      );

      const description = screen.getByTestId('description');
      expect(description.props.numberOfLines).toBe(1);
    });

    it('should truncate to 3 lines in expanded mode', () => {
      renderWithProvider(
        <NavBar density='expanded'>
          <NavBarContent>
            <NavBarTitle>Title</NavBarTitle>
            <NavBarDescription testID='description'>
              Very long description text
            </NavBarDescription>
          </NavBarContent>
        </NavBar>,
      );

      const description = screen.getByTestId('description');
      expect(description.props.numberOfLines).toBe(3);
    });

    it('should accept custom style prop', () => {
      const customStyle = { opacity: 0.7 };
      renderWithProvider(
        <NavBar density='expanded'>
          <NavBarContent>
            <NavBarTitle>Title</NavBarTitle>
            <NavBarDescription testID='description' style={customStyle}>
              Test
            </NavBarDescription>
          </NavBarContent>
        </NavBar>,
      );

      const description = screen.getByTestId('description');
      const styles = Array.isArray(description.props.style)
        ? description.props.style
        : [description.props.style];
      expect(styles.some((s: { opacity?: number }) => s?.opacity === 0.7)).toBe(
        true,
      );
    });
  });

  describe('NavBarBackButton', () => {
    it('should call onPress when pressed', () => {
      const handlePress = jest.fn();
      renderWithProvider(
        <NavBar density='compact'>
          <NavBarBackButton onPress={handlePress} />
          <NavBarContent>
            <NavBarTitle>Test Title</NavBarTitle>
          </NavBarContent>
        </NavBar>,
      );

      fireEvent.press(screen.getByLabelText('Go back'));
      expect(handlePress).toHaveBeenCalledTimes(1);
    });

    it('should accept custom accessibilityLabel', () => {
      const handlePress = jest.fn();
      renderWithProvider(
        <NavBar density='compact'>
          <NavBarBackButton
            onPress={handlePress}
            accessibilityLabel='Navigate back'
          />
          <NavBarContent>
            <NavBarTitle>Test Title</NavBarTitle>
          </NavBarContent>
        </NavBar>,
      );

      expect(screen.getByLabelText('Navigate back')).toBeTruthy();
    });
  });

  describe('NavBarCoinCapsule', () => {
    it('should render ticker and leading content', () => {
      renderWithProvider(
        <NavBar density='compact'>
          <NavBarContent>
            <NavBarCoinCapsule ticker='ETH' leadingContent={<MockIcon />} />
          </NavBarContent>
        </NavBar>,
      );

      expect(screen.getByText('ETH')).toBeTruthy();
    });
  });

  describe('NavBarTrailing', () => {
    it('should render trailing content in compact mode', () => {
      renderWithProvider(
        <NavBar density='compact'>
          <NavBarBackButton />
          <NavBarContent>
            <NavBarTitle>Test Title</NavBarTitle>
          </NavBarContent>
          <NavBarTrailing>
            <MockIcon />
          </NavBarTrailing>
        </NavBar>,
      );

      expect(screen.getByText('Test Title')).toBeTruthy();
    });

    it('should render trailing content in expanded mode', () => {
      renderWithProvider(
        <NavBar density='expanded'>
          <NavBarBackButton />
          <NavBarContent>
            <NavBarTitle>Test Title</NavBarTitle>
          </NavBarContent>
          <NavBarTrailing>
            <MockIcon />
          </NavBarTrailing>
        </NavBar>,
      );

      expect(screen.getByText('Test Title')).toBeTruthy();
    });

    it('should accept custom style prop', () => {
      const customStyle = { opacity: 0.8 };
      renderWithProvider(
        <NavBar density='compact'>
          <NavBarContent>
            <NavBarTitle>Title</NavBarTitle>
          </NavBarContent>
          <NavBarTrailing testID='trailing' style={customStyle}>
            <MockIcon />
          </NavBarTrailing>
        </NavBar>,
      );

      const trailing = screen.getByTestId('trailing');
      const styles = Array.isArray(trailing.props.style)
        ? trailing.props.style
        : [trailing.props.style];
      expect(styles.some((s: { opacity?: number }) => s?.opacity === 0.8)).toBe(
        true,
      );
    });
  });

  describe('NavBarContent', () => {
    it('should render content in both compact and expanded modes', () => {
      const { rerender } = renderWithProvider(
        <NavBar density='compact'>
          <NavBarContent>
            <NavBarTitle>Title</NavBarTitle>
            <NavBarDescription>Description</NavBarDescription>
          </NavBarContent>
        </NavBar>,
      );

      expect(screen.getByText('Title')).toBeTruthy();
      expect(screen.getByText('Description')).toBeTruthy();

      rerender(
        <ThemeProvider themes={ledgerLiveThemes} colorScheme='dark' locale='en'>
          <NavBar density='expanded'>
            <NavBarContent>
              <NavBarTitle>Title</NavBarTitle>
              <NavBarDescription>Description</NavBarDescription>
            </NavBarContent>
          </NavBar>
        </ThemeProvider>,
      );

      expect(screen.getByText('Title')).toBeTruthy();
      expect(screen.getByText('Description')).toBeTruthy();
    });

    it('should render back button in all modes', () => {
      const onPress = jest.fn();
      const { rerender } = renderWithProvider(
        <NavBar density='compact'>
          <NavBarBackButton onPress={onPress} />
          <NavBarContent>
            <NavBarTitle>Title</NavBarTitle>
          </NavBarContent>
        </NavBar>,
      );

      expect(screen.getByLabelText('Go back')).toBeTruthy();

      rerender(
        <ThemeProvider themes={ledgerLiveThemes} colorScheme='dark' locale='en'>
          <NavBar density='expanded'>
            <NavBarBackButton onPress={onPress} />
            <NavBarContent>
              <NavBarTitle>Title</NavBarTitle>
            </NavBarContent>
          </NavBar>
        </ThemeProvider>,
      );

      expect(screen.getByLabelText('Go back')).toBeTruthy();
    });
  });

  describe('Context', () => {
    it('should throw error when NavBarTitle used outside NavBar', () => {
      // Suppress console.error for this test
      const originalError = console.error;
      console.error = jest.fn();

      expect(() => {
        renderWithProvider(<NavBarTitle>Title</NavBarTitle>);
      }).toThrow();

      console.error = originalError;
    });

    it('should throw error when NavBarDescription used outside NavBar', () => {
      const originalError = console.error;
      console.error = jest.fn();

      expect(() => {
        renderWithProvider(<NavBarDescription>Description</NavBarDescription>);
      }).toThrow();

      console.error = originalError;
    });

    it('should throw error when NavBarContent used outside NavBar', () => {
      const originalError = console.error;
      console.error = jest.fn();

      expect(() => {
        renderWithProvider(
          <NavBarContent>
            <NavBarTitle>Title</NavBarTitle>
          </NavBarContent>,
        );
      }).toThrow();

      console.error = originalError;
    });
  });

  describe('NavBarBackButton render prop', () => {
    it('should render the given element and merge onPress', () => {
      const onPress = jest.fn();
      const onElementPress = jest.fn();
      renderWithProvider(
        <NavBarBackButton
          onPress={onPress}
          render={<Pressable testID='custom-root' onPress={onElementPress} />}
        />,
      );

      fireEvent.press(screen.getByTestId('custom-root'));
      expect(onElementPress).toHaveBeenCalledTimes(1);
      expect(onPress).toHaveBeenCalledTimes(1);
    });
  });
});
