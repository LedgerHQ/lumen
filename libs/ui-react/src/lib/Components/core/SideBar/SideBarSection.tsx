import { cn } from '@ledgerhq/lumen-design-core/cn';
import { createSafeContext } from '@ledgerhq/lumen-utils-shared';
import type { Ref } from 'react';
import { useCallback, useId } from 'react';
import { ChevronDown } from '../../symbols';
import { Disclosure } from './Disclosure';
import {
  SideBarLevelProvider,
  useSideBarContext,
  useSideBarLevelContext,
} from './sideBarContext';
import { sideBarVariants } from './sideBarVariants';
import type {
  SideBarSectionContentProps,
  SideBarSectionHeaderProps,
  SideBarSectionProps,
  SideBarSectionTitleProps,
  SideBarSectionTrailingProps,
  SideBarValue,
} from './types';

type SideBarSectionContextValue = {
  value: string;
  open: boolean;
  collapsible: boolean;
  titleId: string;
  contentId: string;
  toggle: () => void;
};

const [SideBarSectionProvider, useSideBarSectionContext] =
  createSafeContext<SideBarSectionContextValue>('SideBarSection');

/**
 * A titled group of items, such as "Recents".
 *
 * @example
 * <SideBar density="compact" defaultExpanded={['recents']}>
 *   <SideBarLeading>
 *     <SideBarSection value="recents">
 *       <SideBarSectionHeader>
 *         <SideBarSectionTitle>Recents</SideBarSectionTitle>
 *         <SideBarSectionTrailing>
 *           <InteractiveIcon iconType="stroked" icon={MoreHorizontal} aria-label="Options" />
 *         </SideBarSectionTrailing>
 *       </SideBarSectionHeader>
 *       <SideBarSectionContent>
 *         <SideBarItem value="install" label="Install" />
 *       </SideBarSectionContent>
 *     </SideBarSection>
 *   </SideBarLeading>
 * </SideBar>
 */
export function SideBarSection<T extends SideBarValue = SideBarValue>({
  value,
  collapsible = true,
  children,
  className,
  ...props
}: SideBarSectionProps<T>) {
  const { density, isExpanded, setGroupExpanded, registerGroup } =
    useSideBarContext({
      consumerName: 'SideBarSection',
      contextRequired: true,
    });
  const { parent } = useSideBarLevelContext({
    consumerName: 'SideBarSection',
    contextRequired: true,
  });
  const titleId = useId();
  const contentId = useId();

  if (collapsible) registerGroup(value, parent);
  const open = !collapsible || isExpanded(value);

  const toggle = useCallback(() => {
    setGroupExpanded(value, !open);
  }, [setGroupExpanded, value, open]);

  return (
    <SideBarSectionProvider
      value={{ value, open, collapsible, titleId, contentId, toggle }}
    >
      <div
        data-sidebar-section=''
        data-expanded={open}
        className={cn(sideBarVariants.sectionRoot({ density }), className)}
        {...props}
      >
        {children}
      </div>
    </SideBarSectionProvider>
  );
}

/**
 * The header row of a SideBarSection: its title and an optional trailing action.
 */
export function SideBarSectionHeader({
  children,
  className,
  ...props
}: SideBarSectionHeaderProps) {
  return (
    <div className={cn(sideBarVariants.sectionHeader(), className)} {...props}>
      {children}
    </div>
  );
}

/**
 * The title of a SideBarSection. Opens and closes it when the section is collapsible.
 */
export function SideBarSectionTitle({
  children,
  className,
  ref,
  ...props
}: SideBarSectionTitleProps) {
  const { open, collapsible, titleId, contentId, toggle } =
    useSideBarSectionContext({
      consumerName: 'SideBarSectionTitle',
      contextRequired: true,
    });

  if (!collapsible) {
    return (
      <div
        {...props}
        ref={ref as Ref<HTMLDivElement>}
        id={titleId}
        className={cn(
          sideBarVariants.sectionTitle({ collapsible: false }),
          className,
        )}
      >
        <span className='truncate'>{children}</span>
      </div>
    );
  }

  return (
    <button
      {...props}
      ref={ref as Ref<HTMLButtonElement>}
      type='button'
      id={titleId}
      aria-expanded={open}
      aria-controls={contentId}
      onClick={(event) => {
        props.onClick?.(event);
        toggle();
      }}
      className={cn(
        sideBarVariants.sectionTitle({ collapsible: true }),
        className,
      )}
    >
      <span className='truncate'>{children}</span>
      <ChevronDown
        size={16}
        className={sideBarVariants.sectionChevron({ open })}
      />
    </button>
  );
}

/**
 * An action at the end of a SideBarSectionHeader, such as an InteractiveIcon.
 */
export function SideBarSectionTrailing({
  children,
  className,
  ...props
}: SideBarSectionTrailingProps) {
  return (
    <div className={cn('flex shrink-0 items-center', className)} {...props}>
      {children}
    </div>
  );
}

/**
 * The items of a SideBarSection.
 */
export function SideBarSectionContent({
  children,
  className,
  ...props
}: SideBarSectionContentProps) {
  const { density } = useSideBarContext({
    consumerName: 'SideBarSectionContent',
    contextRequired: true,
  });
  const { value, open, titleId, contentId } = useSideBarSectionContext({
    consumerName: 'SideBarSectionContent',
    contextRequired: true,
  });

  return (
    <Disclosure
      open={open}
      id={contentId}
      role='group'
      aria-labelledby={titleId}
    >
      <div
        className={cn(sideBarVariants.subMenu({ density }), className)}
        {...props}
      >
        <SideBarLevelProvider value={{ depth: 0, parent: value, inTree: true }}>
          {children}
        </SideBarLevelProvider>
      </div>
    </Disclosure>
  );
}
