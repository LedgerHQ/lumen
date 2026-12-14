---
changes:
  - change: changed
    surface: member
    ref: '@ledgerhq/lumen-ui-react#SideBarItem.onClick'
    signal: loud # a handler typed MouseEvent<HTMLButtonElement> no longer typechecks
  - change: changed
    surface: member
    ref: '@ledgerhq/lumen-ui-react#SideBarItem.ref'
    signal: silent # an untyped ref compiles and now points at the item root <div>
    detect:
      - { pattern: '<SideBarItem\b[^>]*\bref=', expect: review }
  - change: changed
    surface: member
    ref: '@ledgerhq/lumen-ui-react#SideBarItem.className'
    signal: visual # classes now land on the item root, not on the button
    detect:
      - { pattern: '<SideBarItem\b[^>]*\bclassName=', expect: review }
  - change: changed
    surface: member
    ref: '@ledgerhq/lumen-ui-react#SideBarItem.data-*'
    signal: silent # data-* and aria-* props now land on the item root, not on the button
    detect:
      - { pattern: '<SideBarItem\b[^>]*\b(data|aria)-[\w-]+=', expect: review }
  - change: removed
    surface: member
    ref: '@ledgerhq/lumen-ui-react#SideBarItem.form*'
    signal: loud
  - change: removed
    surface: member
    ref: '@ledgerhq/lumen-ui-react#SideBarItem.name'
    signal: loud
  - change: removed
    surface: member
    ref: '@ledgerhq/lumen-ui-react#SideBarItem.type'
    signal: loud
---

## Before → after

```tsx before
const itemRef = useRef<HTMLButtonElement>(null);
const track = (event: MouseEvent<HTMLButtonElement>) => log(event.currentTarget);

<SideBarItem ref={itemRef} value='home' icon={Home} activeIcon={HomeFill} label='Home' className='text-accent' data-testid='home-button' onClick={track} />;
```

```tsx after
const itemRef = useRef<HTMLDivElement>(null);
const track = (event: MouseEvent<HTMLElement>) => log(event.currentTarget);

<SideBarItem ref={itemRef} value='home' icon={Home} activeIcon={HomeFill} label='Home' render={<button className='text-accent' data-testid='home-button' />} onClick={track} />;
```

## Decide

`SideBarItem` now renders a root `<div>` around its row, and the clickable
element (a `<button>`, or the element passed to the new `render` prop) sits
inside it. `ref`, `className` and element props such as `data-*` and `aria-*`
go on that root. `onClick` still fires on the clickable element, typed
`MouseEventHandler<HTMLElement>`.

For each hit, decide what it was aimed at:

- It targets the whole item (layout, margins, a test id for the item): keep it
  as is, and change a ref type to `HTMLDivElement`.
- It targets the button itself (focus, a click in a test, text color, an
  `aria-*` attribute): move it to a `render` element, as in the example.
  `render={<button … />}` keeps the default element.

Button-only props (`type`, `name`, `form`, `formAction` and the other `form*` props) are no longer accepted on `SideBarItem`. Pass them on the `render` element instead: `render={<button type='submit' name='nav' />}`.

Widen handlers typed `MouseEvent<HTMLButtonElement>` to
`MouseEvent<HTMLElement>`. Inline handlers need no change.

## Verify

Typecheck passes. Tests that query an item by test id or click it still
find the right element. The sidebar looks the same: items keep their colors,
spacing and hover state.
