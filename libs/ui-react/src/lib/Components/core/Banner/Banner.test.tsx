import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import '@testing-library/jest-dom';

import { Button } from '../Button';
import {
  Banner,
  BannerActions,
  BannerContent,
  BannerDescription,
  BannerTitle,
  BannerTrailing,
} from './Banner';
import type { BannerAppearance } from './types';

function TestIcon({ className }: { className?: string }) {
  return <svg data-testid='custom-icon' className={className} />;
}

describe('Banner', () => {
  describe('Rendering', () => {
    it('should render every part', () => {
      render(
        <Banner>
          <BannerContent>
            <BannerTitle>Network congestion</BannerTitle>
            <BannerDescription>Transactions may take longer.</BannerDescription>
            <BannerActions>
              <Button size='sm'>Learn more</Button>
            </BannerActions>
          </BannerContent>
          <BannerTrailing>
            <span>1/3</span>
          </BannerTrailing>
        </Banner>,
      );

      expect(screen.getByText('Network congestion')).toBeInTheDocument();
      expect(
        screen.getByText('Transactions may take longer.'),
      ).toBeInTheDocument();
      expect(
        screen.getByRole('button', { name: 'Learn more' }),
      ).toBeInTheDocument();
      expect(screen.getByText('1/3')).toBeInTheDocument();
    });

    it('should render the parts through a Fragment', () => {
      render(
        <Banner>
          <>
            <BannerContent>
              <BannerDescription>Message</BannerDescription>
            </BannerContent>
            <BannerTrailing>
              <span>Trailing</span>
            </BannerTrailing>
          </>
        </Banner>,
      );

      expect(screen.getByText('Message')).toBeInTheDocument();
      expect(screen.getByText('Trailing')).toBeInTheDocument();
    });

    it('should render the inline banner as a div that forwards ref and className', () => {
      const ref = { current: null };
      const { container } = render(
        <Banner ref={ref} className='mb-16'>
          <BannerContent>
            <BannerDescription>Message</BannerDescription>
          </BannerContent>
        </Banner>,
      );

      expect(container.firstChild?.nodeName).toBe('DIV');
      expect(container.firstChild).toHaveClass('mb-16');
      expect(ref.current).toBe(container.firstChild);
    });

    it('should render the global banner as a section', () => {
      const { container } = render(
        <Banner layout='global' aria-label='Announcement'>
          <BannerContent>
            <BannerDescription>Message</BannerDescription>
          </BannerContent>
        </Banner>,
      );

      expect(container.firstChild?.nodeName).toBe('SECTION');
    });

    it('should throw when a part is rendered outside Banner', () => {
      const error = vi
        .spyOn(console, 'error')
        .mockImplementation(() => undefined);

      expect(() =>
        render(
          <BannerContent>
            <span>Content</span>
          </BannerContent>,
        ),
      ).toThrow('BannerContent must be used within Banner');
      expect(() => render(<BannerTrailing>Trailing</BannerTrailing>)).toThrow(
        'BannerTrailing must be used within Banner',
      );
      expect(() => render(<BannerTitle>Title</BannerTitle>)).toThrow(
        'BannerTitle must be used within Banner',
      );
      expect(() =>
        render(<BannerDescription>Message</BannerDescription>),
      ).toThrow('BannerDescription must be used within Banner');
      expect(() => render(<BannerActions>Actions</BannerActions>)).toThrow(
        'BannerActions must be used within Banner',
      );
      error.mockRestore();
    });
  });

  describe('Appearances', () => {
    it('should default to the gray appearance', () => {
      const { container } = render(
        <Banner>
          <BannerContent>
            <BannerDescription>Message</BannerDescription>
          </BannerContent>
        </Banner>,
      );

      expect(container.firstChild).toHaveClass('bg-surface');
    });

    it.each<[BannerAppearance, string]>([
      ['gray', 'bg-surface'],
      ['accent', 'bg-active-subtle'],
      ['red', 'bg-error-transparent'],
      ['green', 'bg-success-transparent'],
      ['yellow', 'bg-warning-transparent'],
    ])('should apply the %s inline fill', (appearance, className) => {
      const { container } = render(
        <Banner appearance={appearance}>
          <BannerContent>
            <BannerDescription>Message</BannerDescription>
          </BannerContent>
        </Banner>,
      );

      expect(container.firstChild).toHaveClass(className);
    });

    it.each<[BannerAppearance, string]>([
      ['gray', 'bg-surface'],
      ['accent', 'bg-active-subtle'],
      ['red', 'bg-error-transparent'],
      ['green', 'bg-success-transparent'],
      ['yellow', 'bg-warning-transparent'],
    ])('should apply the %s global fill', (appearance, className) => {
      const { container } = render(
        <Banner
          layout='global'
          appearance={appearance}
          aria-label='Announcement'
        >
          <BannerContent>
            <BannerDescription>Message</BannerDescription>
          </BannerContent>
        </Banner>,
      );

      expect(container.firstChild).toHaveClass(className);
    });
  });

  describe('Icon', () => {
    it.each(['inline', 'global'] as const)(
      'should show no icon on the %s by default',
      (layout) => {
        const { container } = render(
          <Banner layout={layout} aria-label='Announcement'>
            <BannerContent>
              <BannerDescription>Message</BannerDescription>
            </BannerContent>
          </Banner>,
        );

        expect(container.querySelector('svg')).not.toBeInTheDocument();
      },
    );

    it.each(['inline', 'global'] as const)(
      'should show the icon inside BannerContent on the %s',
      (layout) => {
        render(
          <Banner layout={layout} aria-label='Announcement' icon={TestIcon}>
            <BannerContent data-testid='content'>
              <BannerDescription>Message</BannerDescription>
            </BannerContent>
          </Banner>,
        );

        expect(screen.getByTestId('content')).toContainElement(
          screen.getByTestId('custom-icon'),
        );
      },
    );

    it.each<[BannerAppearance, string]>([
      ['gray', 'text-base'],
      ['accent', 'text-base'],
      ['red', 'text-error'],
      ['green', 'text-success'],
      ['yellow', 'text-warning'],
    ])('should color the icon for the %s appearance', (appearance, color) => {
      render(
        <Banner appearance={appearance} icon={TestIcon}>
          <BannerContent>
            <BannerDescription>Message</BannerDescription>
          </BannerContent>
        </Banner>,
      );

      expect(screen.getByTestId('custom-icon')).toHaveClass(color);
    });
  });

  describe('Close button', () => {
    it('should not render a close button without onClose', () => {
      render(
        <Banner>
          <BannerContent>
            <BannerDescription>Message</BannerDescription>
          </BannerContent>
        </Banner>,
      );

      expect(screen.queryByRole('button')).not.toBeInTheDocument();
    });

    it('should call onClose on click', () => {
      const handleClose = vi.fn();
      render(
        <Banner onClose={handleClose}>
          <BannerContent>
            <BannerDescription>Message</BannerDescription>
          </BannerContent>
        </Banner>,
      );

      fireEvent.click(screen.getByRole('button'));
      expect(handleClose).toHaveBeenCalledTimes(1);
    });

    it('should use the default close label', () => {
      render(
        <Banner onClose={() => undefined}>
          <BannerContent>
            <BannerDescription>Message</BannerDescription>
          </BannerContent>
        </Banner>,
      );

      expect(screen.getByRole('button')).toHaveAttribute(
        'aria-label',
        'components.banner.closeAriaLabel',
      );
    });

    it('should use closeAriaLabel when provided', () => {
      render(
        <Banner onClose={() => undefined} closeAriaLabel='Dismiss update'>
          <BannerContent>
            <BannerDescription>Message</BannerDescription>
          </BannerContent>
        </Banner>,
      );

      expect(
        screen.getByRole('button', { name: 'Dismiss update' }),
      ).toBeInTheDocument();
    });

    it.each(['inline', 'global'] as const)(
      'should render BannerTrailing before the close button on the %s',
      (layout) => {
        render(
          <Banner
            layout={layout}
            aria-label='Announcement'
            onClose={() => undefined}
            closeAriaLabel='Close'
          >
            <BannerContent>
              <BannerDescription>Message</BannerDescription>
            </BannerContent>
            <BannerTrailing>
              <a href='/news'>Read more</a>
            </BannerTrailing>
          </Banner>,
        );

        const link = screen.getByRole('link', { name: 'Read more' });
        const closeButton = screen.getByRole('button', { name: 'Close' });

        expect(
          link.compareDocumentPosition(closeButton) &
            Node.DOCUMENT_POSITION_FOLLOWING,
        ).toBeTruthy();
      },
    );
  });

  describe('Accessibility', () => {
    it('should not expose the inline banner as a region', () => {
      render(
        <Banner>
          <BannerContent>
            <BannerTitle>Network congestion</BannerTitle>
            <BannerDescription>Transactions may take longer.</BannerDescription>
          </BannerContent>
        </Banner>,
      );

      expect(screen.queryByRole('region')).not.toBeInTheDocument();
    });

    it('should name the global region with aria-label', () => {
      render(
        <Banner layout='global' aria-label='Announcement'>
          <BannerContent>
            <BannerDescription>Ledger Live 3.0 is out.</BannerDescription>
          </BannerContent>
        </Banner>,
      );

      expect(
        screen.getByRole('region', { name: 'Announcement' }),
      ).toBeInTheDocument();
    });
  });

  describe('BannerTitle', () => {
    it('should render an h3 by default', () => {
      render(
        <Banner>
          <BannerContent>
            <BannerTitle>Title</BannerTitle>
          </BannerContent>
        </Banner>,
      );

      expect(
        screen.getByRole('heading', { level: 3, name: 'Title' }),
      ).toBeInTheDocument();
    });

    it('should render the element passed to render', () => {
      render(
        <Banner>
          <BannerContent>
            {/* eslint-disable-next-line jsx-a11y/heading-has-content */}
            <BannerTitle render={<h2 />}>Title</BannerTitle>
          </BannerContent>
        </Banner>,
      );

      expect(
        screen.getByRole('heading', { level: 2, name: 'Title' }),
      ).toBeInTheDocument();
      expect(screen.queryByRole('heading', { level: 3 })).toBeNull();
    });
  });

  describe('BannerDescription', () => {
    it.each([
      ['inline', 'line-clamp-5'],
      ['global', 'line-clamp-2'],
    ] as const)(
      'should limit the description on the %s to %s by default',
      (layout, className) => {
        render(
          <Banner layout={layout as 'global'} aria-label='Announcement'>
            <BannerContent>
              <BannerDescription>Message</BannerDescription>
            </BannerContent>
          </Banner>,
        );

        expect(screen.getByText('Message')).toHaveClass(className);
      },
    );

    it.each([
      [3, 'line-clamp-3'],
      [0, undefined],
    ] as const)(
      'should apply numberOfLines=%s to the title and the description',
      (numberOfLines, className) => {
        render(
          <Banner>
            <BannerContent>
              <BannerTitle numberOfLines={numberOfLines}>Title</BannerTitle>
              <BannerDescription numberOfLines={numberOfLines}>
                Message
              </BannerDescription>
            </BannerContent>
          </Banner>,
        );

        for (const text of ['Title', 'Message']) {
          const element = screen.getByText(text);
          if (className) expect(element).toHaveClass(className);
          else expect(element.className).not.toContain('line-clamp');
        }
      },
    );

    it('should center the global text only without an icon', () => {
      const { rerender } = render(
        <Banner layout='global' aria-label='Announcement'>
          <BannerContent data-testid='content'>
            <BannerDescription>Message</BannerDescription>
          </BannerContent>
        </Banner>,
      );
      expect(screen.getByTestId('content')).toHaveClass('text-center');

      rerender(
        <Banner
          layout='global'
          aria-label='Announcement'
          icon={() => <svg aria-hidden='true' />}
        >
          <BannerContent data-testid='content'>
            <BannerDescription>Message</BannerDescription>
          </BannerContent>
        </Banner>,
      );
      expect(screen.getByTestId('content')).not.toHaveClass('text-center');
    });
  });
});
