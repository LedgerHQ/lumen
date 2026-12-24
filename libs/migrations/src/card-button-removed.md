---
changes:
  - change: removed
    surface: export
    ref: '@ledgerhq/lumen-ui-react#CardButton'
    signal: loud
    detect:
      - { pattern: '(import|export)\s[^;''"]*\bCardButton(Props)?\b[^;''"]*from\s*[''"]@ledgerhq/lumen-ui-react[''"]' }
  - change: removed
    surface: export
    ref: '@ledgerhq/lumen-ui-react#CardButtonProps'
    signal: loud
  - change: removed
    surface: export
    ref: '@ledgerhq/lumen-ui-rnative#CardButton'
    signal: loud
    detect:
      - { pattern: '(import|export)\s[^;''"]*\bCardButton(Props)?\b[^;''"]*from\s*[''"]@ledgerhq/lumen-ui-rnative[''"]' }
  - change: removed
    surface: export
    ref: '@ledgerhq/lumen-ui-rnative#CardButtonProps'
    signal: loud
---

## Before → after

```tsx before
import { CardButton } from '@ledgerhq/lumen-ui-react';
import { Settings } from '@ledgerhq/lumen-ui-react/symbols';

<CardButton
  icon={Settings}
  title='Settings'
  description='Manage your preferences'
  onClick={openSettings}
/>;
```

```tsx after
import {
  Card,
  CardContent,
  CardContentDescription,
  CardContentTitle,
  CardHeader,
  CardLeading,
  CardTrailing,
} from '@ledgerhq/lumen-ui-react';
import { ChevronRight, Settings } from '@ledgerhq/lumen-ui-react/symbols';

<Card onClick={openSettings}>
  <CardHeader>
    <CardLeading>
      <Settings size={24} />
      <CardContent>
        <CardContentTitle>Settings</CardContentTitle>
        <CardContentDescription numberOfLines={2}>
          Manage your preferences
        </CardContentDescription>
      </CardContent>
    </CardLeading>
    <CardTrailing>
      <ChevronRight size={24} className='text-muted' />
    </CardTrailing>
  </CardHeader>
</Card>;
```

React Native:

```tsx before
import { CardButton } from '@ledgerhq/lumen-ui-rnative';

<CardButton icon={Settings} title='Settings' onPress={openSettings} />;
```

```tsx after
import {
  Card,
  CardContent,
  CardContentTitle,
  CardHeader,
  CardLeading,
  CardTrailing,
} from '@ledgerhq/lumen-ui-rnative';
import { ChevronRight, Settings } from '@ledgerhq/lumen-ui-rnative/symbols';

<Card onPress={openSettings}>
  <CardHeader>
    <CardLeading>
      <Settings size={24} />
      <CardContent>
        <CardContentTitle>Settings</CardContentTitle>
      </CardContent>
    </CardLeading>
    <CardTrailing>
      <ChevronRight size={24} lx={{ color: 'muted' }} />
    </CardTrailing>
  </CardHeader>
</Card>;
```

## Decide

`Card` is composed from parts, so map each `CardButton` prop:

- `title`: `CardContentTitle`.
- `description`: `CardContentDescription` with `numberOfLines={2}`. Drop it when
  there was no description.
- `icon`: render the element in `CardLeading`, before `CardContent`.
- Chevron: add `ChevronRight` in `CardTrailing`. With `hideChevron`, drop
  `CardTrailing`.
- `onClick` / `onPress`, `disabled`, `ref`, `className` / `lx`: move to `Card`.
  The `ref` now points to a `div` on web.
- `render`: move to `Card`. On web, keep a router link as `render={<Link />}`.
- `type='submit'` or `type='reset'`: a web `Card` is a `div`, so it doesn't
  submit a form. Use `render={<button type='submit' className='text-start' />}`.
- `appearance='outline'`: `Card` has no dashed style, and `outlined` marks a
  selection instead. Default: use a plain `Card`. Don't restyle it.
- Inherited `disabled`: `Card` doesn't read a parent's disabled state. If a
  `CardButton` sat inside a disabled component, pass `disabled` to the `Card`.
- No handler and no `render`: `Card` isn't pressable. A handler injected by a
  wrapper, such as a dialog trigger, still works.
- React Native, in a row: `CardButton` shared the width with its siblings. Add
  `lx={{ flex: 1 }}` to the `Card`.
- Tests that look for `card-button-content` or a `button` element: query the
  card by its text or `button` role.

## Verify

Zero `detect` hits. Typecheck passes. Open each screen: the card looks right,
its action runs from a click or press (and from the keyboard on web), and forms
still submit.
