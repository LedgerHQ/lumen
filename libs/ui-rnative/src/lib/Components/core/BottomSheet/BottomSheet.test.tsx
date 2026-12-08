import { describe, it, expect, jest } from '@jest/globals';
import { ledgerLiveThemes } from '@ledgerhq/lumen-design-core';
import type { RenderOptions } from '@testing-library/react-native';
import { fireEvent, render, within } from '@testing-library/react-native';
import { createRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ThemeProvider } from '../ThemeProvider/ThemeProvider';
import { BottomSheet as BottomSheetComponent } from './BottomSheet';
import { BottomSheetContent } from './BottomSheetContent';
import { BottomSheetFooter } from './BottomSheetFooter';
import { BottomSheetHeader } from './BottomSheetHeader';
import { createHeaderSlot } from './BottomSheetHeaderSlot';
import { BottomSheetView } from './Scrollables';
// Mock react-native-gesture-handler which is used by @gorhom/bottom-sheet
jest.mock('react-native-gesture-handler', () => ({}));

const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <ThemeProvider themes={ledgerLiveThemes} colorScheme='dark' locale='en'>
    {children}
  </ThemeProvider>
);

const renderWithTheme = (
  ui: React.ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>,
) => render(ui, { wrapper: TestWrapper, ...options });

describe('BottomSheet', () => {
  it('exports BottomSheet component', () => {
    expect(BottomSheetComponent).toBeDefined();
  });

  it('exports useBottomSheetContext hook', () => {
    const { useBottomSheetContext } = require('./BottomSheet');
    expect(useBottomSheetContext).toBeDefined();
  });

  describe('rendering', () => {
    it('renders with children', () => {
      const { BottomSheet } = require('./BottomSheet');
      const { getByText } = renderWithTheme(
        <BottomSheet testID='bottom-sheet'>
          <View>
            <Text>Test Content</Text>
          </View>
        </BottomSheet>,
      );

      expect(getByText('Test Content')).toBeTruthy();
    });

    it('renders with testID', () => {
      const { BottomSheet } = require('./BottomSheet');
      const { getByTestId } = renderWithTheme(
        <BottomSheet testID='my-bottom-sheet'>
          <Text>Content</Text>
        </BottomSheet>,
      );

      expect(getByTestId('my-bottom-sheet')).toBeTruthy();
    });

    it('forwards ref correctly', () => {
      const { BottomSheet } = require('./BottomSheet');
      const ref = { current: null };
      renderWithTheme(
        <BottomSheet ref={ref} testID='bottom-sheet'>
          <Text>Content</Text>
        </BottomSheet>,
      );

      expect(ref.current).toBeTruthy();
    });
  });

  describe('snap points', () => {
    it('uses default snapPoints "fullWithOffset" when not specified', () => {
      const { BottomSheet } = require('./BottomSheet');
      const { getByTestId } = renderWithTheme(
        <BottomSheet testID='bottom-sheet'>
          <Text>Content</Text>
        </BottomSheet>,
      );

      const element = getByTestId('bottom-sheet');
      expect(element.props['data-snap-points']).toBe(JSON.stringify([1309]));
    });

    it('renders with snapPoints preset "full"', () => {
      const { BottomSheet } = require('./BottomSheet');
      const { getByTestId } = renderWithTheme(
        <BottomSheet snapPoints='full' testID='bottom-sheet'>
          <Text>Content</Text>
        </BottomSheet>,
      );

      const element = getByTestId('bottom-sheet');
      expect(element.props['data-snap-points']).toBe(JSON.stringify([1334]));
    });

    it('renders with snapPoints preset "quarter"', () => {
      const { BottomSheet } = require('./BottomSheet');
      const { getByTestId } = renderWithTheme(
        <BottomSheet snapPoints='small' testID='bottom-sheet'>
          <Text>Content</Text>
        </BottomSheet>,
      );

      const element = getByTestId('bottom-sheet');
      expect(element.props['data-snap-points']).toBe(JSON.stringify(['25%']));
    });

    it('renders with custom snapPoints array (percentages)', () => {
      const { BottomSheet } = require('./BottomSheet');
      const customSnapPoints = ['30%', '60%', '90%'];
      const { getByTestId } = renderWithTheme(
        <BottomSheet snapPoints={customSnapPoints} testID='bottom-sheet'>
          <Text>Content</Text>
        </BottomSheet>,
      );

      const element = getByTestId('bottom-sheet');
      expect(element.props['data-snap-points']).toBe(
        JSON.stringify(customSnapPoints),
      );
    });

    it('renders with custom snapPoints array (pixels)', () => {
      const { BottomSheet } = require('./BottomSheet');
      const customSnapPoints = [200, 400, 600];
      const { getByTestId } = renderWithTheme(
        <BottomSheet snapPoints={customSnapPoints} testID='bottom-sheet'>
          <Text>Content</Text>
        </BottomSheet>,
      );

      const element = getByTestId('bottom-sheet');
      expect(element.props['data-snap-points']).toBe(
        JSON.stringify(customSnapPoints),
      );
    });
  });

  describe('configuration props', () => {
    it('enables dynamic sizing when specified', () => {
      const { BottomSheet } = require('./BottomSheet');
      const { getByTestId } = renderWithTheme(
        <BottomSheet enableDynamicSizing testID='bottom-sheet'>
          <Text>Content</Text>
        </BottomSheet>,
      );

      const element = getByTestId('bottom-sheet');
      expect(element.props['data-enable-dynamic-sizing']).toBe('true');
    });

    it('respects enablePanDownToClose prop (true by default)', () => {
      const { BottomSheet } = require('./BottomSheet');
      const { getByTestId } = renderWithTheme(
        <BottomSheet testID='bottom-sheet'>
          <Text>Content</Text>
        </BottomSheet>,
      );

      const element = getByTestId('bottom-sheet');
      expect(element.props['data-enable-pan-down-to-close']).toBe('true');
    });

    it('respects enablePanDownToClose prop when set to false', () => {
      const { BottomSheet } = require('./BottomSheet');
      const { getByTestId } = renderWithTheme(
        <BottomSheet enablePanDownToClose={false} testID='bottom-sheet'>
          <Text>Content</Text>
        </BottomSheet>,
      );

      const element = getByTestId('bottom-sheet');
      expect(element.props['data-enable-pan-down-to-close']).toBe('false');
    });

    it('respects detached prop', () => {
      const { BottomSheet } = require('./BottomSheet');
      const { getByTestId } = renderWithTheme(
        <BottomSheet detached testID='bottom-sheet'>
          <Text>Content</Text>
        </BottomSheet>,
      );

      const element = getByTestId('bottom-sheet');
      expect(element.props['data-detached']).toBe('true');
    });

    it('uses default background style when no backgroundComponent is provided', () => {
      const { BottomSheet } = require('./BottomSheet');
      const { getByTestId } = renderWithTheme(
        <BottomSheet testID='bottom-sheet'>
          <Text>Content</Text>
        </BottomSheet>,
      );

      const element = getByTestId('bottom-sheet');
      expect(element.props['data-has-background-component']).toBe('false');
      expect(element.props['data-has-background-style']).toBe('true');
    });

    it('renders the default handle when hideHandle is not set', () => {
      const { BottomSheet } = require('./BottomSheet');
      const { getByTestId, queryByTestId } = renderWithTheme(
        <BottomSheet testID='bottom-sheet'>
          <Text>Content</Text>
        </BottomSheet>,
      );

      expect(getByTestId('bottom-sheet-handle')).toBeTruthy();
      expect(queryByTestId('bottom-sheet-handle-hidden')).toBeNull();
    });

    it('renders the hidden handle placeholder when hideHandle is true', () => {
      const { BottomSheet } = require('./BottomSheet');
      const { getByTestId, queryByTestId } = renderWithTheme(
        <BottomSheet hideHandle testID='bottom-sheet'>
          <Text>Content</Text>
        </BottomSheet>,
      );

      expect(getByTestId('bottom-sheet-handle-hidden')).toBeTruthy();
      expect(queryByTestId('bottom-sheet-handle')).toBeNull();
    });

    it('forwards backgroundComponent and skips default background style', () => {
      const { BottomSheet } = require('./BottomSheet');
      const CustomBackground = () => (
        <View testID='custom-bg'>
          <Text>BG</Text>
        </View>
      );
      const { getByTestId } = renderWithTheme(
        <BottomSheet
          backgroundComponent={CustomBackground}
          testID='bottom-sheet'
        >
          <Text>Content</Text>
        </BottomSheet>,
      );

      const element = getByTestId('bottom-sheet');
      expect(element.props['data-has-background-component']).toBe('true');
      expect(element.props['data-has-background-style']).toBe('false');
      expect(getByTestId('custom-bg')).toBeTruthy();
    });

    it('respects enableHandlePanningGesture prop', () => {
      const { BottomSheet } = require('./BottomSheet');
      const { getByTestId } = renderWithTheme(
        <BottomSheet enableHandlePanningGesture={false} testID='bottom-sheet'>
          <Text>Content</Text>
        </BottomSheet>,
      );

      const element = getByTestId('bottom-sheet');
      expect(element.props['data-enable-handle-panning-gesture']).toBe('false');
    });
  });

  describe('context', () => {
    it('provides context with onBack callback', () => {
      const { BottomSheet } = require('./BottomSheet');
      const onBack = jest.fn();
      const { getByText } = renderWithTheme(
        <BottomSheet onBack={onBack} testID='bottom-sheet'>
          <Text>Content</Text>
        </BottomSheet>,
      );

      // If the component renders without errors, context is working
      expect(getByText('Content')).toBeTruthy();
    });
  });

  describe('callbacks', () => {
    it('accepts onOpen callback', () => {
      const { BottomSheet } = require('./BottomSheet');
      const onOpen = jest.fn();
      renderWithTheme(
        <BottomSheet onOpen={onOpen} testID='bottom-sheet'>
          <Text>Content</Text>
        </BottomSheet>,
      );

      // Component should render without errors
      expect(onOpen).not.toHaveBeenCalled();
    });

    it('accepts onClose callback', () => {
      const { BottomSheet } = require('./BottomSheet');
      const onClose = jest.fn();
      renderWithTheme(
        <BottomSheet onClose={onClose} testID='bottom-sheet'>
          <Text>Content</Text>
        </BottomSheet>,
      );

      // Component should render without errors
      expect(onClose).not.toHaveBeenCalled();
    });

    it('accepts onChange callback', () => {
      const { BottomSheet } = require('./BottomSheet');
      const onChange = jest.fn();
      renderWithTheme(
        <BottomSheet onChange={onChange} testID='bottom-sheet'>
          <Text>Content</Text>
        </BottomSheet>,
      );

      // Component should render without errors
      expect(onChange).not.toHaveBeenCalled();
    });

    it('accepts onBackdropPress callback', () => {
      const { BottomSheet } = require('./BottomSheet');
      const onBackdropPress = jest.fn();
      renderWithTheme(
        <BottomSheet onBackdropPress={onBackdropPress} testID='bottom-sheet'>
          <Text>Content</Text>
        </BottomSheet>,
      );

      // Component should render without errors
      expect(onBackdropPress).not.toHaveBeenCalled();
    });

    it('accepts onDismiss callback', () => {
      const { BottomSheet } = require('./BottomSheet');
      const onDismiss = jest.fn();
      const { getByTestId } = renderWithTheme(
        <BottomSheet onDismiss={onDismiss} testID='bottom-sheet'>
          <Text>Content</Text>
        </BottomSheet>,
      );

      // Component should render without errors and forward onDismiss
      const element = getByTestId('bottom-sheet');
      expect(element.props['data-on-dismiss']).toBe('true');
      expect(onDismiss).not.toHaveBeenCalled();
    });

    it('calls onHeaderClosePressed when the header close button is pressed', () => {
      const { BottomSheet } = require('./BottomSheet');
      const onHeaderClosePressed = jest.fn();
      const { getByTestId } = renderWithTheme(
        <BottomSheet
          onHeaderClosePressed={onHeaderClosePressed}
          testID='bottom-sheet'
        >
          <BottomSheetHeader title='Title' />
        </BottomSheet>,
      );

      fireEvent.press(getByTestId('bottom-sheet-header-close-button'));

      expect(onHeaderClosePressed).toHaveBeenCalledTimes(1);
    });

    it('does not require onHeaderClosePressed to close from the header', () => {
      const { BottomSheet } = require('./BottomSheet');
      const { getByTestId } = renderWithTheme(
        <BottomSheet testID='bottom-sheet'>
          <BottomSheetHeader title='Title' />
        </BottomSheet>,
      );

      expect(() =>
        fireEvent.press(getByTestId('bottom-sheet-header-close-button')),
      ).not.toThrow();
    });

    it('accepts multiple callbacks simultaneously', () => {
      const { BottomSheet } = require('./BottomSheet');
      const onOpen = jest.fn();
      const onClose = jest.fn();
      const onChange = jest.fn();
      const onBack = jest.fn();

      renderWithTheme(
        <BottomSheet
          onOpen={onOpen}
          onClose={onClose}
          onChange={onChange}
          onBack={onBack}
          testID='bottom-sheet'
        >
          <Text>Content</Text>
        </BottomSheet>,
      );

      // Component should render without errors
      expect(onOpen).not.toHaveBeenCalled();
      expect(onClose).not.toHaveBeenCalled();
      expect(onChange).not.toHaveBeenCalled();
      expect(onBack).not.toHaveBeenCalled();
    });
  });
});

