import { describe, expect, it } from '@jest/globals';
import { ledgerLiveThemes } from '@ledgerhq/lumen-design-core';
import { render, screen } from '@testing-library/react-native';
import { Text } from 'react-native';
import { useTheme } from '../../../../styles';
import { ScopedColorScheme } from './ScopedColorScheme';
import { ThemeProvider } from './ThemeProvider';

const ReportScheme = ({ testID }: { testID: string }) => {
  const { colorScheme, theme } = useTheme();
  return (
    <Text testID={testID}>
      {colorScheme} {theme.colors.bg.canvas}
    </Text>
  );
};

describe('ScopedColorScheme', () => {
  it('forces its scheme inside, leaving the app scheme outside', () => {
    render(
      <ThemeProvider themes={ledgerLiveThemes} colorScheme='dark'>
        <ReportScheme testID='page' />
        <ScopedColorScheme colorScheme='light'>
          <ReportScheme testID='scope' />
        </ScopedColorScheme>
      </ThemeProvider>,
    );

    expect(screen.getByTestId('page')).toHaveTextContent(
      `dark ${ledgerLiveThemes.dark.colors.bg.canvas}`,
    );
    expect(screen.getByTestId('scope')).toHaveTextContent(
      `light ${ledgerLiveThemes.light.colors.bg.canvas}`,
    );
  });

  it('lets the nearest scope win when nested', () => {
    render(
      <ThemeProvider themes={ledgerLiveThemes} colorScheme='dark'>
        <ScopedColorScheme colorScheme='light'>
          <ScopedColorScheme colorScheme='dark'>
            <ReportScheme testID='inner' />
          </ScopedColorScheme>
        </ScopedColorScheme>
      </ThemeProvider>,
    );

    expect(screen.getByTestId('inner')).toHaveTextContent(/^dark /);
  });

  it('shares one resolved theme between scopes of the same scheme', () => {
    const themes: unknown[] = [];
    const Capture = () => {
      themes.push(useTheme().theme);
      return null;
    };

    render(
      <ThemeProvider themes={ledgerLiveThemes} colorScheme='light'>
        <Capture />
        <ScopedColorScheme colorScheme='light'>
          <Capture />
        </ScopedColorScheme>
        <ScopedColorScheme colorScheme='light'>
          <Capture />
        </ScopedColorScheme>
      </ThemeProvider>,
    );

    expect(themes.length).toBeGreaterThanOrEqual(3);
    expect(new Set(themes).size).toBe(1);
  });

  it('throws outside a ThemeProvider', () => {
    expect(() =>
      render(
        <ScopedColorScheme colorScheme='light'>
          <ReportScheme testID='orphan' />
        </ScopedColorScheme>,
      ),
    ).toThrow('ScopedColorScheme must be used within');
  });
});
