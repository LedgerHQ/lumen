import figma from '@figma/code-connect';
import {
  CheckmarkCircleFill,
  DeleteCircleFill,
  InformationFill,
  WarningFill,
} from '../../symbols';

import { Button } from '../Button/Button';
import { Link } from '../Link/Link';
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
      "import { Banner, BannerContent, BannerTitle, BannerDescription, BannerActions, Button } from '@ledgerhq/lumen-ui-react'",
      "import { InformationFill, CheckmarkCircleFill, WarningFill, DeleteCircleFill } from '@ledgerhq/lumen-ui-react/symbols'",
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
      actions: figma.boolean('show-actions', {
        true: figma.boolean('show-secondary-action', {
          true: (
            <BannerActions>
              <Button appearance='transparent' size='sm' onClick={() => {}}>
                Primary Action
              </Button>
              <Button appearance='no-background' size='sm' onClick={() => {}}>
                Secondary Action
              </Button>
            </BannerActions>
          ),
          false: (
            <BannerActions>
              <Button appearance='transparent' size='sm' onClick={() => {}}>
                Primary Action
              </Button>
            </BannerActions>
          ),
        }),
        false: undefined,
      }),
    },
    example: (props) => (
      <Banner
        appearance={props.appearance}
        icon={props.icon}
        onClose={props.onClose}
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
      "import { Banner, BannerContent, BannerDescription, BannerActions, Button } from '@ledgerhq/lumen-ui-react'",
      "import { InformationFill, CheckmarkCircleFill, WarningFill, DeleteCircleFill } from '@ledgerhq/lumen-ui-react/symbols'",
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
      actions: figma.boolean('show-actions', {
        true: figma.boolean('show-secondary-action', {
          true: (
            <BannerActions>
              <Button appearance='transparent' size='sm' onClick={() => {}}>
                Primary Action
              </Button>
              <Button appearance='no-background' size='sm' onClick={() => {}}>
                Secondary Action
              </Button>
            </BannerActions>
          ),
          false: (
            <BannerActions>
              <Button appearance='transparent' size='sm' onClick={() => {}}>
                Primary Action
              </Button>
            </BannerActions>
          ),
        }),
        false: undefined,
      }),
    },
    example: (props) => (
      <Banner
        appearance={props.appearance}
        icon={props.icon}
        onClose={props.onClose}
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
      "import { Banner, BannerContent, BannerDescription, BannerActions, Link } from '@ledgerhq/lumen-ui-react'",
      "import { InformationFill, CheckmarkCircleFill, WarningFill, DeleteCircleFill } from '@ledgerhq/lumen-ui-react/symbols'",
    ],
    variant: { type: 'bar', size: 'sm' },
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
      actions: figma.boolean('show-actions', {
        true: (
          <BannerActions>
            <Link href='#' appearance='base' size='sm' underline>
              Label
            </Link>
          </BannerActions>
        ),
        false: undefined,
      }),
    },
    example: (props) => (
      <Banner
        layout='global'
        appearance={props.appearance}
        icon={props.icon}
        onClose={props.onClose}
        aria-label='Announcement'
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
      "import { Banner, BannerContent, BannerDescription, BannerActions, Button } from '@ledgerhq/lumen-ui-react'",
      "import { InformationFill, CheckmarkCircleFill, WarningFill, DeleteCircleFill } from '@ledgerhq/lumen-ui-react/symbols'",
    ],
    variant: { type: 'bar', size: 'md' },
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
          <BannerDescription className='body-1'>
            {figma.string('description')}
          </BannerDescription>
        ),
        false: undefined,
      }),
      actions: figma.boolean('show-actions', {
        true: (
          <BannerActions>
            <Button appearance='base' size='md' onClick={() => {}}>
              Label
            </Button>
          </BannerActions>
        ),
        false: undefined,
      }),
    },
    example: (props) => (
      <Banner
        layout='global'
        appearance={props.appearance}
        icon={props.icon}
        onClose={props.onClose}
        aria-label='Announcement'
      >
        <BannerContent>
          {props.description}
          {props.actions}
        </BannerContent>
      </Banner>
    ),
  },
);
