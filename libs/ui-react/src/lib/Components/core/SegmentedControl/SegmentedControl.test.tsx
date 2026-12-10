import { render, screen, fireEvent } from '@testing-library/react';
import { createRef } from 'react';
import { describe, it, expect, vi, beforeAll, afterAll } from 'vitest';
import '@testing-library/jest-dom';

import { DotCount } from '../DotCount';
import {
  SegmentedControl,
  SegmentedControlButton,
  createSegmentedControl,
} from './SegmentedControl';

class MockResizeObserver {
  callback: ResizeObserverCallback;
  observe = vi.fn();
  unobserve = vi.fn();
  disconnect = vi.fn();
  constructor(callback: ResizeObserverCallback) {
    this.callback = callback;
  }
}

const originalResizeObserver = global.ResizeObserver;
beforeAll(() => {
  global.ResizeObserver = MockResizeObserver;
});
afterAll(() => {
  global.ResizeObserver = originalResizeObserver;
});

describe('SegmentedControl', () => {
  it('renders segments with labels', () => {
    render(
      <SegmentedControl
        selectedValue='send'
        onSelectedChange={() => {
          /* empty */
        }}
        aria-label='Transaction type'
      >
        <SegmentedControlButton value='send'>Send</SegmentedControlButton>
        <SegmentedControlButton value='receive'>Receive</SegmentedControlButton>
      </SegmentedControl>,
    );
    expect(screen.getByText('Send')).toBeTruthy();
    expect(screen.getByText('Receive')).toBeTruthy();
  });

  it('calls onSelectedChange with segment value when a segment is pressed', () => {
    const onSelectedChange = vi.fn();
    render(
      <SegmentedControl
        selectedValue='send'
        onSelectedChange={onSelectedChange}
        aria-label='Transaction type'
      >
        <SegmentedControlButton value='send'>Send</SegmentedControlButton>
        <SegmentedControlButton value='receive'>Receive</SegmentedControlButton>
      </SegmentedControl>,
    );

    fireEvent.click(screen.getByText('Receive'));

    expect(onSelectedChange).toHaveBeenCalledWith('receive');
  });

  it('renders trailingContent inside segment buttons', () => {
    render(
      <SegmentedControl
        selectedValue='tokens'
        onSelectedChange={() => {
          /* empty */
        }}
        aria-label='Asset section'
      >
        <SegmentedControlButton
          value='tokens'
          trailingContent={<DotCount value={3} aria-label='3 tokens' />}
        >
          Tokens
        </SegmentedControlButton>
        <SegmentedControlButton value='nfts'>NFTs</SegmentedControlButton>
      </SegmentedControl>,
    );

    expect(screen.getByLabelText('3 tokens')).toBeTruthy();
  });

  describe('tabLayout fit', () => {
    function renderWithControls() {
      return render(
        <SegmentedControl
          tabLayout='fit'
          selectedValue='a'
          onSelectedChange={() => {
            /* empty */
          }}
          aria-label='Nav'
        >
          <SegmentedControlButton value='a'>A</SegmentedControlButton>
          <SegmentedControlButton value='b'>B</SegmentedControlButton>
          <SegmentedControlButton value='c'>C</SegmentedControlButton>
        </SegmentedControl>,
      );
    }

    it('renders segments', () => {
      renderWithControls();
      expect(screen.getByText('A')).toBeTruthy();
      expect(screen.getByText('B')).toBeTruthy();
    });

    it('renders scroll arrows that stay inert while nothing overflows', () => {
      const { container } = renderWithControls();

      // The arrows are hidden from assistive tech, so they have no role or name to query.
      const arrows = container.querySelectorAll('button[aria-hidden="true"]');
      expect(arrows).toHaveLength(2);
      arrows.forEach((arrow) => expect(arrow).toBeDisabled());
    });

    it('clamps the arrow scroll to the edge instead of overshooting it', () => {
      const { container } = renderWithControls();
      const scroller = screen.getByRole('radiogroup')
        .parentElement as HTMLElement;
      Object.entries({
        scrollWidth: 684,
        clientWidth: 370,
        scrollLeft: 129,
      }).forEach(([key, value]) => {
        Object.defineProperty(scroller, key, { configurable: true, value });
      });
      const scrollTo = vi.fn();
      scroller.scrollTo = scrollTo;
      fireEvent.scroll(scroller);

      const leftArrow = container.querySelector(
        'button[aria-hidden="true"]',
      ) as HTMLElement;
      fireEvent.click(leftArrow);

      expect(scrollTo).toHaveBeenCalledWith({ left: 0, behavior: 'smooth' });
    });
  });

  describe('createSegmentedControl', () => {
    it('returns typed components that render and select like the originals', () => {
      const {
        SegmentedControl: TypedControl,
        SegmentedControlButton: TypedButton,
      } = createSegmentedControl<'send' | 'receive'>();
      const onSelectedChange = vi.fn();

      render(
        <TypedControl
          selectedValue='send'
          onSelectedChange={onSelectedChange}
          aria-label='Transaction type'
        >
          <TypedButton value='send'>Send</TypedButton>
          <TypedButton value='receive'>Receive</TypedButton>
        </TypedControl>,
      );

      fireEvent.click(screen.getByText('Receive'));

      expect(onSelectedChange).toHaveBeenCalledWith('receive');
    });
  });
});

describe('SegmentedControl prop forwarding', () => {
  it('forwards ref and element props to the root and each button', () => {
    const rootRef = createRef<HTMLDivElement>();
    const buttonRef = createRef<HTMLButtonElement>();

    render(
      <SegmentedControl
        ref={rootRef}
        className='mt-8'
        data-testid='root'
        selectedValue='send'
        onSelectedChange={vi.fn()}
        aria-label='Transaction type'
      >
        <SegmentedControlButton ref={buttonRef} value='send'>
          Send
        </SegmentedControlButton>
        <SegmentedControlButton value='receive'>Receive</SegmentedControlButton>
      </SegmentedControl>,
    );

    expect(rootRef.current).toBe(screen.getByTestId('root'));
    expect(rootRef.current).toHaveClass('mt-8');
    expect(buttonRef.current).toBe(screen.getByRole('radio', { name: 'Send' }));
  });
});
