import figma from '@figma/code-connect';
import { Slider } from './Slider';

const url =
  'https://www.figma.com/design/JxaLVMTWirCpU0rsbZ30k7?node-id=19742-581';

// The title and the value text are composed around the Slider, not props of it.
figma.connect(Slider, url, {
  imports: ["import { Slider } from '@ledgerhq/lumen-ui-rnative'"],
  props: {
    title: figma.string('title'),
    slider: figma.nestedProps('.slider', {
      marks: figma.boolean('show-steps', { true: true, false: undefined }),
      valueLabelDisplay: figma.boolean('show-tooltip', {
        true: 'auto',
        false: undefined,
      }),
      disabled: figma.enum('state', { disabled: true }),
    }),
  },
  example: (props) => (
    <Slider
      accessibilityLabel={props.title}
      defaultValue={50}
      marks={props.slider.marks}
      valueLabelDisplay={props.slider.valueLabelDisplay}
      disabled={props.slider.disabled}
      onValueChange={(_value: number) => {}}
    />
  ),
});
