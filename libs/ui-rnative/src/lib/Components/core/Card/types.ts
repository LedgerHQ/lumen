import type { ReactNode } from 'react';
import type { GestureResponderEvent } from 'react-native';
import type {
  StyledPressableProps,
  StyledTextProps,
  StyledViewProps,
} from '../../../../styles';
import type { WithRenderProp } from '../../../utils/useRender';

export type CardType = 'interactive' | 'expandable' | 'info';

export type CardContextValue = {
  cardPressable: boolean;
  headerPressable: boolean;
  footerExpanded: boolean;
  disabled: boolean;
  onHeaderPress?: (event: GestureResponderEvent) => void;
};

export type CardContentAlignContextValue = {
  align?: 'left' | 'right';
};

export type CardRenderState = {
  disabled: boolean;
};

export type CardProps = {
  /**
   * The interaction mode of the card.
   * - `'interactive'` (default): whole card is pressable with pressed states.
   * - `'expandable'`: only the header is pressable, toggles footer visibility.
   * - `'info'`: data-display only, no built-in press handling.
   * @default 'interactive'
   */
  type?: CardType;
  /**
   * Whether the card footer is expanded (visible).
   * Only relevant when `type="expandable"`.
   * When `false`, CardFooter is hidden.
   */
  expanded?: boolean;
  /**
   * Whether the card shows a selection outline.
   * @default false
   */
  outlined?: boolean;
  /**
   * Whether the card is disabled.
   * @default false
   */
  disabled?: boolean;
  /**
   * Callback function when the card is pressed.
   * For `type="interactive"`, the whole card responds.
   * For `type="expandable"`, the header responds.
   */
  onPress?: (event: GestureResponderEvent) => void;
  /**
   * The card content (CardHeader, CardFooter, etc.).
   */
  children: ReactNode;
  /**
   * Replaces the root element. With `type="interactive"`, passing it makes the
   * whole card pressable even without `onPress`.
   */
  render?: WithRenderProp<CardRenderState, StyledPressableProps>['render'];
} & Omit<StyledViewProps, 'onPress' | 'disabled' | 'children'>;

export type CardHeaderProps = {
  /**
   * The header content (CardLeading, CardTrailing).
   */
  children: ReactNode;
} & Omit<StyledViewProps, 'children'>;

export type CardLeadingProps = {
  /**
   * The leading content (icon + CardContent).
   */
  children: ReactNode;
} & Omit<StyledViewProps, 'children'>;

export type CardContentProps = {
  /**
   * The content (CardContentTitle, CardContentDescription).
   */
  children: ReactNode;
} & Omit<StyledViewProps, 'children'>;

export type CardContentTitleProps = {
  /**
   * The title text or custom inline content.
   */
  children: ReactNode;
  /**
   * Maximum number of lines before the text is cut with an ellipsis.
   * `0` means no limit: the text wraps fully. Only applies to text children.
   * @default 1
   */
  numberOfLines?: number;
} & Omit<StyledTextProps, 'children'>;

export type CardContentDescriptionProps = {
  /**
   * The description text or custom inline content.
   */
  children: ReactNode;
  /**
   * Maximum number of lines before the text is cut with an ellipsis.
   * `0` means no limit: the text wraps fully. Only applies to text children.
   * @default 1
   */
  numberOfLines?: number;
} & Omit<StyledTextProps, 'children'>;

export type CardContentRowProps = {
  /**
   * The row content (CardContentTitle or CardContentDescription
   * alongside additional elements like Tag).
   */
  children: ReactNode;
} & Omit<StyledViewProps, 'children'>;

export type CardTrailingProps = {
  /**
   * The trailing content (Button, Tag, CardContent, etc.).
   */
  children: ReactNode;
} & Omit<StyledViewProps, 'children'>;

export type CardFooterAppearance = 'plain' | 'no-background';

export type CardFooterProps = {
  /**
   * The visual appearance of the footer background.
   * @default 'plain'
   */
  appearance?: CardFooterAppearance;
  /**
   * The footer content (DescriptionList, Button, etc.).
   */
  children: ReactNode;
} & Omit<StyledViewProps, 'children'>;

export type CardFooterActionsProps = {
  /**
   * The action buttons to display in a horizontal row.
   */
  children: ReactNode;
} & Omit<StyledViewProps, 'children'>;
