import { describe, expect, it } from '@jest/globals';
import { ledgerLiveThemes } from '@ledgerhq/lumen-design-core';
import { act, render, screen } from '@testing-library/react-native';
import { Text } from 'react-native';
import { useTheme } from '../../../../styles';
import {
  useLumenStyleSheetContext,
  type LumenStyleSheetInternalContextValue,
} from '../../../../styles/provider';
import { ScopedColorScheme } from '../ThemeProvider/ScopedColorScheme';
import { ThemeProvider } from '../ThemeProvider/ThemeProvider';
import {
  createStyleSheetBridge,
  withStyleSheetBridge,
} from './StyleSheetBridge';

const ReportScheme = () => {
  const { colorScheme } = useTheme();
  return <Text testID='scheme'>{colorScheme}</Text>;
};

let captured: LumenStyleSheetInternalContextValue | undefined;
const Capture = () => {
  captured = useLumenStyleSheetContext({
    consumerName: 'Capture',
    contextRequired: true,
  });
  return null;
};

const captureContext = (colorScheme: 'light' | 'dark') => {
  render(
    <ThemeProvider themes={ledgerLiveThemes} colorScheme='dark'>
      <ScopedColorScheme colorScheme={colorScheme}>
        <Capture />
      </ScopedColorScheme>
    </ThemeProvider>,
  );
  return captured as LumenStyleSheetInternalContextValue;
};

describe('withStyleSheetBridge', () => {
  // Rendered outside any provider, as gorhom's portal host would be.
  it('provides the bridged theme where the context is missing', () => {
    const bridge = createStyleSheetBridge(captureContext('light'));
    const Bridged = withStyleSheetBridge(bridge, ReportScheme);

    render(<Bridged />);

    expect(screen.getByTestId('scheme')).toHaveTextContent('light');
  });

  it('follows the bridge when the theme changes', () => {
    const light = captureContext('light');
    const dark = captureContext('dark');
    const bridge = createStyleSheetBridge(light);
    const Bridged = withStyleSheetBridge(bridge, ReportScheme);

    render(<Bridged />);
    act(() => bridge.set(dark));

    expect(screen.getByTestId('scheme')).toHaveTextContent('dark');
  });
});
