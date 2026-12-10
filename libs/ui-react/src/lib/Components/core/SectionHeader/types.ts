import type { ComponentPropsWithRef, ReactNode } from 'react';

export type SectionHeaderAppearance = 'no-background' | 'plain';

export type SectionHeaderProps = {
  /**
   * The visual style of the section header container.
   * @default 'no-background'
   */
  appearance?: SectionHeaderAppearance;
  /**
   * The children of the section header, typically SectionHeaderLeading and SectionHeaderTitle.
   */
  children?: ReactNode;
} & Omit<ComponentPropsWithRef<'div'>, 'children'>;

export type SectionHeaderLeadingProps = {
  /**
   * Optional leading content such as an icon.
   */
  children?: ReactNode;
} & Omit<ComponentPropsWithRef<'span'>, 'children'>;

export type SectionHeaderTitleProps = {
  /**
   * The label text of the section header.
   */
  children: string;
} & Omit<ComponentPropsWithRef<'span'>, 'children'>;
