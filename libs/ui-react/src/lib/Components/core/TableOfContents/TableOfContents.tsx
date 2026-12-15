import { cn } from '@ledgerhq/lumen-design-core/cn';
import { createSafeContext } from '@ledgerhq/lumen-utils-shared';
import { cva } from 'class-variance-authority';
import type { MouseEvent } from 'react';
import { useId, useLayoutEffect } from 'react';
import { useControllableState } from '../../../../utils/useControllableState';
import { useRegisteredIds } from './hooks/useRegisteredIds';
import { useRegisteredTitle } from './hooks/useRegisteredTitle';
import { useScrollSpy } from './hooks/useScrollSpy';
import type {
  TableOfContentsContextValue,
  TableOfContentsItemProps,
  TableOfContentsListProps,
  TableOfContentsProps,
  TableOfContentsTitleProps,
} from './types';
import { focusSection, toHash, updateHash } from './utils';

const [TableOfContentsProvider, useTableOfContentsContext] =
  createSafeContext<TableOfContentsContextValue>('TableOfContents');

const hasModifier = (event: MouseEvent): boolean =>
  event.metaKey || event.altKey || event.ctrlKey || event.shiftKey;

const opensElsewhere = (target: string | undefined): boolean =>
  target !== undefined && target !== '' && target !== '_self';

const linkVariants = cva(
  [
    'group relative -ms-1 block border-s ps-8',
    'focus-visible:outline-2 focus-visible:outline-focus',
  ],
  {
    variants: {
      active: {
        true: [
          'border-base-hover',
          'supports-[anchor-name:--a]:border-transparent',
          '[anchor-name:--table-of-contents-active]',
        ],
        false: 'border-transparent',
      },
    },
    defaultVariants: {
      active: false,
    },
  },
);

const linkLabelVariants = cva(
  [
    'block rounded-sm py-8 pe-8 transition-colors',
    'group-hover:bg-base-transparent-hover group-active:bg-base-transparent-pressed',
  ],
  {
    variants: {
      level: {
        1: 'ps-8',
        2: 'ps-16',
        3: 'ps-24',
      },
      active: {
        true: 'body-2-semi-bold text-base',
        false: 'body-2 text-muted',
      },
    },
    defaultVariants: {
      level: 1,
      active: false,
    },
  },
);

/**
 * Hidden without anchor positioning support, where the active link draws its
 * own border instead.
 */
const indicatorClassName = cn(
  'pointer-events-none absolute hidden border-s border-base-hover supports-[anchor-name:--a]:block',
  'start-[anchor(--table-of-contents-active_start)] top-[anchor(--table-of-contents-active_top)] h-[anchor-size(--table-of-contents-active_height)]',
  'transition-[top,height] duration-200 ease-out motion-reduce:transition-none',
);

/**
 * A table of contents that marks the section currently in view, and scrolls to
 * a section when its link is clicked. Each link targets the element whose `id`
 * equals its `value`.
 *
 * @see {@link https://ldls.vercel.app/?path=/docs/react-tableofcontents--docs Guidelines}
 *
 * @example
 * import {
 *   TableOfContents,
 *   TableOfContentsTitle,
 *   TableOfContentsList,
 *   TableOfContentsItem,
 * } from '@ledgerhq/lumen-ui-react';
 *
 * <TableOfContents offset={64}>
 *   <TableOfContentsTitle>On this page</TableOfContentsTitle>
 *   <TableOfContentsList>
 *     <TableOfContentsItem value='setup'>Setup</TableOfContentsItem>
 *     <TableOfContentsItem value='setup-device' level={2}>
 *       Device
 *     </TableOfContentsItem>
 *   </TableOfContentsList>
 * </TableOfContents>
 */
export const TableOfContents = ({
  value: valueProp,
  onValueChange,
  offset = 0,
  scrollContainerRef,
  replaceHash = false,
  children,
  className,
  ...props
}: TableOfContentsProps) => {
  const titleId = useId();
  const [ids, register] = useRegisteredIds();
  const [hasTitle, registerTitle] = useRegisteredTitle();
  const [value, setValue] = useControllableState<string | undefined>({
    prop: valueProp,
    defaultProp: undefined,
    onChange: onValueChange
      ? (next) => next !== undefined && onValueChange(next)
      : undefined,
  });

  const { activeId, scrollTo } = useScrollSpy({
    ids,
    activeId: value,
    offset,
    scrollContainerRef,
    onActiveIdChange: setValue,
  });

  const navigate = (id: string): boolean => {
    if (!scrollTo(id)) return false;
    updateHash(id, replaceHash);
    focusSection(id);
    return true;
  };

  return (
    <TableOfContentsProvider
      value={{
        value: value ?? activeId,
        navigate,
        register,
        titleId,
        registerTitle,
      }}
    >
      <nav
        aria-labelledby={hasTitle && !props['aria-label'] ? titleId : undefined}
        className={cn('relative flex flex-col gap-8', className)}
        {...props}
      >
        {children}
        <span aria-hidden='true' className={indicatorClassName} />
      </nav>
    </TableOfContentsProvider>
  );
};

/**
 * The heading of the table of contents, e.g. "On this page". It also names the
 * navigation landmark.
 */
export const TableOfContentsTitle = ({
  children,
  className,
  ...props
}: TableOfContentsTitleProps) => {
  const { titleId, registerTitle } = useTableOfContentsContext({
    consumerName: 'TableOfContentsTitle',
    contextRequired: true,
  });

  useLayoutEffect(registerTitle, [registerTitle]);

  return (
    <p id={titleId} className={cn('body-2 text-base', className)} {...props}>
      {children}
    </p>
  );
};

/**
 * The list of TableOfContentsItem elements, drawn along a continuous rail.
 */
export const TableOfContentsList = ({
  children,
  className,
  ...props
}: TableOfContentsListProps) => (
  <ul
    className={cn(
      'flex flex-col gap-2 border-s border-muted-subtle',
      className,
    )}
    {...props}
  >
    {children}
  </ul>
);

/**
 * A link to one section, indented by its `level`. Element props go to the link.
 */
export const TableOfContentsItem = ({
  value,
  level = 1,
  children,
  className,
  target,
  onClick,
  ...props
}: TableOfContentsItemProps) => {
  const context = useTableOfContentsContext({
    consumerName: 'TableOfContentsItem',
    contextRequired: true,
  });
  const { register, navigate } = context;
  const active = context.value === value;

  useLayoutEffect(() => register(value), [register, value]);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>): void => {
    onClick?.(event);
    if (event.defaultPrevented || hasModifier(event)) return;
    if (opensElsewhere(target)) return;

    if (navigate(value)) event.preventDefault();
  };

  return (
    <li>
      <a
        href={toHash(value)}
        target={target}
        aria-current={active ? 'location' : undefined}
        className={cn(linkVariants({ active }), className)}
        onClick={handleClick}
        {...props}
      >
        <span className={linkLabelVariants({ level, active })}>{children}</span>
      </a>
    </li>
  );
};