describe('BottomSheetContent', () => {
  it('renders children', () => {
    const { BottomSheet } = require('./BottomSheet');
    const { getByText } = renderWithTheme(
      <BottomSheet testID='bottom-sheet'>
        <BottomSheetContent>
          <Text>Content child</Text>
        </BottomSheetContent>
      </BottomSheet>,
    );

    expect(getByText('Content child')).toBeTruthy();
  });

  it('renders without BottomSheet context without throwing (contextRequired: false)', () => {
    expect(() =>
      renderWithTheme(
        <BottomSheetContent>
          <Text>Standalone</Text>
        </BottomSheetContent>,
      ),
    ).not.toThrow();
  });

  it('detects scrollable parent context and does not throw', () => {
    const { BottomSheet } = require('./BottomSheet');
    expect(() =>
      renderWithTheme(
        <BottomSheet testID='bottom-sheet'>
          <BottomSheetView>
            <BottomSheetContent>
              <Text>Inside view</Text>
            </BottomSheetContent>
          </BottomSheetView>
        </BottomSheet>,
      ),
    ).not.toThrow();
  });

  it('renders when BottomSheetFooter is present as a sibling inside BottomSheetView', () => {
    const { BottomSheet } = require('./BottomSheet');
    expect(() =>
      renderWithTheme(
        <BottomSheet testID='bottom-sheet'>
          <BottomSheetView>
            <BottomSheetContent>
              <Text>Content</Text>
            </BottomSheetContent>
            <BottomSheetFooter>
              <Text>Footer</Text>
            </BottomSheetFooter>
          </BottomSheetView>
        </BottomSheet>,
      ),
    ).not.toThrow();
  });
});

