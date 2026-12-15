import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import '@testing-library/jest-dom';

import { Popover, PopoverContent, PopoverTrigger } from '../Popover';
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

  it('puts the scope on the render element, merging className', () => {
    const { container } = render(
      <ScopedColorScheme
        colorScheme='dark'
        className='p-16'
        render={<section data-testid='section' className='rounded-md' />}
      >
        <ReportScheme />
      </ScopedColorScheme>,
    );

    const section = screen.getByTestId('section');
    expect(container.firstChild).toBe(section);
    expect(section).toHaveClass('dark', 'p-16', 'rounded-md');
    expect(section).toContainElement(screen.getByTestId('scheme'));
  });

  it('carries the scope to overlays portaled out of it', () => {
    render(
      <ThemeProvider colorScheme='dark'>
        <ScopedColorScheme colorScheme='light'>
          <Popover open>
            <PopoverTrigger render={<button type='button'>Open</button>} />
            <PopoverContent>Inside</PopoverContent>
          </Popover>
        </ScopedColorScheme>
      </ThemeProvider>,
    );

    const content = screen
      .getByText('Inside')
      .closest('[data-slot="popover-content"]');
    expect(content).toHaveClass('light');
  });

  it('leaves overlays alone outside a scope', () => {
    render(
      <ThemeProvider colorScheme='dark'>
        <Popover open>
          <PopoverTrigger render={<button type='button'>Open</button>} />
          <PopoverContent>Page</PopoverContent>
        </Popover>
      </ThemeProvider>,
    );

    const content = screen
      .getByText('Page')
      .closest('[data-slot="popover-content"]');
    expect(content).not.toHaveClass('light');
    expect(content).not.toHaveClass('dark');
  });
});
