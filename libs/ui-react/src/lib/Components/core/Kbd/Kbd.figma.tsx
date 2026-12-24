import figma from '@figma/code-connect';
import { Kbd } from './Kbd';
import type { KbdProps } from './types';

figma.connect(
  Kbd,
  'https://www.figma.com/design/JxaLVMTWirCpU0rsbZ30k7?node-id=24826-124389',
  {
    imports: ["import { Kbd } from '@ledgerhq/lumen-ui-react'"],
    props: {
      keys: figma.enum('content', {
        search: ['mod', 'k'],
        copy: ['mod', 'c'],
        paste: ['mod', 'v'],
        cut: ['mod', 'x'],
        undo: ['mod', 'z'],
        redo: { mac: ['mod', 'shift', 'z'], other: ['mod', 'y'] },
        'select-all': ['mod', 'a'],
        save: ['mod', 's'],
        find: ['mod', 'f'],
        new: ['mod', 'n'],
        open: ['mod', 'o'],
        print: ['mod', 'p'],
        duplicate: ['mod', 'd'],
        bold: ['mod', 'b'],
        italic: ['mod', 'i'],
        underline: ['mod', 'u'],
        close: ['mod', 'w'],
        refresh: ['mod', 'r'],
        quit: { mac: ['mod', 'q'], other: ['alt', 'f4'] },
        delete: { mac: 'backspace', other: 'delete' },
        enter: 'enter',
        escape: 'escape',
        tab: 'tab',
      }),
      size: figma.enum('size', {
        md: 'md',
        sm: 'sm',
      }),
    },
    example: (props: Pick<KbdProps, 'size'> & { keys: any }) => (
      <Kbd keys={props.keys} size={props.size} />
    ),
  },
);
