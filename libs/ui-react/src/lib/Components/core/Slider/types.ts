import type { SliderMark } from '@ledgerhq/lumen-utils-shared';
import type { ComponentPropsWithRef } from 'react';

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
   * Called on every change while the user drags or presses a key.
   * Keep it cheap: use it to update UI.
   */
  onLiveChange?: (value: number) => void;
  /**
   * Called once when the user releases the thumb, presses a key, or assistive technology sets
   * the value, and only if the value changed. Use it for API calls, saving, or analytics.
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
   * Shows the value in a tooltip above the thumb while it is hovered, dragged, or focused with the keyboard.
   * @default 'off'
   */
  valueLabelDisplay?: 'auto' | 'off';
  /**
   * Formats the value for the tooltip and for screen readers (`aria-valuetext`).
   */
  valueLabelFormat?: (value: number) => string;
  /**
   * Whether the slider is disabled.
   * @default false
   */
  disabled?: boolean;
  /**
   * The name submitted with the form.
   */
  name?: string;
  /**
   * Additional custom CSS classes to apply to the root. Use it for layout only.
   */
  className?: string;
} & Omit<
  ComponentPropsWithRef<'input'>,
  | 'value'
  | 'defaultValue'
  | 'onChange'
  | 'min'
  | 'max'
  | 'step'
  | 'disabled'
  | 'name'
  | 'type'
  | 'size'
  | 'children'
  | 'className'
  | 'style'
  | 'dir'
>;
