import { afterEach, describe, expect, it, jest } from '@jest/globals';
import { ledgerLiveThemes } from '@ledgerhq/lumen-design-core';
import { render, renderHook, screen } from '@testing-library/react-native';
import type { ReactNode } from 'react';
import { I18nManager } from 'react-native';
import { useTheme } from '../../../../styles';
import { Box, Text } from '../../primitives';
import { ChevronBigLeft, Wallet } from '../../symbols';
import { Button } from '../Button';
import { Spinner } from '../Spinner';
import { Spot } from '../Spot';
import { Tile } from '../Tile/Tile';
import { ThemeProvider } from './ThemeProvider';

describe('ThemeProvider', () => {
  it('renders children correctly', () => {
    render(
      <ThemeProvider themes={ledgerLiveThemes}>
        <Button testID='child'>Hello World</Button>
        <Tile>Tile</Tile>
        <Spot icon={Wallet} />
        <Box>
          <Text>Text</Text>
        </Box>
        <ChevronBigLeft />
      </ThemeProvider>,
    );

    expect(screen.getByTestId('child')).toBeTruthy();
    expect(screen.getByText('Hello World')).toBeTruthy();
  });

  it('translates Lumen components in the given locale', () => {
    render(
      <ThemeProvider themes={ledgerLiveThemes} locale='fr'>
        <Spinner />
      </ThemeProvider>,
    );

    expect(screen.getByLabelText('Chargement')).toBeTruthy();
  });
});

describe('useTheme direction', () => {
  const renderDirection = (direction?: 'ltr' | 'rtl') =>
    renderHook(() => useTheme().direction, {
      wrapper: ({ children }: { children: ReactNode }) => (
        <ThemeProvider themes={ledgerLiveThemes} direction={direction}>
          {children}
        </ThemeProvider>
      ),
    });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('follows I18nManager when no direction is given', () => {
    jest.replaceProperty(I18nManager, 'isRTL', true);

    expect(renderDirection().result.current).toEqual({
      value: 'rtl',
      isRTL: true,
    });
  });

  it('defaults to ltr', () => {
    jest.replaceProperty(I18nManager, 'isRTL', false);

    expect(renderDirection().result.current).toEqual({
      value: 'ltr',
      isRTL: false,
    });
  });

  it('returns the given direction over I18nManager', () => {
    jest.replaceProperty(I18nManager, 'isRTL', false);

    expect(renderDirection('rtl').result.current.isRTL).toBe(true);
  });
});
