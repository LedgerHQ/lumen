import { Menu as MenuPrimitive } from '@base-ui/react/menu';
import { cn } from '@ledgerhq/lumen-design-core/cn';
import {
  DisabledProvider,
  useDisabledContext,
} from '@ledgerhq/lumen-utils-shared';
import { cva } from 'class-variance-authority';
import type { ReactElement } from 'react';
import { useControllableState } from '../../../../utils/useControllableState';
import { Check, ChevronRight } from '../../symbols';
import { Divider } from '../Divider';
import { Switch } from '../Switch';
import { useScopedColorScheme } from '../ThemeProvider';
import type {
  MenuProps,
  MenuTriggerProps,
  MenuContentProps,
  MenuItemProps,
  MenuLinkItemProps,
  MenuCheckboxItemProps,
  MenuSwitchItemProps,
  MenuRadioItemProps,
  MenuRadioValue,
  MenuLabelProps,
  MenuSeparatorProps,
  MenuSubTriggerProps,
  MenuSubContentProps,
  MenuGroupProps,
  MenuRadioGroupProps,
  MenuSubProps,
} from './types';

const contentStyles = cn(
  'min-w-160 overflow-hidden rounded-sm bg-muted p-8',
  'shadow-sm outline-none',
  'data-open:data-[side=top]:animate-slide-in-from-bottom',
  'data-closed:data-[side=top]:animate-slide-out-to-bottom',
  'data-open:data-[side=bottom]:animate-slide-in-from-top',
  'data-closed:data-[side=bottom]:animate-slide-out-to-top',
  'data-open:data-[side=left]:animate-slide-in-from-right',
  'data-closed:data-[side=left]:animate-slide-out-to-right',
  'data-open:data-[side=right]:animate-slide-in-from-left',
  'data-closed:data-[side=right]:animate-slide-out-to-left',
);

const itemStyles = cva(
  cn(
    'relative flex cursor-pointer items-center gap-12 select-none',
    'h-44 rounded-sm px-8 outline-hidden',
    'body-2-semi-bold',
    'transition-colors',
    'data-highlighted:bg-base-transparent-hover',
    'active:bg-base-transparent-pressed',
    'data-disabled:pointer-events-none data-disabled:text-disabled',
  ),
  {
    variants: {
      appearance: {
        base: 'text-base',
        red: 'text-error',
      },
    },
    defaultVariants: {
      appearance: 'base',
    },
  },
);

const labelStyles = cn('px-8 py-4 body-3-semi-bold text-muted');

const subTriggerStyles = cn(
  itemStyles(),
  'data-popup-open:bg-base-transparent-hover',
);

function Menu({ ...props }: MenuProps) {
  return <MenuPrimitive.Root {...props} />;
}

function MenuTrigger({ render, className, ...props }: MenuTriggerProps) {
  return (
    <MenuPrimitive.Trigger
      data-slot='menu-trigger'
      render={render}
      className={cn('data-popup-open:z-menu', className)}
      {...props}
    />
  );
}

function MenuGroup({ ...props }: MenuGroupProps) {
  return <MenuPrimitive.Group data-slot='menu-group' {...props} />;
}

function MenuSub({ ...props }: MenuSubProps) {
  return <MenuPrimitive.SubmenuRoot {...props} />;
}

function MenuRadioGroup<T extends MenuRadioValue = MenuRadioValue>({
  onValueChange,
  ...props
}: MenuRadioGroupProps<T>) {
  return (
    <MenuPrimitive.RadioGroup
      data-slot='menu-radio-group'
      onValueChange={(value) => onValueChange?.(String(value) as T)}
      {...props}
    />
  );
}

function MenuSubTrigger({
  className,
  children,
  ...props
}: MenuSubTriggerProps) {
  return (
    <MenuPrimitive.SubmenuTrigger
      data-slot='menu-sub-trigger'
      className={cn(subTriggerStyles, className)}
      {...props}
    >
      {children}
      <ChevronRight size={20} className='ms-auto text-muted' />
    </MenuPrimitive.SubmenuTrigger>
  );
}

function MenuSubContent({
  className,
  children,
  onClick,
  ...props
}: MenuSubContentProps) {
  const scopedColorScheme = useScopedColorScheme();
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.Positioner className='z-menu' side='right' sideOffset={4}>
        <MenuPrimitive.Popup
          data-slot='menu-sub-content'
          className={cn(contentStyles, scopedColorScheme, className)}
          onClick={(e) => {
            e.stopPropagation();
            onClick?.(e);
          }}
          {...props}
        >
          {children}
        </MenuPrimitive.Popup>
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  );
}

function MenuContent({
  side = 'bottom',
  sideOffset = 4,
  align = 'start',
  alignOffset,
  sticky = true,
  className,
  children,
  onClick,
  ...props
}: MenuContentProps) {
  const scopedColorScheme = useScopedColorScheme();
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.Positioner
        className='z-menu'
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        sticky={sticky}
      >
        <MenuPrimitive.Popup
          data-slot='menu-content'
          className={cn(contentStyles, scopedColorScheme, className)}
          onClick={(e) => {
            e.stopPropagation();
            onClick?.(e);
          }}
          {...props}
        >
          {children}
        </MenuPrimitive.Popup>
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  );
}

