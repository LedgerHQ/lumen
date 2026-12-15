import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import '@testing-library/jest-dom';

import { ScopedColorScheme } from './ScopedColorScheme';
import { ThemeProvider, useTheme } from './ThemeProvider';

const root = document.documentElement;

const ReportScheme = () => {
  const { colorScheme } = useTheme();
  return <span data-testid='scheme'>{colorScheme}</span>;
};

afterEach(() => {
  root.className = '';
});

describe('ScopedColorScheme', () => {
  it('scopes the class and useTheme to its subtree, leaving the page alone', () => {
    render(
      <ThemeProvider colorScheme='dark'>
        <ScopedColorScheme colorScheme='light' data-testid='scope'>
          <ReportScheme />
        </ScopedColorScheme>
      </ThemeProvider>,
    );

    expect(screen.getByTestId('scope')).toHaveClass('light');
    expect(screen.getByTestId('scheme')).toHaveTextContent('light');
    expect(root).toHaveClass('dark');
    expect(root).not.toHaveClass('light');
  });

  it('lets the nearest scope win when nested', () => {
    render(
      <ThemeProvider colorScheme='dark'>
        <ScopedColorScheme colorScheme='light'>
          <ScopedColorScheme colorScheme='dark'>
            <ReportScheme />
          </ScopedColorScheme>
        </ScopedColorScheme>
      </ThemeProvider>,
    );

    expect(screen.getByTestId('scheme')).toHaveTextContent('dark');
  });

  it('puts the class on its child with asChild, merging className', () => {
    const { container } = render(
      <ScopedColorScheme colorScheme='dark' asChild className='p-16'>
        <section data-testid='section' className='rounded-md' />
      </ScopedColorScheme>,
    );

    const section = screen.getByTestId('section');
    expect(section).toHaveClass('dark', 'p-16', 'rounded-md');
    expect(container.firstChild).toBe(section);
  });
});
