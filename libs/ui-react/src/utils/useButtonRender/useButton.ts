import type {
  ComponentPropsWithoutRef,
  KeyboardEvent,
  MouseEvent,
  RefCallback,
} from 'react';
import { isValidElement, useCallback, useState } from 'react';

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
  /** The `render` prop of the component, used to work out the kind of root. */
  render?: unknown;
  /**
   * Element rendered when there is no `render`. It gives the default kind:
   * `button` is native, `a` is a link, anything else is a custom element.
   * @default 'button'
   */
  defaultTagName?: string;
  /**
   * Forces the kind of root. Without it, the kind comes from `defaultTagName`,
   * from a host element passed to `render` (`<a />`, `<div />`), or, for a
   * component or a render function, from the element it mounts.
   */
  kind?: ButtonKind;
};

type ExternalProps = ComponentPropsWithoutRef<'button'>;

export type UseButtonReturn = {
  /** `undefined` until a component or render function has mounted its root. */
  kind: ButtonKind | undefined;
  /**
   * Resolves the props to spread on the root, merged with the given ones. Click
   * is blocked while disabled, and the accessibility attributes follow the kind.
   */
  getButtonProps: (externalProps?: ExternalProps) => Record<string, unknown>;
  /** Pass it to the root, merged with the consumer's ref. */
  ref: RefCallback<Element>;
};

const kindFromTag = (tagName: string): ButtonKind => {
  const tag = tagName.toLowerCase();
  if (tag === 'button') {
    return 'button';
  }
  return tag === 'a' ? 'link' : 'custom';
};

/** The kind known before render, or `undefined` for a component or function. */
const staticKind = ({
  render,
  defaultTagName = 'button',
  kind,
}: Pick<UseButtonParams, 'render' | 'defaultTagName' | 'kind'>):
  | ButtonKind
  | undefined => {
  if (kind) {
    return kind;
  }
  if (!render) {
    return kindFromTag(defaultTagName);
  }
  if (isValidElement(render) && typeof render.type === 'string') {
    return kindFromTag(render.type);
  }
  return undefined;
};

/**
 * Button behavior for a root element a consumer may swap through `render`.
 * Use it through `useButtonRender`.
 *
 * - `button`: `type="button"` and the `disabled` attribute.
 * - `link`: keeps the link semantics (no `role`), and while disabled exposes
 *   `aria-disabled`, leaves the tab order and cancels the click, so the
 *   `href` is not followed.
 * - `custom`: `role="button"`, `tabIndex`, and Enter/Space activation.
 *
 * A component or a render function can mount anything, so its kind is read
 * from the mounted element and the props are corrected before paint. Until
 * then, including in server-rendered HTML, the root gets only what is safe on
 * both a button and a link: `type="button"`, and while disabled the `disabled`
 * attribute, `aria-disabled` and `tabIndex={-1}`.
 *
 * Only the click that goes through the given props is blocked while disabled.
 * Handlers set directly on the render element still run.
 */
export const useButton = ({
  disabled = false,
  focusableWhenDisabled = false,
  render,
  defaultTagName,
  kind: kindProp,
}: UseButtonParams = {}): UseButtonReturn => {
  const knownKind = staticKind({ render, defaultTagName, kind: kindProp });
  const [mountedKind, setMountedKind] = useState<ButtonKind>();
  const kind = knownKind ?? mountedKind;

  const ref = useCallback(
    (node: Element | null) => {
      if (node && !knownKind) {
        setMountedKind(kindFromTag(node.tagName));
      }
    },
    [knownKind],
  );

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

    if (!kind) {
      // `type` and `disabled` are ignored by an anchor, and keep a button from
      // submitting a form or being clicked before hydration.
      props.type = type ?? 'button';
      props.disabled = (disabled && !focusableWhenDisabled) || undefined;
      props['aria-disabled'] = disabled || undefined;
      props.tabIndex = disabled ? -1 : tabIndex;
      return { ...props, onKeyDown, onKeyUp };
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

  return { kind, getButtonProps, ref };
};
