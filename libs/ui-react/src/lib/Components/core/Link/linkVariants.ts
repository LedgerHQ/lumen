import { cva } from 'class-variance-authority';

export const linkVariants = cva(
  'inline-flex w-fit max-w-full items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus',
  {
    variants: {
      appearance: {
        base: 'text-base hover:text-base-hover active:text-base-pressed',
        accent:
          'text-interactive hover:text-interactive-hover active:text-interactive-pressed',
        gray: 'text-muted hover:text-muted-hover active:text-muted-pressed',
        inherit: '',
      },
      size: {
        sm: 'gap-4 body-2-semi-bold',
        md: 'gap-8 body-1-semi-bold',
        inherit: 'gap-4',
      },
      underline: {
        true: 'underline underline-offset-2',
        false: '',
      },
      disabled: {
        true: 'pointer-events-none text-disabled',
        false: '',
      },
    },
    defaultVariants: {
      appearance: 'inherit',
      size: 'inherit',
      underline: true,
      disabled: false,
    },
  },
);