describe('BottomSheetFooter', () => {
  it('renders children', () => {
    const { BottomSheet } = require('./BottomSheet');
    const { getByText } = renderWithTheme(
      <BottomSheet testID='bottom-sheet'>
        <BottomSheetFooter>
          <Text>Footer content</Text>
        </BottomSheetFooter>
      </BottomSheet>,
    );

    expect(getByText('Footer content')).toBeTruthy();
  });

  it('renders inside BottomSheetView without throwing', () => {
    const { BottomSheet } = require('./BottomSheet');
    expect(() =>
      renderWithTheme(
        <BottomSheet testID='bottom-sheet'>
          <BottomSheetView>
            <BottomSheetFooter>
              <Text>Footer inside view</Text>
            </BottomSheetFooter>
          </BottomSheetView>
        </BottomSheet>,
      ),
    ).not.toThrow();
  });

  it('signals footer presence to context (renders alongside BottomSheetContent without throwing)', () => {
    const { BottomSheet } = require('./BottomSheet');
    expect(() =>
      renderWithTheme(
        <BottomSheet testID='bottom-sheet'>
          <BottomSheetView>
            <BottomSheetContent>
              <Text>Content</Text>
            </BottomSheetContent>
            <BottomSheetFooter>
              <Text>Footer</Text>
            </BottomSheetFooter>
          </BottomSheetView>
        </BottomSheet>,
      ),
    ).not.toThrow();
  });
});