function MenuItem({
  className,
  appearance = 'base',
  disabled: disabledProp,
  onClick,
  label,
  closeOnClick = true,
  ...props
}: MenuItemProps) {
  const disabled = useDisabledContext({
    consumerName: 'MenuItem',
    mergeWith: { disabled: disabledProp },
  });

  return (
    <DisabledProvider value={{ disabled }}>
      <MenuPrimitive.Item
        data-slot='menu-item'
        label={label}
        disabled={disabled}
        closeOnClick={closeOnClick}
        className={cn(itemStyles({ appearance }), className)}
        onClick={onClick}
        {...props}
      />
    </DisabledProvider>
  );
}

function MenuLinkItem({
  className,
  closeOnClick = true,
  ...props
}: MenuLinkItemProps) {
  return (
    <MenuPrimitive.LinkItem
      data-slot='menu-link-item'
      closeOnClick={closeOnClick}
      className={cn(itemStyles(), className)}
      {...props}
    />
  );
}

function MenuCheckboxItem({
  className,
  children,
  checked,
  defaultChecked,
  onCheckedChange,
  disabled: disabledProp,
  label,
  closeOnClick,
  ...props
}: MenuCheckboxItemProps) {
  const disabled = useDisabledContext({
    consumerName: 'MenuCheckboxItem',
    mergeWith: { disabled: disabledProp },
  });

  return (
    <DisabledProvider value={{ disabled }}>
      <MenuPrimitive.CheckboxItem
        data-slot='menu-checkbox-item'
        label={label}
        checked={checked}
        defaultChecked={defaultChecked}
        disabled={disabled}
        closeOnClick={closeOnClick ?? false}
        className={cn(itemStyles(), className)}
        onCheckedChange={onCheckedChange}
        {...props}
      >
        {children}
        <span className='ms-auto flex size-24 items-center justify-center'>
          <MenuPrimitive.CheckboxItemIndicator>
            <Check disabled={disabled} size={24} className='text-active' />
          </MenuPrimitive.CheckboxItemIndicator>
        </span>
      </MenuPrimitive.CheckboxItem>
    </DisabledProvider>
  );
}

function MenuSwitchItem({
  className,
  children,
  checked: checkedProp,
  defaultChecked,
  onCheckedChange: onCheckedChangeProp,
  disabled: disabledProp,
  label,
  closeOnClick,
  ...props
}: MenuSwitchItemProps) {
  const disabled = useDisabledContext({
    consumerName: 'MenuSwitchItem',
    mergeWith: { disabled: disabledProp },
  });
  const [checked, onCheckedChange] = useControllableState({
    prop: checkedProp,
    onChange: onCheckedChangeProp,
    defaultProp: defaultChecked ?? false,
  });

  return (
    <DisabledProvider value={{ disabled }}>
      <MenuPrimitive.CheckboxItem
        data-slot='menu-switch-item'
        label={label}
        checked={checked}
        disabled={disabled}
        closeOnClick={closeOnClick ?? false}
        className={cn(itemStyles(), className)}
        onCheckedChange={onCheckedChange}
        {...props}
      >
        {children}
        <span className='pointer-events-none ms-auto flex'>
          <Switch
            selected={checked}
            disabled={disabled}
            aria-hidden
            tabIndex={-1}
          />
        </span>
      </MenuPrimitive.CheckboxItem>
    </DisabledProvider>
  );
}

function MenuRadioItem<T extends MenuRadioValue = MenuRadioValue>({
  className,
  children,
  disabled: disabledProp,
  ...props
}: MenuRadioItemProps<T>) {
  const disabled = useDisabledContext({
    consumerName: 'MenuRadioItem',
    mergeWith: { disabled: disabledProp },
  });

  return (
    <DisabledProvider value={{ disabled }}>
      <MenuPrimitive.RadioItem
        data-slot='menu-radio-item'
        disabled={disabled}
        className={cn(itemStyles(), className)}
        {...props}
      >
        {children}
        <span className='ms-auto flex size-24 items-center justify-center'>
          <MenuPrimitive.RadioItemIndicator>
            <Check disabled={disabled} size={24} className='text-active' />
          </MenuPrimitive.RadioItemIndicator>
        </span>
      </MenuPrimitive.RadioItem>
    </DisabledProvider>
  );
}

function MenuLabel({ className, ...props }: MenuLabelProps) {
  return (
    <MenuPrimitive.GroupLabel
      data-slot='menu-label'
      className={cn(labelStyles, className)}
      {...props}
    />
  );
}

function MenuSeparator({ className, ...props }: MenuSeparatorProps) {
  return <Divider className={cn('mx-8 my-4 w-auto', className)} {...props} />;
}

export {
  Menu,
  MenuTrigger,
  MenuContent,
  MenuItem,
  MenuLinkItem,
  MenuCheckboxItem,
  MenuSwitchItem,
  MenuRadioItem,
  MenuLabel,
  MenuSeparator,
  MenuGroup,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuRadioGroup,
};

export function createMenuRadioGroup<T extends MenuRadioValue = never>(): {
  MenuRadioGroup: (props: MenuRadioGroupProps<T>) => ReactElement;
  MenuRadioItem: (props: MenuRadioItemProps<T>) => ReactElement;
} {
  return { MenuRadioGroup, MenuRadioItem };
}
