import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import '@testing-library/jest-dom';
import { DotIndicator } from './DotIndicator';

describe('DotIndicator', () => {
  it('should render without crashing', () => {
    const { container } = render(<DotIndicator />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it('should render children', () => {
    render(
      <DotIndicator>
        <span>Child</span>
      </DotIndicator>,
    );
    expect(screen.getByText('Child')).toBeInTheDocument();
  });

  it('should apply aria-label to the dot', () => {
    render(<DotIndicator aria-label='New notifications' />);
    expect(screen.getByLabelText('New notifications')).toBeInTheDocument();
  });

  it('should forward data-testid to the outer wrapper', () => {
    render(<DotIndicator data-testid='dot-indicator' />);
    expect(screen.getByTestId('dot-indicator')).toBeInTheDocument();
  });

  it('should forward ref to the outer wrapper', () => {
    const ref = createRef<HTMLDivElement>();
    render(<DotIndicator ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });

  it('should render in sm size', () => {
    const { container } = render(<DotIndicator size='sm' />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it('should render in md size', () => {
    const { container } = render(<DotIndicator size='md' />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it('should render in lg size', () => {
    const { container } = render(<DotIndicator size='lg' />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it('should render in xl size', () => {
    const { container } = render(<DotIndicator size='xl' />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it('should render with red appearance', () => {
    const { container } = render(<DotIndicator appearance='red' />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it('should render with green appearance', () => {
    const { container } = render(<DotIndicator appearance='green' />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it('should render with yellow appearance', () => {
    const { container } = render(<DotIndicator appearance='yellow' />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it('should render with disabled state', () => {
    const { container } = render(<DotIndicator disabled />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it('should let the disabled background override the appearance background', () => {
    const { container } = render(<DotIndicator disabled />);
    const dot = container.firstElementChild?.firstElementChild;
    expect(dot).toHaveClass('bg-disabled');
    expect(dot).not.toHaveClass('bg-interactive');
  });

  it('should render pinned overlay when children provided', () => {
    render(
      <DotIndicator data-testid='dot-indicator'>
        <span>Content</span>
      </DotIndicator>,
    );

    expect(screen.getByTestId('dot-indicator')).toHaveClass('relative');
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('should keep the pinned dot above an open popup trigger', () => {
    render(
      <DotIndicator data-testid='dot-indicator' aria-label='New notifications'>
        <span>Content</span>
      </DotIndicator>,
    );

    expect(screen.getByTestId('dot-indicator')).toHaveClass(
      'group/dot-indicator',
    );
    expect(screen.getByLabelText('New notifications')).toHaveClass(
      'group-has-data-popup-open/dot-indicator:z-above-popup-trigger',
    );
  });

  it('should accept additional HTML attributes', () => {
    render(<DotIndicator data-testid='dot-indicator' id='my-dot' />);
    expect(screen.getByTestId('dot-indicator')).toHaveAttribute('id', 'my-dot');
  });
});
