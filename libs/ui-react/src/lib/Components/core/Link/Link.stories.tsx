import type { Meta, StoryObj } from '@storybook/react-vite';
import { Settings, Information } from '../../symbols';
import { Link } from './Link';

const onClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
  event.preventDefault();
};

const meta = {
  component: Link,
  id: 'react-link',
  title: 'Core/Link',
  parameters: {
    docs: {
      source: {
        language: 'tsx',
        format: true,
        type: 'code',
      },
    },
  },
  argTypes: {
    icon: {
      control: 'select',
      options: ['None', 'Information', 'Settings'],
      mapping: {
        None: undefined,
        Information: Information,
        Settings: Settings,
      },
    },
  },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof Link>;
type LinkAppearance = 'base' | 'accent' | 'gray' | 'inherit';

export const Base: Story = {
  parameters: { docs: { source: { type: 'dynamic' } } },
  args: {
    appearance: 'base',
    size: 'md',
    children: 'Base Link',
    href: '#',
    onClick,
  },
};

export const WithIcon: Story = {
  render: () => (
    <Link
      appearance='base'
      size='md'
      icon={Information}
      href='#'
      onClick={onClick}
    >
      Link with Icon
    </Link>
  ),
};

export const External: Story = {
  parameters: { docs: { source: { type: 'dynamic' } } },
  args: {
    appearance: 'base',
    size: 'md',
    children: 'External Link',
    isExternal: true,
    href: 'https://ledger.com',
  },
};

export const ExternalLinkWithIcon: Story = {
  render: () => (
    <Link
      appearance='base'
      size='md'
      icon={Information}
      isExternal
      href='https://ledger.com'
    >
      External Link with Icon
    </Link>
  ),
};

export const AppearanceShowcase: Story = {
  render: () => {
    const appearances: { name: string; appearance: LinkAppearance }[] = [
      { name: 'Base', appearance: 'base' },
      { name: 'Accent', appearance: 'accent' },
      { name: 'Gray', appearance: 'gray' },
    ];

    return (
      <div className='flex gap-32 p-8'>
        {appearances.map(({ name, appearance }) => (
          <Link
            key={appearance}
            size='md'
            appearance={appearance}
            href='#'
            onClick={onClick}
            icon={Information}
            isExternal
          >
            {name}
          </Link>
        ))}
      </div>
    );
  },
};

export const UnderlineShowcase: Story = {
  parameters: { docs: { source: { type: 'dynamic' } } },
  render: () => (
    <div className='flex flex-col gap-16 p-8'>
      <Link appearance='accent' size='md' href='#' onClick={onClick}>
        With underline
      </Link>
      <Link
        appearance='accent'
        size='md'
        underline={false}
        href='#'
        onClick={onClick}
      >
        Without underline
      </Link>
    </div>
  ),
};

export const SizesShowcase: Story = {
  render: () => (
    <>
      <div className='flex items-center gap-32 p-8'>
        <Link
          appearance='base'
          size='sm'
          href='#'
          onClick={onClick}
          icon={Information}
          isExternal
        >
          Small
        </Link>
        <Link
          appearance='base'
          size='md'
          href='#'
          onClick={onClick}
          icon={Information}
          isExternal
        >
          Medium
        </Link>
      </div>
      <div className='flex items-center gap-32 p-8'>
        <Link
          appearance='accent'
          size='sm'
          href='#'
          onClick={onClick}
          icon={Information}
          isExternal
        >
          Small Accent
        </Link>
        <Link
          appearance='accent'
          size='md'
          href='#'
          onClick={onClick}
          icon={Information}
          isExternal
        >
          Medium Accent
        </Link>
      </div>
    </>
  ),
};

export const ResponsiveLayout: Story = {
  render: () => (
    <div className='flex w-256 flex-col gap-8 rounded-sm bg-muted p-8'>
      <Link underline href='#' onClick={onClick} size='md'>
        Short Link
      </Link>
      <Link appearance='base' href='#' onClick={onClick} size='md'>
        This is a longer link text to show line clamping behavior over two lines
        if necessary
      </Link>
      <Link
        appearance='base'
        size='md'
        href='#'
        icon={Information}
        isExternal
        onClick={onClick}
      >
        Base with long text that should fit
      </Link>
    </div>
  ),
};

export const RenderProp: Story = {
  render: () => {
    // Mock RouterLink for demonstration
    const RouterLink = ({
      to,
      children,
      ...props
    }: {
      to: string;
      children?: React.ReactNode;
    } & React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
      <a href={to} {...props}>
        {children}
      </a>
    );

    return (
      <div className='flex flex-col gap-16 p-8'>
        <Link appearance='base' size='md' render={<RouterLink to='#' />}>
          Dashboard
        </Link>
        <Link
          appearance='accent'
          size='md'
          render={
            <a
              href='https://shop.ledger.com'
              target='_blank'
              rel='noopener noreferrer'
            />
          }
        >
          External Link to Ledger Shop
        </Link>
      </div>
    );
  },
};

export const InheritVariants: Story = {
  parameters: { docs: { source: { type: 'dynamic' } } },
  render: () => (
    <div className='flex flex-col gap-32 p-8'>
      <div className='body-2 text-base'>
        By continuing, you agree to our{' '}
        <Link href='#' onClick={onClick}>
          Terms & Conditions
        </Link>{' '}
        and{' '}
        <Link href='#' onClick={onClick}>
          Privacy Policy
        </Link>
        .
      </div>

      <div className='heading-4 text-interactive'>
        Need help?{' '}
        <Link href='#' onClick={onClick}>
          Contact Support
        </Link>
      </div>

      <div className='body-3 text-muted'>
        Learn more about security in our{' '}
        <Link href='#' onClick={onClick}>
          Security Guide
        </Link>
        .
      </div>

      <div className='body-1-semi-bold text-base'>
        Already have an account?{' '}
        <Link underline={false} href='#' onClick={onClick}>
          Sign in
        </Link>
      </div>
    </div>
  ),
};
