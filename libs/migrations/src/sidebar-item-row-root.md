---
changes:
  - change: changed
    surface: member
    ref: '@ledgerhq/lumen-ui-react#SideBarItem.onClick'
    signal: silent # typed MouseEventHandler<HTMLElement>; a handler typed for a button still compiles
    detect:
      - { pattern: '<SideBarItem\b[^>]*\bonClick=', expect: review }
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
<SideBarItem ref={buttonRef} className='text-accent' value='home' label='Home' onClick={(e: MouseEvent<HTMLButtonElement>) => track(e)} />
```

```tsx after
<SideBarItem value='home' label='Home' render={<button ref={buttonRef} className='text-accent' />} onClick={(e: MouseEvent<HTMLElement>) => track(e)} />
```

## Decide

`SideBarItem` now renders a root `<div>`; `ref`, `className`, `data-*` and `aria-*` land on it. For each hit, keep the prop if it targets the whole item (type a ref as `HTMLDivElement`), or move it to `render={<button … />}` if it targets the button. Move `type`, `name` and `form*` there too, and check that `onClick` handlers relying on a button still get one.

## Verify

Typecheck passes, and tests that query or click an item still find it.
