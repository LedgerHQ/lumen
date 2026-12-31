import figma from '@figma/code-connect';
import {
  CheckmarkCircleFill,
  DeleteCircleFill,
  InformationFill,
  WarningFill,
} from '../../symbols';
import { Button } from '../Button';
import { Link } from '../Link';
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
      "import { Banner, BannerContent, BannerTitle, BannerDescription, BannerActions, Button, Link } from '@ledgerhq/lumen-ui-rnative'",
      "import { InformationFill, CheckmarkCircleFill, WarningFill, DeleteCircleFill } from '@ledgerhq/lumen-ui-rnative/symbols'",
    ],
    variant: { type: 'inline', 'show-title': true },
    props: {
      appearance: figma.enum('appearance', {
        gray: 'gray',
        accent: 'accent',
        red: 'red',
        green: 'green',
        yellow: 'yellow',
      }),
      icon: figma.boolean('show-icon', {
        true: figma.enum('appearance', {
          gray: InformationFill,
          accent: InformationFill,
          red: DeleteCircleFill,
          green: CheckmarkCircleFill,
          yellow: WarningFill,
        }),
        false: undefined,
      }),
      onClose: figma.boolean('show-close', {
        true: () => {},
        false: undefined,
      }),
      title: figma.string('title'),
      description: figma.boolean('show-description', {
        true: (
          <BannerDescription>{figma.string('description')}</BannerDescription>
        ),
        false: undefined,
      }),
      actions: figma.enum('action', {
        button: figma.boolean('show-primary-action', {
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
        link: figma.boolean('show-primary-action', {
          true: (
            <BannerActions>
              <Link appearance='base' size='sm' underline onPress={() => {}}>
                Label
              </Link>
            </BannerActions>
          ),
          false: undefined,
        }),
        none: undefined,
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
      "import { Banner, BannerContent, BannerDescription, BannerActions, Button, Link } from '@ledgerhq/lumen-ui-rnative'",
      "import { InformationFill, CheckmarkCircleFill, WarningFill, DeleteCircleFill } from '@ledgerhq/lumen-ui-rnative/symbols'",
    ],
    variant: { type: 'inline', 'show-title': false },
    props: {
      appearance: figma.enum('appearance', {
        gray: 'gray',
        accent: 'accent',
        red: 'red',
        green: 'green',
        yellow: 'yellow',
      }),
      icon: figma.boolean('show-icon', {
        true: figma.enum('appearance', {
          gray: InformationFill,
          accent: InformationFill,
          red: DeleteCircleFill,
          green: CheckmarkCircleFill,
          yellow: WarningFill,
        }),
        false: undefined,
      }),
      onClose: figma.boolean('show-close', {
        true: () => {},
        false: undefined,
      }),
      description: figma.boolean('show-description', {
        true: (
          <BannerDescription>{figma.string('description')}</BannerDescription>
        ),
        false: undefined,
      }),
      actions: figma.enum('action', {
        button: figma.boolean('show-primary-action', {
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
        link: figma.boolean('show-primary-action', {
          true: (
            <BannerActions>
              <Link appearance='base' size='sm' underline onPress={() => {}}>
                Label
              </Link>
            </BannerActions>
          ),
          false: undefined,
        }),
        none: undefined,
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

figma.connect(
  Banner,
  'https://www.figma.com/design/JxaLVMTWirCpU0rsbZ30k7?node-id=129%3A201',
  {
    imports: [
      "import { Banner, BannerContent, BannerDescription, BannerActions, Button, Link } from '@ledgerhq/lumen-ui-rnative'",
      "import { InformationFill, CheckmarkCircleFill, WarningFill, DeleteCircleFill } from '@ledgerhq/lumen-ui-rnative/symbols'",
    ],
    variant: { type: 'bar' },
    props: {
      appearance: figma.enum('appearance', {
        gray: 'gray',
        accent: 'accent',
        red: 'red',
        green: 'green',
        yellow: 'yellow',
      }),
      icon: figma.boolean('show-icon', {
        true: figma.enum('appearance', {
          gray: InformationFill,
          accent: InformationFill,
          red: DeleteCircleFill,
          green: CheckmarkCircleFill,
          yellow: WarningFill,
        }),
        false: undefined,
      }),
      onClose: figma.boolean('show-close', {
        true: () => {},
        false: undefined,
      }),
      description: figma.boolean('show-description', {
        true: (
          <BannerDescription>{figma.string('description')}</BannerDescription>
        ),
        false: undefined,
      }),
      actions: figma.enum('action', {
        button: (
          <BannerActions>
            <Button appearance='base' size='sm' onPress={() => {}}>
              Label
            </Button>
          </BannerActions>
        ),
        link: (
          <BannerActions>
            <Link appearance='base' size='sm' underline onPress={() => {}}>
              Label
            </Link>
          </BannerActions>
        ),
        none: undefined,
      }),
    },
    example: (props) => (
      <Banner
        layout='global'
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
