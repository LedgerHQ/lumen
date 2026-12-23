import figma from '@figma/code-connect';
import { Breadcrumb, BreadcrumbItem } from './Breadcrumb';

figma.connect(
  Breadcrumb,
  'https://www.figma.com/design/JxaLVMTWirCpU0rsbZ30k7?node-id=23359-119881',
  {
    imports: [
      "import { Breadcrumb, BreadcrumbItem } from '@ledgerhq/lumen-ui-react'",
    ],
    example: () => (
      <Breadcrumb>
        <BreadcrumbItem href='/'>Label</BreadcrumbItem>
        <BreadcrumbItem href='/label'>Label</BreadcrumbItem>
        <BreadcrumbItem>Label</BreadcrumbItem>
      </Breadcrumb>
    ),
  },
);
