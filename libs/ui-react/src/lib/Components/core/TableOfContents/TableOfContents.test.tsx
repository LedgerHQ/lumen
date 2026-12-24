import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import '@testing-library/jest-dom';
import {
  TableOfContents,
  TableOfContentsItem,
  TableOfContentsList,
  TableOfContentsTitle,
} from './TableOfContents';
import type { TableOfContentsProps } from './types';

const Example = (props: Partial<TableOfContentsProps>) => (
  <>
    <TableOfContents {...props}>
      <TableOfContentsTitle>On this page</TableOfContentsTitle>
      <TableOfContentsList>
        <TableOfContentsItem value='intro'>Intro</TableOfContentsItem>
        <TableOfContentsItem value='setup'>Setup</TableOfContentsItem>
        <TableOfContentsItem value='setup-device' level={2}>
          Device
        </TableOfContentsItem>
        <TableOfContentsItem value='setup-device-pin' level={3}>
          PIN
        </TableOfContentsItem>
      </TableOfContentsList>
    </TableOfContents>
    <h2 id='intro'>Intro</h2>
    <h2 id='setup'>Setup</h2>
    <h3 id='setup-device'>Device</h3>
    <h4 id='setup-device-pin'>PIN</h4>
  </>
);

/**
 * Fake layout for jsdom, scrolled to the top.
 */
const sectionTops: Record<string, number> = {
  intro: 0,
  setup: 400,
  'setup-device': 800,
  'setup-device-pin': 1200,
};