describe('BottomSheetView', () => {
  it('renders children', () => {
    const { BottomSheet } = require('./BottomSheet');
    const { getByText } = renderWithTheme(
      <BottomSheet testID='bottom-sheet'>
        <BottomSheetView>
          <Text>View child</Text>
        </BottomSheetView>
      </BottomSheet>,
    );

    expect(getByText('View child')).toBeTruthy();
  });

  it('renders when BottomSheetFooter is a sibling inside BottomSheetView', () => {
    const { BottomSheet } = require('./BottomSheet');
    expect(() =>
      renderWithTheme(
        <BottomSheet testID='bottom-sheet'>
          <BottomSheetView>
            <Text>Content</Text>
            <BottomSheetFooter>
              <Text>Footer</Text>
            </BottomSheetFooter>
          </BottomSheetView>
        </BottomSheet>,
      ),
    ).not.toThrow();
  });
});

describe('BottomSheetHeader sticky', () => {
  const renderSheet = (
    ui: React.ReactElement,
    props: Record<string, unknown> = {},
  ) => {
    const { BottomSheet } = require('./BottomSheet');
    return renderWithTheme(
      <BottomSheet testID='bottom-sheet' {...props}>
        {ui}
      </BottomSheet>,
    );
  };

  it('should render a sticky header in the handle, out of the content', () => {
    const { getByTestId } = renderSheet(
      <View testID='content'>
        <BottomSheetHeader sticky title='Title' testID='header' />
      </View>,
    );

    expect(getByTestId('header')).toBeTruthy();
    expect(within(getByTestId('content')).queryByTestId('header')).toBeNull();
  });

  it('should render a header without sticky in place', () => {
    const { getByTestId } = renderSheet(
      <View testID='content'>
        <BottomSheetHeader title='Title' testID='header' />
      </View>,
    );

    expect(within(getByTestId('content')).getByTestId('header')).toBeTruthy();
  });

  it('should keep a sticky header when the handle is hidden', () => {
    const { getByTestId } = renderSheet(
      <BottomSheetHeader sticky title='Title' testID='header' />,
      { hideHandle: true },
    );

    expect(getByTestId('bottom-sheet-handle-hidden')).toBeTruthy();
    expect(getByTestId('header')).toBeTruthy();
  });

  it('should add horizontal spacing to a sticky header', () => {
    const { getByTestId } = renderSheet(
      <BottomSheetHeader sticky title='Title' testID='header' />,
    );

    expect(
      StyleSheet.flatten(getByTestId('header').props.style).paddingHorizontal,
    ).toBeGreaterThan(0);
  });

  it('should update a sticky header when its props change', () => {
    const { getByText, rerender } = renderSheet(
      <BottomSheetHeader sticky title='Before' />,
    );
    const { BottomSheet } = require('./BottomSheet');

    rerender(
      <TestWrapper>
        <BottomSheet testID='bottom-sheet'>
          <BottomSheetHeader sticky title='After' />
        </BottomSheet>
      </TestWrapper>,
    );

    expect(getByText('After')).toBeTruthy();
  });

  it('should remove a sticky header when it unmounts', () => {
    const { queryByTestId, rerender } = renderSheet(
      <BottomSheetHeader sticky title='Title' testID='header' />,
    );
    const { BottomSheet } = require('./BottomSheet');

    rerender(
      <TestWrapper>
        <BottomSheet testID='bottom-sheet'>
          <Text>Content</Text>
        </BottomSheet>
      </TestWrapper>,
    );

    expect(queryByTestId('header')).toBeNull();
  });

  it('should move the header back in place when sticky is turned off', () => {
    const { BottomSheet } = require('./BottomSheet');
    const renderWithSticky = (sticky: boolean) => (
      <TestWrapper>
        <BottomSheet testID='bottom-sheet'>
          <View testID='content'>
            <BottomSheetHeader sticky={sticky} title='Title' testID='header' />
          </View>
        </BottomSheet>
      </TestWrapper>
    );
    const { getAllByTestId, getByTestId, rerender } = render(
      renderWithSticky(true),
    );
    expect(within(getByTestId('content')).queryByTestId('header')).toBeNull();

    rerender(renderWithSticky(false));

    expect(getAllByTestId('header')).toHaveLength(1);
    expect(within(getByTestId('content')).getByTestId('header')).toBeTruthy();
  });

  it('should call onHeaderClosePressed from a sticky header', () => {
    const onHeaderClosePressed = jest.fn();
    const { getByTestId } = renderSheet(
      <BottomSheetHeader sticky title='Title' />,
      { onHeaderClosePressed },
    );

    fireEvent.press(getByTestId('bottom-sheet-header-close-button'));

    expect(onHeaderClosePressed).toHaveBeenCalledTimes(1);
  });

  it('should render a sticky header in place when no handle is mounted', () => {
    const { BottomSheetProvider } = require('./BottomSheet');
    const { getByTestId } = renderWithTheme(
      <BottomSheetProvider
        value={{
          hideCloseButton: false,
          hasFooter: false,
          setHasFooter: jest.fn(),
          headerSlot: createHeaderSlot(),
        }}
      >
        <BottomSheetHeader sticky title='Title' testID='header' />
      </BottomSheetProvider>,
    );

    expect(getByTestId('header')).toBeTruthy();
  });
});

