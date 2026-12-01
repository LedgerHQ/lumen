import type {
  ComponentPropsWithoutRef,
  KeyboardEvent,
  MouseEvent,
} from 'react';
import { isValidElement } from 'react';

/**
 * What the root element is, which decides how it is made accessible:
 * - `button`: a native `<button>`.
 * - `link`: an anchor, or a component that renders one (a router link).
 * - `custom`: any other element, such as a `<div>`.
 */
export type ButtonKind = 'button' | 'link' | 'custom';

export type UseButtonParams = {
  disabled?: boolean;
  /**
   * Keeps a native button focusable while disabled, with `aria-disabled`
   * instead of the `disabled` attribute.
   * @default false
   */
  focusableWhenDisabled?: boolean;
  /** The `render` prop of the component, used to infer the kind of root. */
  render?: unknown;
  /**
   * Kind of the root when there is no `render`. Use it for a component whose
   * default root is not a native button, such as a `div`.
   * @default 'button'
   */
  defaultKind?: ButtonKind;
  /**
   * Overrides whether the root is a native `<button>`. Inferred from `render`
   * by default: native without `render` or with a `<button>` element.
   */
  nativeButton?: boolean;
  /**
   * Overrides whether a non-native root is a link. Inferred from `render` by
   * default: an `<a>`, a component or a render function is a link.
   */
  isLink?: boolean;
};

type ExternalProps = ComponentPropsWithoutRef<'button'>;

export type UseButtonReturn = {
  kind: ButtonKind;
  /**
   * Resolves the props to spread on the root, merged with the given ones. Click
   * is blocked while disabled, and the accessibility attributes follow the kind.
   */
  getButtonProps: (externalProps?: ExternalProps) => Record<string, unknown>;
};

const inferKind = (
  render: UseButtonParams['render'],
  defaultKind: ButtonKind,
): ButtonKind => {
  if (!render) {
    return defaultKind;
  }
  if (isValidElement(render) && typeof render.type === 'string') {
    if (render.type === 'button') {
      return 'button';
    }
    return render.type === 'a' ? 'link' : 'custom';
  }
  // A component or a render function: most often a router link.
  return 'link';
};

const resolveKind = ({
  render,
  nativeButton,
  isLink,
  defaultKind = 'button',
}: Pick<
  UseButtonParams,
  'render' | 'nativeButton' | 'isLink' | 'defaultKind'
>): ButtonKind => {
  const inferred = inferKind(render, defaultKind);
  const native = nativeButton ?? inferred === 'button';
  if (native) {
    return 'button';
  }
  const link = isLink ?? inferred === 'link';
  return link ? 'link' : 'custom';
};

/**
 * Button behavior for a root element a consumer may swap through `render`.
 * Use it with `useRender`.
 *
 * - `button`: `type="button"` and the `disabled` attribute.
 * - `link`: keeps the link semantics (no `role`), and while disabled exposes
 *   `aria-disabled`, leaves the tab order and cancels the click, so the
 *   `href` is not followed.
 * - `custom`: `role="button"`, `tabIndex`, and Enter/Space activation.
 *
 * Only the click that goes through the given props is blocked while disabled.
 * Handlers set directly on the render element still run.
 *
 * @example
 * const { getButtonProps } = useButton({ disabled, render });
 *
 * return useRender({
 *   render,
 *   defaultTagName: 'button',
 *   ref,
 *   props: getButtonProps(props),
 * });
 */
export const useButton = ({
  disabled = false,
  focusableWhenDisabled = false,
  render,
  nativeButton,
  isLink,
  defaultKind,
}: UseButtonParams = {}): UseButtonReturn => {
  const kind = resolveKind({ render, nativeButton, isLink, defaultKind });

  const getButtonProps = (
    externalProps: ExternalProps = {},
  ): Record<string, unknown> => {
    const {
      onClick,
      onAuxClick,
      onKeyDown,
      onKeyUp,
      disabled: _disabled,
      tabIndex,
      type,
      ...rest
    } = externalProps;

    const props: Record<string, unknown> = {
      ...rest,
      onClick: (event: MouseEvent<HTMLButtonElement>) => {
        if (disabled) {
          event.preventDefault();
          return;
        }
        onClick?.(event);
      },
      // A middle click opens a link without firing click.
      onAuxClick: (event: MouseEvent<HTMLButtonElement>) => {
        if (disabled) {
          event.preventDefault();
          return;
        }
        onAuxClick?.(event);
      },
    };

    if (kind === 'button') {
      props.type = type ?? 'button';
      if (disabled) {
        if (focusableWhenDisabled) {
          props['aria-disabled'] = true;
        } else {
          props.disabled = true;
        }
      }
      return { ...props, onKeyDown, onKeyUp, tabIndex };
    }

    props['aria-disabled'] = disabled || undefined;
    props.tabIndex = disabled ? -1 : tabIndex;

    if (kind === 'link') {
      return { ...props, onKeyDown, onKeyUp };
    }

    // Custom element: the browser gives no button behavior for free.
    props.role = 'button';
    props.tabIndex = disabled ? -1 : (tabIndex ?? 0);
    props.onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
      onKeyDown?.(event);
      if (disabled || event.defaultPrevented) {
        return;
      }
      if (event.target !== event.currentTarget) {
        return;
      }
      if (event.key === 'Enter') {
        event.preventDefault();
        event.currentTarget.click();
      } else if (event.key === ' ') {
        // Keep the page from scrolling; Space activates on keyup.
        event.preventDefault();
      }
    };
    props.onKeyUp = (event: KeyboardEvent<HTMLButtonElement>) => {
      onKeyUp?.(event);
      if (disabled || event.defaultPrevented) {
        return;
      }
      if (event.target === event.currentTarget && event.key === ' ') {
        event.preventDefault();
        event.currentTarget.click();
      }
    };
    return props;
  };

  return { kind, getButtonProps };
};
