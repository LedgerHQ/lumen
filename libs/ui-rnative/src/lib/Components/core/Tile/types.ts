import type { ReactNode } from 'react';
import type {
  StyledPressableProps,
  StyledTextProps,
  StyledViewProps,
} from '../../../../styles';
import type { ButtonRenderState } from '../../../utils/useButtonRender';
import type { WithRenderProp } from '../../../utils/useRender';

export type TileContextValue = {
  disabled: boolean;
};

export type TileProps = {
  /**
   * The visual style of the tile.
   * - `no-background`: Transparent background with pressed state
   * - `card`: Surface background with pressed state
   * @default 'no-background'
   */
  appearance?: 'no-background' | 'card';
  /**
   * Whether the tile is disabled.
   * When disabled, the tile will not respond to press events and will appear dimmed.
   * @default false
   */
  disabled?: boolean;
  /**
   * Whether the tile content should be centered vertically.
   * Useful when the tile has a fixed height and you want the content centered.
   * @default false
   */
  centered?: boolean;
  /**
   * Callback function when the tile is pressed.
   */
  onPress?: StyledPressableProps['onPress'];
  /**
   * Callback function when the tile is long pressed.
   * Can be used to perform secondary actions.
   */
  onLongPress?: StyledPressableProps['onLongPress'];
  /**
   * The children to display inside the tile.
   */
  children: ReactNode;
} & WithRenderProp<ButtonRenderState, StyledPressableProps> &
  Omit<StyledPressableProps, 'onPress' | 'onLongPress' | 'disabled'>;

export type TileContentProps = {
  /**
   * The children to display inside the tile content area.
   * Typically contains TileTitle and TileDescription.
   */
  children: ReactNode;
} & StyledViewProps;

export type TileTitleProps = {
  /**
   * The title text to display.
   */
  children: ReactNode;
  /**
   * Maximum number of lines before the text is cut with an ellipsis.
   * `0` or an explicit `undefined` means no limit: the text wraps fully.
   * Only applies to text children.
   * @default 1
   */
  numberOfLines?: number;
} & StyledTextProps;

export type TileDescriptionProps = {
  /**
   * The description text to display.
   */
  children: ReactNode;
  /**
   * Maximum number of lines before the text is cut with an ellipsis.
   * `0` or an explicit `undefined` means no limit: the text wraps fully.
   * Only applies to text children.
   * @default 1
   */
  numberOfLines?: number;
} & StyledTextProps;

export type TileTrailingContentProps = {
  /**
   * The trailing content to display after title and description.
   * Typically contains Tags, custom labels, or other supplementary information.
   */
  children: ReactNode;
} & StyledViewProps;
