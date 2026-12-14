import { cn } from '@ledgerhq/lumen-design-core/cn';
import { useDisabledContext } from '@ledgerhq/lumen-utils-shared';
import { cva } from 'class-variance-authority';
import type {
  ComponentPropsWithRef,
  ComponentType,
  ReactElement,
  ReactNode,
} from 'react';
import { useMemo, useRef } from 'react';
import { ChevronLeft, ChevronRight } from '../../symbols';
import type { IconSize } from '../../symbols/Icon';
import {
  SegmentedControlContextProvider,
  useSegmentedControlContext,
} from './SegmentedControlContext';
import type {
  SegmentedControlButtonProps,
  SegmentedControlProps,
  SegmentedControlValue,
} from './types';
import type { PillLayout } from './usePillElementLayoutEffect';
import {
  usePillElementLayoutEffect,
  useSegmentedControlSelectedIndex,
} from './usePillElementLayoutEffect';
import { useScrollArrows, useScrollSelectedIntoView } from './useScrollArrows';

const segmentedControlStyles = {
  root: cva('relative flex-row items-center rounded-sm', {
    variants: {
      tabLayout: {
        fit: 'inline-flex',
        fixed: 'flex w-full',
      },
    },
  }),
  // TODO: Temporarily physical on purpose.
  // eslint-disable-next-line better-tailwindcss/no-restricted-classes
  pill: cva('pointer-events-none absolute top-0 left-0 z-0 rounded-sm', {
    variants: {
      disabled: {
        true: 'bg-base-transparent-pressed',
        false: 'bg-muted-transparent',
      },
      isReady: {
        true: 'transition-[transform,width] duration-250 ease-in-out',
        false: 'transition-none',
      },
    },
  }),
  item: cva(
    // The focus ring is inset because the scroll container clips anything drawn outside the box.
    'z-10 flex cursor-pointer flex-row items-center justify-center rounded-sm px-16 py-8 select-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus disabled:cursor-not-allowed',
    {
      variants: {
        selected: {
          true: 'body-2-semi-bold',
          false: 'body-2',
        },
        disabled: {
          true: 'text-muted',
          false: '',
        },
      },
      compoundVariants: [
        { selected: true, disabled: false, className: 'text-base' },
        {
          selected: false,
          disabled: false,
          className: 'text-muted hover:text-muted-hover',
        },
      ],
    },
  ),
  scrollArea: cva('relative rounded-sm', {
    variants: {
      appearance: {
        background: 'bg-surface',
        'no-background': 'bg-transparent',
      },
      tabLayout: {
        // Fit lets the segments size themselves, so the area must not stretch.
        fit: '',
        fixed: 'w-full',
      },
    },
  }),
  arrow: cva(
    'absolute inset-y-0 z-20 flex cursor-pointer items-center justify-center rounded-sm py-8 text-muted hover:text-muted-hover',
    {
      variants: {
        visible: {
          true: 'opacity-100',
          false: 'pointer-events-none opacity-0',
        },
        // Physical on purpose: each arrow pairs with `scrollLeft`, the `to right`
        // scroll mask and its chevron, none of which flip in RTL. Autofixing to
        // `start-0`/`end-0` would put each arrow over the opposite mask.
        side: {
          // eslint-disable-next-line better-tailwindcss/enforce-logical-properties, better-tailwindcss/no-restricted-classes
          left: 'left-0 pr-16 pl-8',
          // eslint-disable-next-line better-tailwindcss/enforce-logical-properties, better-tailwindcss/no-restricted-classes
          right: 'right-0 pr-8 pl-16',
        },
      },
    },
  ),
};

/**
 * Fades the segments out under the arrow buttons, on the sides that can scroll.
 */
function getScrollMaskImage(
  canScrollLeft: boolean,
  canScrollRight: boolean,
): string {
  const left = canScrollLeft
    ? 'transparent 0px, transparent 40px, black 72px'
    : 'black 0px';
  const right = canScrollRight
    ? 'black calc(100% - 72px), transparent calc(100% - 40px), transparent 100%'
    : 'black 100%';

  return `linear-gradient(to right, ${left}, ${right})`;
}

type SegmentedControlArrowProps = {
  side: 'left' | 'right';
  icon: ComponentType<{ size?: IconSize }>;
  visible: boolean;
  onClick: () => void;
};

function SegmentedControlArrow({
  side,
  icon: Icon,
  visible,
  onClick,
}: SegmentedControlArrowProps) {
  return (
    <button
      type='button'
      // Pointer-only affordance: the segments are the tab stops and focusing
      // one scrolls it into view, so assistive tech never needs the arrows.
      aria-hidden
      tabIndex={-1}
      disabled={!visible}
      onClick={onClick}
      className={segmentedControlStyles.arrow({ visible, side })}
    >
      <Icon size={20} />
    </button>
  );
}

type SegmentedControlScrollAreaProps = ComponentPropsWithRef<'div'> & {
  appearance: NonNullable<SegmentedControlProps['appearance']>;
  tabLayout: NonNullable<SegmentedControlProps['tabLayout']>;
  selectedIndex: number;
  children: ReactNode;
};

