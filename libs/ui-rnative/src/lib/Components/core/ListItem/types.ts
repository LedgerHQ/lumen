import type { Density, Priority } from '@ledgerhq/lumen-utils-shared';
import type {
  StyledPressableProps,
  StyledTextProps,
  StyledViewProps,
} from '../../../../styles';
import type { ButtonRenderState } from '../../../utils/useButtonRender';
import type { RenderProp } from '../../../utils/useRender';

/**
 * Props for the ListItem root component
 */
export type ListItemProps = {
  /**
   * The content of the list item (ListItemLeading, ListItemTrailing)
   */
  children: React.ReactNode;
  /**
   * The density of the list item.
   * @default 'expanded'
   */
  density?: Density;
  /**
   * The parts which are protected from shrinking and truncation when horizontal space is limited.
   * @default 'end'
   */
  priority?: Priority;
  /**
   * Whether the list item is disabled.
   */
  disabled?: boolean;
  /**
   * Whether the list item is in an active/selected state.
   * @default false
   */
  active?: boolean;
  /**
   * Callback function when the list item is pressed.
   */
  onPress?: StyledPressableProps['onPress'];
  /**
   * Callback function when the list item is long pressed.
   */
  onLongPress?: StyledPressableProps['onLongPress'];
  /**
   * Replaces the pressable root element. Passing it makes the list item
   * interactive even without `onPress`.
   */
  render?: RenderProp<
    ButtonRenderState<{ active: boolean }>,
    StyledPressableProps
  >;
} & Omit<StyledViewProps, 'disabled' | 'children'>;

/**
 * Props for the ListItemLeading component
 */
export type ListItemLeadingProps = {
  /**
   * The content of the leading area (visual element + ListItemContent)
   */
  children: React.ReactNode;
} & Omit<StyledViewProps, 'children'>;

/**
 * Props for the ListItemContent component
 */
export type ListItemContentProps = {
  /**
   * The content (ListItemTitle, ListItemDescription)
   */
  children: React.ReactNode;
} & Omit<StyledViewProps, 'children'>;

/**
 * Props for the ListItemContentRow component
 */
export type ListItemContentRowProps = {
  /**
   * The row content (ListItemTitle or ListItemDescription alongside inline elements like Tag)
   */
  children: React.ReactNode;
} & Omit<StyledViewProps, 'children'>;

/**
 * Props for the ListItemTitle component
 */
export type ListItemTitleProps = {
  /**
   * The title text or custom content
   */
  children: React.ReactNode;
} & Omit<StyledTextProps, 'children'>;

/**
 * Props for the ListItemDescription component
 */
export type ListItemDescriptionProps = {
  /**
   * The description text or custom content
   */
  children: React.ReactNode;
} & Omit<StyledTextProps, 'children'>;

/**
 * Props for the ListItemTrailing component
 */
export type ListItemTrailingProps = {
  /**
   * The trailing content (icons, switches, values, etc.)
   */
  children: React.ReactNode;
} & Omit<StyledViewProps, 'children'>;
