import { useDirection } from '@base-ui/react/direction-provider';
import { act, render, renderHook, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import '@testing-library/jest-dom';

import { Spinner } from '../Spinner';
import { ThemeProvider, useTheme } from './ThemeProvider';

const root = document.documentElement;

const setupMatchMedia = (prefersDark: boolean) => {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: prefersDark,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
};

beforeEach(() => {
  root.className = '';
  root.removeAttribute('dir');
});

afterEach(() => {
  root.className = '';
  root.removeAttribute('dir');
});

describe('ThemeProvider', () => {
  it('applies light class when theme is light', () => {
    render(
      <ThemeProvider colorScheme='light'>
        <div data-testid='child' />
      </ThemeProvider>,
    );

    expect(root).toHaveClass('light');
    expect(root).not.toHaveClass('dark');
  });

  it('applies dark class when theme is dark', () => {
    render(
      <ThemeProvider colorScheme='dark'>
        <div data-testid='child' />
      </ThemeProvider>,
    );

    expect(root).toHaveClass('dark');
    expect(root).not.toHaveClass('light');
  });

  it('uses system preference when theme is system and prefers dark', () => {
    setupMatchMedia(true);

    render(
      <ThemeProvider colorScheme='system'>
        <div data-testid='child' />
      </ThemeProvider>,
    );

    expect(root).toHaveClass('dark');
    expect(root).not.toHaveClass('light');
  });

  it('uses system preference when theme is system and prefers light', () => {
    setupMatchMedia(false);

    render(
      <ThemeProvider colorScheme='system'>
        <div data-testid='child' />
      </ThemeProvider>,
    );

    expect(root).toHaveClass('light');
    expect(root).not.toHaveClass('dark');
  });
});

describe('useTheme', () => {
  const createWrapper =
    (colorScheme: 'light' | 'dark') =>
    ({ children }: { children: ReactNode }) => (
      <ThemeProvider colorScheme={colorScheme}>{children}</ThemeProvider>
    );

  it('returns the light theme when colorScheme is light', () => {
    const { result } = renderHook(() => useTheme(), {
      wrapper: createWrapper('light'),
    });

    expect(result.current.colorScheme).toBe('light');
  });

  it('returns the dark theme when colorScheme is dark', () => {
    const { result } = renderHook(() => useTheme(), {
      wrapper: createWrapper('dark'),
    });

    expect(result.current.colorScheme).toBe('dark');
  });

  it('throws when used outside ThemeProvider', () => {
    expect(() => renderHook(() => useTheme())).toThrow(
      'useTheme must be used within ThemeProvider',
    );
  });

  describe('locale', () => {
    it('translates Lumen components in the given locale on the first render', () => {
      render(
        <ThemeProvider locale='fr'>
          <Spinner />
        </ThemeProvider>,
      );

      expect(screen.getByLabelText('Chargement')).toBeInTheDocument();
    });

    it('falls back to English without a locale', () => {
      render(
        <ThemeProvider>
          <Spinner />
        </ThemeProvider>,
      );

      expect(screen.getByLabelText('Loading')).toBeInTheDocument();
    });
  });

  describe('direction', () => {
    const wrapper = ({ children }: { children: ReactNode }) => (
      <ThemeProvider direction='rtl'>{children}</ThemeProvider>
    );

    it('returns the given direction and writes it to the root element', () => {
      const { result } = renderHook(() => useTheme(), { wrapper });

      expect(result.current.direction).toEqual({ value: 'rtl', isRTL: true });
      expect(root).toHaveAttribute('dir', 'rtl');
    });

    it('passes the direction to Base UI components', () => {
      const { result } = renderHook(() => useDirection(), { wrapper });

      expect(result.current).toBe('rtl');
    });

    it('defaults to ltr when the root element has no dir', () => {
      const { result } = renderHook(() => useTheme(), {
        wrapper: ({ children }) => <ThemeProvider>{children}</ThemeProvider>,
      });

      expect(result.current.direction).toEqual({ value: 'ltr', isRTL: false });
      expect(root).not.toHaveAttribute('dir');
    });

    it('follows the root element dir when no direction is given', async () => {
      root.dir = 'rtl';
      const { result } = renderHook(() => useTheme(), {
        wrapper: ({ children }) => <ThemeProvider>{children}</ThemeProvider>,
      });

      expect(result.current.direction.value).toBe('rtl');

      await act(async () => {
        root.dir = 'ltr';
      });

      expect(result.current.direction.value).toBe('ltr');
    });
  });
});
