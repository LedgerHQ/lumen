import { cva } from 'class-variance-authority';

export const sideBarVariants = {
  root: cva(
    [
      'flex h-full flex-col justify-between overflow-y-auto',
      'transition-[width,padding] duration-300 ease-in-out',
      'scrollbar-none',
    ],
    {
      variants: {
        appearance: {
          surface: 'rounded-xl bg-surface-transparent',
          transparent: '',
        },
        density: {
          expanded: 'gap-16 p-16',
          compact: 'gap-12 p-24',
        },
        collapsed: {
          true: '',
          false: 'w-(--sidebar-width)',
        },
        collapseMode: {
          rail: '',
          hidden: '',
        },
      },
      compoundVariants: [
        { collapsed: true, collapseMode: 'rail', className: 'w-[76px]' },
        {
          collapsed: true,
          collapseMode: 'rail',
          density: 'compact',
          className: 'px-16',
        },
        { collapsed: true, collapseMode: 'hidden', className: 'w-0 px-0' },
      ],
      defaultVariants: {
        appearance: 'surface',
        density: 'expanded',
        collapsed: false,
        collapseMode: 'rail',
      },
    },
  ),
  header: cva('flex shrink-0 flex-col', {
    variants: {
      density: {
        expanded: 'gap-16',
        compact: 'gap-12',
      },
    },
    defaultVariants: {
      density: 'expanded',
    },
  }),
  section: cva('flex flex-col', {
    variants: {
      density: {
        expanded: 'gap-16',
        compact: 'gap-2',
      },
    },
    defaultVariants: {
      density: 'expanded',
    },
  }),
  itemRow: cva(
    [
      'flex w-full items-center overflow-hidden',
      'transition-colors duration-150',
      'outline-2 -outline-offset-2 outline-focus outline-none has-[[data-sidebar-action]:focus-visible]:outline-solid',
      '[[data-sidebar-item]:has(>[data-sidebar-submenu]_[aria-current=page])>&]:body-2-semi-bold',
      '[[data-sidebar-item]:has(>[data-sidebar-submenu]_[aria-current=page])>&]:text-base',
    ],
    {
      variants: {
        density: {
          expanded: 'h-44 rounded-md',
          compact: 'h-36 gap-4 rounded-sm px-4',
        },
        active: {
          true: 'bg-muted-transparent body-2-semi-bold text-base hover:bg-muted-transparent-hover active:bg-muted-transparent-pressed',
          false:
            'bg-base-transparent body-2 text-muted hover:bg-base-transparent-hover active:bg-base-transparent-pressed',
        },
        disabled: {
          true: 'text-disabled hover:bg-base-transparent active:bg-base-transparent',
          false: '',
        },
      },
      defaultVariants: {
        density: 'expanded',
        active: false,
        disabled: false,
      },
    },
  ),
  itemAction: cva(
    [
      'flex min-w-0 flex-1 items-center self-stretch rounded-[inherit] text-start outline-none',
    ],
    {
      variants: {
        density: {
          expanded: 'gap-8 p-12',
          compact: 'gap-4',
        },
        disabled: {
          true: 'cursor-default',
          false: 'cursor-pointer',
        },
        standalone: {
          true: '',
          false: '',
        },
        leadingInSlot: {
          true: '',
          false: '',
        },
      },
      compoundVariants: [
        { density: 'compact', standalone: true, className: 'px-8' },
        { density: 'expanded', leadingInSlot: true, className: 'ps-8' },
      ],
      defaultVariants: {
        density: 'expanded',
        disabled: false,
        standalone: false,
        leadingInSlot: false,
      },
    },
  ),
  itemIndent: cva('', {
    variants: {
      density: {
        expanded: '',
        compact: '',
      },
      depth: {
        0: '',
        1: '',
        2: '',
      },
    },
    compoundVariants: [
      { density: 'compact', depth: 0, className: 'ps-4' },
      { density: 'compact', depth: 1, className: 'ps-12' },
      { density: 'compact', depth: 2, className: 'ps-20' },
      { density: 'expanded', depth: 1, className: 'ps-12' },
      { density: 'expanded', depth: 2, className: 'ps-24' },
    ],
    defaultVariants: {
      density: 'expanded',
      depth: 0,
    },
  }),
  itemSlot: cva('relative flex size-20 shrink-0 items-center justify-center', {
    variants: {
      density: {
        expanded: '',
        compact: '',
      },
      withLeading: {
        true: '',
        false: '',
      },
    },
    compoundVariants: [
      { density: 'expanded', withLeading: true, className: 'ms-12' },
      { density: 'compact', withLeading: true, className: 'ms-8 size-16' },
    ],
    defaultVariants: {
      density: 'expanded',
      withLeading: false,
    },
  }),
  slotLeading: cva(
    'group-hover/row:invisible group-has-[[data-sidebar-action]:focus-visible,button:focus-visible]/row:invisible',
  ),
  chevron: cva('size-20 shrink-0 transition-transform duration-300', {
    variants: {
      open: {
        true: 'rotate-90',
        false: 'rtl:rotate-180',
      },
      swap: {
        true: 'invisible absolute inset-0 size-full group-hover/row:visible group-has-[[data-sidebar-action]:focus-visible,button:focus-visible]/row:visible',
        false: '',
      },
    },
    defaultVariants: {
      open: false,
      swap: false,
    },
  }),
  subMenu: cva('flex flex-col', {
    variants: {
      density: {
        expanded: 'gap-16 pt-16',
        compact: 'gap-2 pt-2',
      },
    },
    defaultVariants: {
      density: 'expanded',
    },
  }),
  sectionRoot: cva('flex flex-col', {
    variants: {
      density: {
        expanded: 'gap-16',
        // With the 2px gap of SideBarLeading, sections sit 8px apart.
        compact: 'gap-2 not-first:mt-6',
      },
    },
    defaultVariants: {
      density: 'expanded',
    },
  }),
  sectionHeader: cva([
    'group/section-header flex h-36 items-center gap-4 rounded-sm pe-8',
    'bg-base-transparent transition-colors duration-300',
    'hover:bg-base-transparent-hover active:bg-base-transparent-pressed',
  ]),
  sectionTitle: cva(
    [
      'flex min-w-0 flex-1 items-center gap-4 self-stretch rounded-[inherit] ps-8',
      'text-start body-3 text-muted',
      'focus-visible:outline-2 focus-visible:outline-focus',
    ],
    {
      variants: {
        collapsible: {
          true: 'cursor-pointer',
          false: '',
        },
      },
      defaultVariants: {
        collapsible: true,
      },
    },
  ),
  sectionChevron: cva(
    [
      'shrink-0 opacity-0 transition duration-300',
      'group-focus-within/section-header:opacity-100 group-hover/section-header:opacity-100',
    ],
    {
      variants: {
        open: {
          true: '',
          false: '-rotate-90 rtl:rotate-90',
        },
      },
      defaultVariants: {
        open: true,
      },
    },
  ),
};