describe('createHeaderSlot', () => {
  it('should keep the header of a newer owner when an older one clears', () => {
    const slot = createHeaderSlot();
    const first = {};
    const second = {};

    slot.setHeader(first, 'first');
    slot.setHeader(second, 'second');
    slot.clearHeader(first);
    expect(slot.getHeader()).toBe('second');

    slot.clearHeader(second);
    expect(slot.getHeader()).toBeNull();
  });

  it('should report a host while one is registered', () => {
    const slot = createHeaderSlot();
    const listener = jest.fn();
    slot.subscribe(listener);

    const removeHost = slot.addHost();
    expect(slot.hasHost()).toBe(true);

    removeHost();
    expect(slot.hasHost()).toBe(false);
    expect(listener).toHaveBeenCalledTimes(2);
  });
});

describe('BottomSheet prop forwarding', () => {
  it('forwards ref, lx and element props to BottomSheetFooter', () => {
    const { BottomSheet } = require('./BottomSheet');
    const ref = createRef<View>();
    const { getByTestId } = renderWithTheme(
      <BottomSheet testID='bottom-sheet'>
        <BottomSheetFooter ref={ref} testID='footer' lx={{ marginTop: 's8' }}>
          <Text>Footer content</Text>
        </BottomSheetFooter>
      </BottomSheet>,
    );

    const footer = getByTestId('footer');
    expect(ref.current).not.toBeNull();
    expect(StyleSheet.flatten(footer.props.style).marginTop).toBe(8);
  });

  it('applies lx on BottomSheetView over its default padding', () => {
    const { BottomSheet } = require('./BottomSheet');
    const { getByTestId } = renderWithTheme(
      <BottomSheet testID='bottom-sheet'>
        <BottomSheetView testID='view' lx={{ paddingHorizontal: 's8' }}>
          <Text>Content</Text>
        </BottomSheetView>
      </BottomSheet>,
    );

    const view = getByTestId('view');
    expect(StyleSheet.flatten(view.props.style).paddingHorizontal).toBe(8);
  });
});
