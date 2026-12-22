import type { ComponentPropsWithRef, ReactNode, RefObject } from 'react';

export type UseScrollSpyOptions = {
  /**
   * Ids of the tracked sections, in any order: they are measured in document
   * order.
   */
  ids: string[];
  /**
   * The active section, when you own that state. Setting an id the hook did
   * not report scrolls to that section.
   */
  activeId?: string;
  /**
   * Height in px of a fixed header covering the top of the scroll container.
   * Adds to each section's `scroll-margin-top`.
   * @default 0
   */
  offset?: number;
  /**
   * The element that scrolls the sections. Defaults to the viewport.
   */
  scrollContainerRef?: RefObject<HTMLElement | null>;
  /**
   * Called when the active section changes, from scrolling or navigation.
   */
  onActiveIdChange?: (id: string) => void;
};

export type UseScrollSpyResult = {
  /**
   * The id of the section currently active.
   */
  activeId: string | undefined;
  /**
   * Scrolls to the section with this id. Returns false when no such element exists.
   */
  scrollTo: (id: string) => boolean;
};

export type TableOfContentsContextValue = {
  /**
   * The id of the section currently marked active.
   */
  value: string | undefined;
  /**
   * Scrolls to the section with this id.
   */
  navigate: (id: string) => boolean;
  /**
   * Registers a link's section id, in render order. Returns the unregister function.
   */
  register: (id: string) => () => void;
  /**
   * The id given to TableOfContentsTitle, which labels the nav.
   */
  titleId: string;
  /**
   * Marks the title as mounted, so the nav points to it. Returns the cleanup.
   */
  registerTitle: () => () => void;
};

export type TableOfContentsProps = {
  /**
   * The id of the active section. When provided, the component becomes controlled.
   * Scroll tracking still runs and reports changes through `onValueChange`, and
   * setting an id it did not report scrolls to that section.
   */
  value?: string;
  /**
   * Called when the active section changes, from scrolling or a click.
   */
  onValueChange?: (value: string) => void;
  /**
   * Height in px of a fixed header covering the top of the scroll container.
   * Moves both the line a section activates at and where a click lands it, and
   * adds to each section's `scroll-margin-top`.
   * @default 0
   */
  offset?: number;
  /**
   * The element that scrolls the sections. Defaults to the viewport.
   */
  scrollContainerRef?: RefObject<HTMLElement | null>;
  /**
   * Replace the current history entry with the clicked section's hash, instead
   * of adding one, so the back button leaves the page rather than returning to
   * the previous section.
   * @default false
   */
  replaceHash?: boolean;
  /**
   * The title and list of the table of contents.
   */
  children: ReactNode;
} & Omit<ComponentPropsWithRef<'nav'>, 'children'>;

export type TableOfContentsTitleProps = {
  /**
   * The title text, e.g. "On this page".
   */
  children: ReactNode;
} & Omit<ComponentPropsWithRef<'p'>, 'children' | 'id'>;

export type TableOfContentsListProps = {
  /**
   * The TableOfContentsItem elements, in document order.
   */
  children: ReactNode;
} & Omit<ComponentPropsWithRef<'ul'>, 'children'>;

export type TableOfContentsItemProps = {
  /**
   * The id of the section this item links to.
   */
  value: string;
  /**
   * The nesting depth of the section, which sets the indent.
   * @default 1
   */
  level?: 1 | 2 | 3;
  /**
   * The link label.
   */
  children: ReactNode;
} & Omit<ComponentPropsWithRef<'a'>, 'children' | 'href'>;
