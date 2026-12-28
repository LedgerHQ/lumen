import figma from '@figma/code-connect';
import {
  CheckmarkCircleFill,
  DeleteCircleFill,
  InformationFill,
  WarningFill,
} from '../../symbols';
import { Button } from '../Button';
import {
  Banner,
  BannerActions,
  BannerContent,
  BannerDescription,
  BannerTitle,
} from './Banner';

figma.connect(
  Banner,
  'https://www.figma.com/design/JxaLVMTWirCpU0rsbZ30k7?node-id=129%3A201',
  {
    imports: [
      "import { Banner, BannerContent, BannerTitle, BannerDescription, BannerActions, Button } from '@ledgerhq/lumen-ui-rnative'",
      "import { InformationFill, CheckmarkCircleFill, WarningFill, DeleteCircleFill } from '@ledgerhq/lumen-ui-rnative/symbols'",
    ],
    variant: { 'show-title': true },
    props: {
      appearance: figma.enum('appearance', {
        info: 'gray',
        success: 'green',
        warning: 'yellow',
        error: 'red',
      }),
      icon: figma.enum('appearance', {
        info: InformationFill,
        success: CheckmarkCircleFill,
        warning: WarningFill,
        error: DeleteCircleFill,
      }),
      title: figma.string('title'),
      description: figma.boolean('show-description', {
        true: (
          <BannerDescription>{figma.string('description')}</BannerDescription>
        ),
        false: undefined,
      }),
      actions: figma.boolean('show-actions', {
        true: figma.boolean('show-secondary-action', {
          true: (
            <BannerActions>
              <Button appearance='transparent' size='sm' onPress={() => {}}>
                Primary Action
              </Button>
              <Button appearance='no-background' size='sm' onPress={() => {}}>
                Secondary Action
              </Button>
            </BannerActions>
          ),
          false: (
            <BannerActions>
              <Button appearance='transparent' size='sm' onPress={() => {}}>
                Primary Action
              </Button>
            </BannerActions>
          ),
        }),
        false: undefined,
      }),
      onClose: figma.boolean('show-close', {
        true: () => {},
        false: undefined,
      }),
    },
    example: (props) => (
      <Banner
        appearance={props.appearance}
        icon={props.icon}
        onClose={props.onClose}
        closeAriaLabel='Close banner'
      >
        <BannerContent>
          <BannerTitle>{props.title}</BannerTitle>
          {props.description}
          {props.actions}
        </BannerContent>
      </Banner>
    ),
  },
);

figma.connect(
  Banner,
  'https://www.figma.com/design/JxaLVMTWirCpU0rsbZ30k7?node-id=129%3A201',
  {
    imports: [
      "import { Banner, BannerContent, BannerDescription, BannerActions, Button } from '@ledgerhq/lumen-ui-rnative'",
      "import { InformationFill, CheckmarkCircleFill, WarningFill, DeleteCircleFill } from '@ledgerhq/lumen-ui-rnative/symbols'",
    ],
    variant: { 'show-title': false },
    props: {
      appearance: figma.enum('appearance', {
        info: 'gray',
        success: 'green',
        warning: 'yellow',
        error: 'red',
      }),
      icon: figma.enum('appearance', {
        info: InformationFill,
        success: CheckmarkCircleFill,
        warning: WarningFill,
        error: DeleteCircleFill,
      }),
      description: figma.boolean('show-description', {
        true: (
          <BannerDescription>{figma.string('description')}</BannerDescription>
        ),
        false: undefined,
      }),
      actions: figma.boolean('show-actions', {
        true: figma.boolean('show-secondary-action', {
          true: (
            <BannerActions>
              <Button appearance='transparent' size='sm' onPress={() => {}}>
                Primary Action
              </Button>
              <Button appearance='no-background' size='sm' onPress={() => {}}>
                Secondary Action
              </Button>
            </BannerActions>
          ),
          false: (
            <BannerActions>
              <Button appearance='transparent' size='sm' onPress={() => {}}>
                Primary Action
              </Button>
            </BannerActions>
          ),
        }),
        false: undefined,
      }),
      onClose: figma.boolean('show-close', {
        true: () => {},
        false: undefined,
      }),
    },
    example: (props) => (
      <Banner
        appearance={props.appearance}
        icon={props.icon}
        onClose={props.onClose}
        closeAriaLabel='Close banner'
      >
        <BannerContent>
          {props.description}
          {props.actions}
        </BannerContent>
      </Banner>
    ),
  },
);
