import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import '@testing-library/jest-dom';
import { TranslationsProvider } from '../../../../translations';
import { Kbd } from './Kbd';

describe('Kbd', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('should render a single key in a kbd element', () => {
    render(<Kbd keys='escape' />);
    expect(screen.getByText('Esc').closest('kbd')).toBeInTheDocument();
  });

  it('should separate keys with a space on Mac', () => {
    render(<Kbd keys={['mod', 'k']} platform='mac' />);
    expect(screen.getByText('⌘ K')).toBeInTheDocument();
  });

  it('should join keys with a plus on other platforms', () => {
    render(<Kbd keys={['mod', 'k']} platform='other' />);
    expect(screen.getByText('Ctrl+K')).toBeInTheDocument();
  });

  it('should follow the detected platform by default', () => {
    vi.stubGlobal('navigator', { platform: 'MacIntel' });
    render(<Kbd keys={['mod', 'k']} />);
    expect(screen.getByText('⌘ K')).toBeInTheDocument();
  });

  it('should show the keys of the platform when they differ', () => {
    const redo = { mac: ['shift', 'mod', 'z'], other: ['mod', 'y'] } as const;
    const { rerender } = render(<Kbd keys={redo} platform='mac' />);
    expect(screen.getByText('⇧ ⌘ Z')).toBeInTheDocument();
    rerender(<Kbd keys={redo} platform='other' />);
    expect(screen.getByText('Ctrl+Y')).toBeInTheDocument();
  });

  it.each([
    ['en', 'Search Command K'],
    ['fr', 'Search Commande K'],
  ] as const)(
    'should expose the key names in %s instead of the glyphs',
    (locale, name) => {
      render(
        <TranslationsProvider locale={locale}>
          <button>
            Search <Kbd keys={['mod', 'k']} platform='mac' />
          </button>
        </TranslationsProvider>,
      );
      expect(screen.getByRole('button', { name })).toBeInTheDocument();
    },
  );

  it.each([
    ['md', 'body-3'],
    ['sm', 'body-4'],
  ] as const)('should apply the %s size', (size, expected) => {
    render(<Kbd keys='tab' size={size} data-testid='kbd' />);
    expect(screen.getByTestId('kbd')).toHaveClass(expected);
  });

  it('should forward the ref, className and native props', () => {
    const ref = createRef<HTMLElement>();
    render(<Kbd keys='tab' ref={ref} className='ms-8' id='hint' />);
    expect(ref.current?.tagName).toBe('KBD');
    expect(ref.current).toHaveClass('ms-8');
    expect(ref.current).toHaveAttribute('id', 'hint');
  });
});
