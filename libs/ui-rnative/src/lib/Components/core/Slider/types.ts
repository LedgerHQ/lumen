import type { SliderMark } from '@ledgerhq/lumen-utils-shared';
import type { StyledViewProps } from '../../../../styles';

export type { SliderMark };

export type SliderProps = {
  /**
   * The controlled value. Update it from `onLiveChange` so the thumb follows the drag.
   */
  value?: number;
  /**
   * The initial value (uncontrolled). Defaults to `min`, or to the first mark when `step` is `null`.
   */
  defaultValue?: number;
  /**
   * Called on every change while the user drags or adjusts the value.
   * Keep it cheap: use it to update UI.
   */
  onLiveChange?: (value: number) => void;
  /**
   * Called once when the user releases the thumb or adjusts the value with an accessibility action,
   * and only if the value changed. Use it for API calls, saving, or analytics.
   */
  onValueChange?: (value: number) => void;
  /**
   * The minimum value.
   * @default 0
   */
  min?: number;
  /**
   * The maximum value.
   * @default 100
   */
  max?: number;
  /**
   * The interval between values. Pass `null` to only allow the values of `marks`.
   * @default 1
   */
  step?: number | null;
  /**
   * The marks shown on the track. `true` puts a mark on every step.
   * @default false
   */
  marks?: boolean | SliderMark[];
  /**
   * Shows the value in a tooltip above the thumb while it is pressed, and until it lands after a tap.
   * @default 'off'
   */
  valueLabelDisplay?: 'auto' | 'off';
  /**
   * Formats the value for the tooltip and for screen readers.
   */
  valueLabelFormat?: (value: number) => string;
  /**
   * Whether the slider is disabled.
   * @default false
   */
  disabled?: boolean;
} & Omit<StyledViewProps, 'children'>;

export type SliderTooltipProps = {
  /**
   * The text shown in the bubble.
   */
  label: string;
};
