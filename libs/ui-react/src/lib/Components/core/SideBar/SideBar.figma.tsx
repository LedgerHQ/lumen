import figma from '@figma/code-connect';
import {
  Home,
  HomeFill,
  Wallet,
  SettingsAlt,
  SettingsAlt2,
} from '../../symbols';
import { Divider } from '../Divider';
import {
  SideBar,
  SideBarHeader,
  SideBarLeading,
  SideBarTrailing,
  SideBarCollapseToggle,
} from './SideBar';
import { SideBarItem } from './SideBarItem';
import {
  SideBarSection,
  SideBarSectionContent,
  SideBarSectionHeader,
  SideBarSectionTitle,
} from './SideBarSection/SideBarSection';
import { SideBarSubMenu } from './SideBarSubMenu';

figma.connect(
  SideBar,
  'https://www.figma.com/design/JxaLVMTWirCpU0rsbZ30k7/2.-Components-Library?node-id=23367-121648',
  {
    imports: [
      "import { SideBar, SideBarLeading, SideBarTrailing, SideBarItem, SideBarCollapseToggle } from '@ledgerhq/lumen-ui-react'",
      "import { Home, HomeFill, Wallet, SettingsAlt, SettingsAlt2 } from '@ledgerhq/lumen-ui-react/symbols'",
    ],
    props: {
      appearance: figma.enum('density', {
        compact: true,
        expanded: false,
      }),
    },

    example: (props) => (
      <SideBar collapsed={props.appearance} active='home'>
        <SideBarLeading>
          <SideBarItem
            value='home'
            icon={Home}
            activeIcon={HomeFill}
            label='Home'
          />
          <SideBarItem
            value='wallet'
            icon={Wallet}
            activeIcon={Wallet}
            label='Wallet'
          />
        </SideBarLeading>
        <SideBarTrailing>
          <SideBarItem
            value='settings'
            icon={SettingsAlt}
            activeIcon={SettingsAlt2}
            label='Settings'
          />
          <SideBarCollapseToggle />
        </SideBarTrailing>
      </SideBar>
    ),
  },
);

figma.connect(
  SideBar,
  'https://www.figma.com/design/JxaLVMTWirCpU0rsbZ30k7/2.-Components-Library?node-id=24549-3254',
  {
    imports: [
      "import { SideBar, SideBarHeader, SideBarLeading, SideBarItem, SideBarSubMenu, SideBarSection, SideBarSectionHeader, SideBarSectionTitle, SideBarSectionContent, Divider } from '@ledgerhq/lumen-ui-react'",
    ],
    example: () => (
      <SideBar
        appearance='transparent'
        width={256}
        density='compact'
        defaultExpanded={['recents']}
        aria-label='Documentation'
      >
        <SideBarHeader>
          <Divider />
        </SideBarHeader>
        <SideBarLeading>
          <SideBarSection value='recents'>
            <SideBarSectionHeader>
              <SideBarSectionTitle>Recents</SideBarSectionTitle>
            </SideBarSectionHeader>
            <SideBarSectionContent>
              <SideBarItem value='getting-started' label='Getting started'>
                <SideBarSubMenu>
                  <SideBarItem value='install' label='Install' />
                </SideBarSubMenu>
              </SideBarItem>
            </SideBarSectionContent>
          </SideBarSection>
        </SideBarLeading>
      </SideBar>
    ),
  },
);
