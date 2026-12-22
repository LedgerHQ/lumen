import { resolveAvatarColorKey } from '@ledgerhq/lumen-utils-shared';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import '@testing-library/jest-dom';
import { DotIndicator, getDotIndicatorProps } from '../DotIndicator';
import { Avatar } from './Avatar';
import { resolveAvatarColor } from './resolveAvatarColor';

describe('Avatar Component', () => {
  const validSrc =
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';

  it('should render with image when valid src is provided', () => {
    render(<Avatar src={validSrc} />);

    const container = screen.getByRole('img');
    expect(container).toBeInTheDocument();
    const img = container.querySelector('img');
    expect(img).toBeInTheDocument();
  });

  it('should render fallback icon when no src is provided', () => {
    const { container } = render(<Avatar src='' />);

    const img = container.querySelector('img');
    expect(img).not.toBeInTheDocument();

    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });

  it('should render fallback icon when image fails to load', () => {
    const { container } = render(
      <Avatar src='https://broken-link.com/404.jpg' />,
    );

    const img = screen.getByAltText('');

    fireEvent.error(img);

    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });

  it('should show a skeleton until the image has loaded', () => {
    render(<Avatar src={validSrc} />);

    const img = screen.getByAltText('');
    expect(screen.getByTestId('avatar-skeleton')).toBeInTheDocument();
    expect(img).toHaveClass('opacity-0');

    fireEvent.load(img);

    expect(screen.queryByTestId('avatar-skeleton')).not.toBeInTheDocument();
    expect(img).not.toHaveClass('opacity-0');
  });

  it('should show the skeleton again when src changes', () => {
    const { rerender } = render(<Avatar src={validSrc} />);
    fireEvent.load(screen.getByAltText(''));

    rerender(<Avatar src='https://example.com/other.jpg' />);

    expect(screen.getByTestId('avatar-skeleton')).toBeInTheDocument();
  });

  it('should not show a skeleton when falling back', () => {
    render(<Avatar src='' />);

    expect(screen.queryByTestId('avatar-skeleton')).not.toBeInTheDocument();
  });

  it('should render with md size by default', () => {
    const { container } = render(<Avatar src={validSrc} />);

    const wrapper = container.firstChild;
    expect(wrapper).toHaveClass('size-48');
  });

  it('should render with xs size when specified', () => {
    const { container } = render(<Avatar src={validSrc} size='xs' />);

    expect(container.firstChild).toHaveClass('size-24');
  });

  it('should render with 2xl size when specified', () => {
    const { container } = render(<Avatar src={validSrc} size='2xl' />);

    expect(container.firstChild).toHaveClass('size-128');
  });

  it('should render fallback text instead of the icon when provided', () => {
    const { container } = render(<Avatar fallbackText='AB' />);

    expect(screen.getByText('AB')).toBeInTheDocument();
    expect(container.querySelector('svg')).not.toBeInTheDocument();
  });

  it('should apply the fallback color as the background when falling back', () => {
    const { container } = render(<Avatar fallbackColor='#aed09c' />);

    expect(container.firstChild).toHaveStyle({ backgroundColor: '#aed09c' });
  });

  it('should not apply a fallback background color when an image is shown', () => {
    const { container } = render(
      <Avatar src={validSrc} fallbackColor='#aed09c' />,
    );

    expect(container.firstChild).not.toHaveStyle({
      backgroundColor: '#aed09c',
    });
  });

  it('should pair a resolveAvatarColor background with its matching decorative text color', () => {
    const fallbackColor = resolveAvatarColor('user-1');
    const key = resolveAvatarColorKey('user-1');
    render(<Avatar fallbackText='AB' fallbackColor={fallbackColor} />);

    const text = screen.getByText('AB');
    expect(text).toHaveStyle({
      color: `var(--text-decorative-strong-${key})`,
    });
  });

  it('should use black text for an unknown custom fallbackColor', () => {
    render(<Avatar fallbackText='AB' fallbackColor='#aed09c' />);

    const text = screen.getByText('AB');
    expect(text).toHaveStyle({ color: 'var(--text-black)' });
  });

  it('should render with sm size when specified', () => {
    const { container } = render(<Avatar src={validSrc} size='sm' />);

    const wrapper = container.firstChild;
    expect(wrapper).toHaveClass('size-40');
  });

  it('should render with lg size when specified', () => {
    const { container } = render(<Avatar src={validSrc} size='lg' />);

    const wrapper = container.firstChild;
    expect(wrapper).toHaveClass('size-56');
  });

  it('should render with xl size when specified', () => {
    const { container } = render(<Avatar src={validSrc} size='xl' />);

    const wrapper = container.firstChild;
    expect(wrapper).toHaveClass('size-72');
  });

  it('should render a notification indicator when wrapped in DotIndicator', () => {
    const { container } = render(
      <DotIndicator {...getDotIndicatorProps('avatar', 'md')}>
        <Avatar src={validSrc} size='md' />
      </DotIndicator>,
    );

    const notificationDot = container.querySelector('.size-12');
    expect(notificationDot).toBeInTheDocument();
    expect(screen.getByRole('img')).toBeInTheDocument();
  });

  it('should style the notification indicator based on the avatar size', () => {
    const { container, rerender } = render(
      <DotIndicator {...getDotIndicatorProps('avatar', 'sm')}>
        <Avatar src={validSrc} size='sm' />
      </DotIndicator>,
    );

    expect(container.querySelector('.size-10')).toBeInTheDocument();

    rerender(
      <DotIndicator {...getDotIndicatorProps('avatar', 'md')}>
        <Avatar src={validSrc} size='md' />
      </DotIndicator>,
    );

    expect(container.querySelector('.size-12')).toBeInTheDocument();
  });

  it('should use default aria-label text when not provided', () => {
    render(<Avatar src={validSrc} />);

    const img = screen.getByRole('img');
    expect(img).toHaveAttribute(
      'aria-label',
      'components.avatar.defaultAriaLabel',
    );
  });

  it('should use custom alt text when provided', () => {
    render(<Avatar src={validSrc} alt='User profile picture' />);

    const img = screen.getByRole('img');
    expect(img).toHaveAttribute('aria-label', 'User profile picture');
  });

  it('should apply custom className', () => {
    const { container } = render(<Avatar src={validSrc} className='mt-16' />);

    const wrapper = container.firstChild;
    expect(wrapper).toHaveClass('mt-16');
  });

  it('should forward ref correctly', () => {
    const ref = vi.fn();
    render(<Avatar src={validSrc} ref={ref} />);

    expect(ref).toHaveBeenCalled();
  });

  it('should pass additional HTML attributes', () => {
    render(<Avatar src={validSrc} data-testid='avatar' id='user-avatar' />);

    const wrapper = screen.getByTestId('avatar');
    expect(wrapper).toHaveAttribute('id', 'user-avatar');
  });

  it('should render correct fallback icon size for sm', () => {
    const { container } = render(<Avatar src='' size='sm' />);

    const svg = container.querySelector('svg');
    expect(svg).toHaveClass('icon-w-16');
    expect(svg).toHaveClass('icon-h-16');
  });

  it('should render correct fallback icon size for md', () => {
    const { container } = render(<Avatar src='' size='md' />);

    const svg = container.querySelector('svg');
    expect(svg).toHaveClass('icon-w-24');
    expect(svg).toHaveClass('icon-h-24');
  });

  it('should render correct fallback icon size for lg', () => {
    const { container } = render(<Avatar src='' size='lg' />);

    const svg = container.querySelector('svg');
    expect(svg).toHaveClass('icon-w-32');
    expect(svg).toHaveClass('icon-h-32');
  });

  it('should render correct fallback icon size for xl', () => {
    const { container } = render(<Avatar src='' size='xl' />);

    const svg = container.querySelector('svg');
    expect(svg).toHaveClass('icon-w-40');
    expect(svg).toHaveClass('icon-h-40');
  });
});