function SegmentedControlScrollArea({
  appearance,
  tabLayout,
  className,
  selectedIndex,
  children,
  ...props
}: SegmentedControlScrollAreaProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { canScrollLeft, canScrollRight, scrollBy } =
    useScrollArrows(scrollRef);

  useScrollSelectedIntoView(scrollRef, selectedIndex);

  const maskImage =
    canScrollLeft || canScrollRight
      ? getScrollMaskImage(canScrollLeft, canScrollRight)
      : undefined;

  return (
    <div
      {...props}
      className={cn(
        segmentedControlStyles.scrollArea({ appearance, tabLayout }),
        className,
      )}
    >
      <div
        ref={scrollRef}
        className='scrollbar-none overflow-x-auto'
        style={
          maskImage ? { maskImage, WebkitMaskImage: maskImage } : undefined
        }
      >
        {children}
      </div>
      <SegmentedControlArrow
        side='left'
        icon={ChevronLeft}
        visible={canScrollLeft}
        onClick={() => scrollBy('left')}
      />
      <SegmentedControlArrow
        side='right'
        icon={ChevronRight}
        visible={canScrollRight}
        onClick={() => scrollBy('right')}
      />
    </div>
  );
}

type SegmentedControlPillProps = {
  layout: PillLayout;
  isReady: boolean;
  disabled: boolean;
};

function SegmentedControlPill({
  layout,
  isReady,
  disabled,
}: SegmentedControlPillProps) {
  return (
    <div
      aria-hidden
      className={segmentedControlStyles.pill({ disabled, isReady })}
      style={{
        width: layout.width,
        height: layout.height,
        transform: `translateX(${layout.x}px)`,
      }}
    />
  );
}

type SegmentedControlRadioGroupProps = {
  tabLayout: NonNullable<SegmentedControlProps['tabLayout']>;
  disabled: boolean;
  selectedIndex: number;
  children: ReactNode;
};

function SegmentedControlRadioGroup({
  tabLayout,
  disabled,
  selectedIndex,
  children,
}: SegmentedControlRadioGroupProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { pill, isReady } = usePillElementLayoutEffect({
    ref,
    selectedIndex,
    children,
  });

  return (
    <div
      ref={ref}
      role='radiogroup'
      aria-disabled={disabled}
      className={segmentedControlStyles.root({ tabLayout })}
    >
      {children}
      {/* Must stay the last child: the pill layout measures its siblings. */}
      <SegmentedControlPill
        layout={pill}
        isReady={isReady}
        disabled={disabled}
      />
    </div>
  );
}

export function SegmentedControlButton<
  T extends SegmentedControlValue = SegmentedControlValue,
>({
  value,
  children,
  icon: Icon,
  trailingContent,
  onClick,
  className,
  disabled,
  ...props
}: SegmentedControlButtonProps<T>) {
  const {
    selectedValue,
    onSelectedChange,
    disabled: contextDisabled,
    tabLayout,
  } = useSegmentedControlContext();
  const selected = selectedValue === value;
  const isDisabled = useMemo(() => {
    return Boolean(disabled || contextDisabled);
  }, [disabled, contextDisabled]);

  return (
    <button
      type='button'
      role='radio'
      aria-checked={selected}
      aria-disabled={isDisabled}
      disabled={isDisabled}
      onClick={(e) => {
        if (!isDisabled) {
          onSelectedChange(value);
          onClick?.(e);
        }
      }}
      className={cn(
        segmentedControlStyles.item({ selected, disabled: isDisabled }),
        tabLayout === 'fixed' && 'min-w-0 flex-1',
        className,
      )}
      {...props}
    >
      <span className='inline-flex min-w-0 items-center justify-center gap-8'>
        {Icon && <Icon size={16} className='shrink-0' />}
        <span className='min-w-0 truncate'>{children}</span>
        {trailingContent}
      </span>
    </button>
  );
}

export function SegmentedControl<
  T extends SegmentedControlValue = SegmentedControlValue,
>({
  selectedValue,
  onSelectedChange,
  children,
  className,
  disabled: disabledProp,
  appearance = 'background',
  tabLayout = 'fixed',
  ...props
}: SegmentedControlProps<T>) {
  const disabled = useDisabledContext({
    consumerName: 'SegmentedControl',
    mergeWith: { disabled: disabledProp },
  });

  const selectedIndex = useSegmentedControlSelectedIndex(
    selectedValue,
    children,
  );

  return (
    <SegmentedControlContextProvider
      value={{
        selectedValue,
        onSelectedChange: (value) => onSelectedChange(value as T),
        disabled,
        tabLayout,
      }}
    >
      <SegmentedControlScrollArea
        {...props}
        appearance={appearance}
        tabLayout={tabLayout}
        className={className}
        selectedIndex={selectedIndex}
      >
        <SegmentedControlRadioGroup
          tabLayout={tabLayout}
          disabled={disabled}
          selectedIndex={selectedIndex}
        >
          {children}
        </SegmentedControlRadioGroup>
      </SegmentedControlScrollArea>
    </SegmentedControlContextProvider>
  );
}

export function createSegmentedControl<
  T extends SegmentedControlValue = never,
>(): {
  SegmentedControl: (props: SegmentedControlProps<T>) => ReactElement;
  SegmentedControlButton: (
    props: SegmentedControlButtonProps<T>,
  ) => ReactElement;
} {
  return { SegmentedControl, SegmentedControlButton };
}