describe('TableOfContents', () => {
  beforeEach(() => {
    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(
      function (this: Element) {
        return { top: sectionTops[this.id] ?? 0 } as DOMRect;
      },
    );
    Object.defineProperty(document.documentElement, 'scrollHeight', {
      configurable: true,
      value: 2000,
    });
    Element.prototype.scrollBy = vi.fn();
    window.scrollBy = vi.fn();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    window.history.replaceState(null, '', '/');
  });

  describe('Rendering', () => {
    it('should label the navigation with the title', () => {
      render(<Example />);

      expect(
        screen.getByRole('navigation', { name: 'On this page' }),
      ).toBeInTheDocument();
    });

    it('should prefer an aria-label over the title', () => {
      render(<Example aria-label='Contents' />);

      expect(
        screen.getByRole('navigation', { name: 'Contents' }),
      ).toBeInTheDocument();
    });

    it('should link each item to its section', () => {
      render(<Example />);

      expect(screen.getByRole('link', { name: 'Setup' })).toHaveAttribute(
        'href',
        '#setup',
      );
      expect(screen.getByRole('link', { name: 'Device' })).toHaveAttribute(
        'href',
        '#setup-device',
      );
      expect(screen.getByRole('link', { name: 'PIN' })).toHaveAttribute(
        'href',
        '#setup-device-pin',
      );
    });

    it('should mark the first section active by default', () => {
      render(<Example />);

      expect(screen.getByRole('link', { name: 'Intro' })).toHaveAttribute(
        'aria-current',
        'location',
      );
    });

    it('should leave the nav unlabeled when there is no title', () => {
      render(
        <TableOfContents>
          <TableOfContentsList>
            <TableOfContentsItem value='intro'>Intro</TableOfContentsItem>
          </TableOfContentsList>
        </TableOfContents>,
      );

      expect(screen.getByRole('navigation')).not.toHaveAttribute(
        'aria-labelledby',
      );
    });

    it('should render every level as an item of one flat list', () => {
      render(<Example />);

      expect(screen.getAllByRole('list')).toHaveLength(1);
      expect(screen.getAllByRole('listitem')).toHaveLength(4);
    });

    it('should throw when an item is rendered outside TableOfContents', () => {
      vi.spyOn(console, 'error').mockImplementation(() => undefined);

      expect(() =>
        render(<TableOfContentsItem value='intro'>Intro</TableOfContentsItem>),
      ).toThrow('TableOfContentsItem must be used within TableOfContents');
    });
  });

  describe('Interactions', () => {
    it('should scroll to the section and mark it active on click', () => {
      const onValueChange = vi.fn();
      render(<Example onValueChange={onValueChange} />);

      fireEvent.click(screen.getByRole('link', { name: 'Device' }));

      expect(window.scrollBy).toHaveBeenCalledTimes(1);
      expect(onValueChange).toHaveBeenCalledWith('setup-device');
      expect(screen.getByRole('link', { name: 'Device' })).toHaveAttribute(
        'aria-current',
        'location',
      );
    });

    it('should move focus to the clicked section', () => {
      render(<Example />);

      fireEvent.click(screen.getByRole('link', { name: 'Setup' }));

      expect(screen.getByRole('heading', { name: 'Setup' })).toHaveFocus();
    });

    it('should add the section hash to the history on click', () => {
      const pushState = vi.spyOn(window.history, 'pushState');
      render(<Example />);

      fireEvent.click(screen.getByRole('link', { name: 'Setup' }));

      expect(pushState).toHaveBeenCalledTimes(1);
      expect(window.location.hash).toBe('#setup');
    });

    it('should replace the history entry with replaceHash', () => {
      const pushState = vi.spyOn(window.history, 'pushState');
      render(<Example replaceHash />);

      fireEvent.click(screen.getByRole('link', { name: 'Setup' }));

      expect(pushState).not.toHaveBeenCalled();
      expect(window.location.hash).toBe('#setup');
    });

    it('should not stack history when the section is clicked twice', () => {
      const pushState = vi.spyOn(window.history, 'pushState');
      render(<Example />);

      fireEvent.click(screen.getByRole('link', { name: 'Setup' }));
      fireEvent.click(screen.getByRole('link', { name: 'Setup' }));

      expect(pushState).toHaveBeenCalledTimes(1);
    });

    it('should leave links with another target to the browser', () => {
      const onValueChange = vi.fn();
      render(
        <TableOfContents onValueChange={onValueChange}>
          <TableOfContentsList>
            <TableOfContentsItem value='setup' target='_blank'>
              Setup
            </TableOfContentsItem>
          </TableOfContentsList>
        </TableOfContents>,
      );

      fireEvent.click(screen.getByRole('link', { name: 'Setup' }));

      expect(window.scrollBy).not.toHaveBeenCalled();
      expect(onValueChange).not.toHaveBeenCalled();
    });

    it('should encode the section id in the link', () => {
      render(
        <TableOfContents>
          <TableOfContentsList>
            <TableOfContentsItem value='résumé'>Résumé</TableOfContentsItem>
          </TableOfContentsList>
        </TableOfContents>,
      );

      expect(screen.getByRole('link', { name: 'Résumé' })).toHaveAttribute(
        'href',
        '#r%C3%A9sum%C3%A9',
      );
    });

    it('should leave modified clicks to the browser', () => {
      const onValueChange = vi.fn();
      render(<Example onValueChange={onValueChange} />);

      fireEvent.click(screen.getByRole('link', { name: 'Setup' }), {
        metaKey: true,
      });

      expect(onValueChange).not.toHaveBeenCalled();
    });

    it('should call a consumer onClick', () => {
      const onClick = vi.fn();
      render(
        <TableOfContents>
          <TableOfContentsList>
            <TableOfContentsItem value='intro' onClick={onClick}>
              Intro
            </TableOfContentsItem>
          </TableOfContentsList>
        </TableOfContents>,
      );

      fireEvent.click(screen.getByRole('link', { name: 'Intro' }));

      expect(onClick).toHaveBeenCalledTimes(1);
    });
  });

  describe('States', () => {
    it('should follow the controlled value', () => {
      const { rerender } = render(<Example value='setup' />);

      expect(screen.getByRole('link', { name: 'Setup' })).toHaveAttribute(
        'aria-current',
        'location',
      );

      rerender(<Example value='setup-device' />);

      expect(screen.getByRole('link', { name: 'Device' })).toHaveAttribute(
        'aria-current',
        'location',
      );
    });

    it('should scroll to a new controlled value without moving focus or the hash', () => {
      const { rerender } = render(<Example value='intro' />);
      const next = screen.getByRole('link', { name: 'Intro' });
      next.focus();

      rerender(<Example value='setup-device' />);

      expect(window.scrollBy).toHaveBeenCalledWith({
        top: 800,
        behavior: 'smooth',
      });
      expect(document.activeElement).toBe(next);
      expect(window.location.hash).toBe('');
    });

    it('should report a click on the section the spy already tracks', () => {
      const onValueChange = vi.fn();
      render(<Example value='setup' onValueChange={onValueChange} />);
      expect(onValueChange).toHaveBeenCalledExactlyOnceWith('intro');
      onValueChange.mockClear();

      fireEvent.click(screen.getByRole('link', { name: 'Intro' }));

      expect(onValueChange).toHaveBeenCalledExactlyOnceWith('intro');
    });

    it('should keep the controlled value on click and report the change', () => {
      const onValueChange = vi.fn();
      render(<Example value='intro' onValueChange={onValueChange} />);

      fireEvent.click(screen.getByRole('link', { name: 'Setup' }));

      expect(onValueChange).toHaveBeenCalledWith('setup');
      expect(screen.getByRole('link', { name: 'Intro' })).toHaveAttribute(
        'aria-current',
        'location',
      );
    });
  });
});
