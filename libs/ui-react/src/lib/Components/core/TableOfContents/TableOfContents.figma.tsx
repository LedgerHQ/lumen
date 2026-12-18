import figma from '@figma/code-connect';
import {
  TableOfContents,
  TableOfContentsItem,
  TableOfContentsList,
  TableOfContentsTitle,
} from './TableOfContents';

figma.connect(
  TableOfContents,
  'https://www.figma.com/design/JxaLVMTWirCpU0rsbZ30k7/2.-Components-Library?node-id=25122-203',
  {
    imports: [
      "import { TableOfContents, TableOfContentsTitle, TableOfContentsList, TableOfContentsItem } from '@ledgerhq/lumen-ui-react'",
    ],
    example: () => (
      <TableOfContents>
        <TableOfContentsTitle>On this page</TableOfContentsTitle>
        <TableOfContentsList>
          <TableOfContentsItem value='overview'>Overview</TableOfContentsItem>
          <TableOfContentsItem value='setup'>Setup</TableOfContentsItem>
          <TableOfContentsItem value='setup-pin' level={2}>
            Choose a PIN
          </TableOfContentsItem>
          <TableOfContentsItem value='setup-pin-reset' level={3}>
            Reset your PIN
          </TableOfContentsItem>
        </TableOfContentsList>
      </TableOfContents>
    ),
  },
);
