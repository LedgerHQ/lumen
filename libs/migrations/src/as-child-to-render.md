---
changes:
  - change: removed
    surface: member
    ref: '@ledgerhq/lumen-ui-react#Button.asChild'
    signal: loud
    detect:
      - { pattern: '<Button\b(?:[^>{]|\{(?:[^{}]|\{[^{}]*\})*\})*\basChild\b' }
  - change: removed
    surface: member
    ref: '@ledgerhq/lumen-ui-react#IconButton.asChild'
    signal: loud
    detect:
      - { pattern: '<IconButton\b(?:[^>{]|\{(?:[^{}]|\{[^{}]*\})*\})*\basChild\b' }
  - change: removed
    surface: member
    ref: '@ledgerhq/lumen-ui-react#Link.asChild'
    signal: loud
    detect:
      - { pattern: '<Link\b(?:[^>{]|\{(?:[^{}]|\{[^{}]*\})*\})*\basChild\b' }
  - change: removed
    surface: member
    ref: '@ledgerhq/lumen-ui-react#MediaButton.asChild'
    signal: loud
    detect:
      - { pattern: '<MediaButton\b(?:[^>{]|\{(?:[^{}]|\{[^{}]*\})*\})*\basChild\b' }
  - change: removed
    surface: member
    ref: '@ledgerhq/lumen-ui-react#TileButton.asChild'
    signal: loud
    detect:
      - { pattern: '<TileButton\b(?:[^>{]|\{(?:[^{}]|\{[^{}]*\})*\})*\basChild\b' }
  - change: removed
    surface: member
    ref: '@ledgerhq/lumen-ui-react#DialogTrigger.asChild'
    signal: loud
    detect:
      - { pattern: '<DialogTrigger\b(?:[^>{]|\{(?:[^{}]|\{[^{}]*\})*\})*\basChild\b' }
  - change: removed
    surface: member
    ref: '@ledgerhq/lumen-ui-react#DialogClose.asChild'
    signal: loud
    detect:
      - { pattern: '<DialogClose\b(?:[^>{]|\{(?:[^{}]|\{[^{}]*\})*\})*\basChild\b' }
  - change: removed
    surface: member
    ref: '@ledgerhq/lumen-ui-react#DialogContent.asChild'
    signal: loud
    detect:
      - { pattern: '<DialogContent\b(?:[^>{]|\{(?:[^{}]|\{[^{}]*\})*\})*\basChild\b' }
  - change: removed
    surface: member
    ref: '@ledgerhq/lumen-ui-react#TooltipTrigger.asChild'
    signal: loud
    detect:
      - { pattern: '<TooltipTrigger\b(?:[^>{]|\{(?:[^{}]|\{[^{}]*\})*\})*\basChild\b' }
  - change: removed
    surface: member
    ref: '@ledgerhq/lumen-ui-rnative#TooltipTrigger.asChild'
    signal: loud
    detect:
      - { pattern: '<TooltipTrigger\b(?:[^>{]|\{(?:[^{}]|\{[^{}]*\})*\})*\basChild\b' }
  - change: changed
    surface: member
    ref: '@ledgerhq/lumen-ui-react#Tile.type'
    signal: silent # inside a form, pressing the tile no longer submits it
    detect:
      - { pattern: '<Tile\b(?!(?:[^>{]|\{(?:[^{}]|\{[^{}]*\})*\})*\btype=)', expect: review }
---

## Before → after

Elements that change the rendered element (router links, anchors): pass the element
to `render` and keep the label as the component's children.

```tsx before
<Button asChild appearance='base'>
  <RouterLink to='/dashboard'>Dashboard</RouterLink>
</Button>
<Link asChild>
  <RouterLink to='/help'>Help</RouterLink>
</Link>
```

```tsx after
<Button render={<RouterLink to='/dashboard' />} appearance='base'>
  Dashboard
</Button>
<Link render={<RouterLink to='/help' />}>Help</Link>
```

Triggers (`DialogTrigger`, `DialogClose`, `TooltipTrigger`): pass the whole
child element, children included, to `render`, like `MenuTrigger`.

```tsx before
<DialogTrigger asChild>
  <Button>Open</Button>
</DialogTrigger>
<TooltipTrigger asChild>
  <IconButton icon={Info} aria-label='Info' />
</TooltipTrigger>
```

```tsx after
<DialogTrigger render={<Button>Open</Button>} />
<TooltipTrigger render={<IconButton icon={Info} aria-label='Info' />} />
```

## Decide

- Lumen-styled components (`Button`, `IconButton`, `Link`, `MediaButton`,
  `TileButton`) now keep their own content with `render`: the icon, loading
  spinner, label wrapper and, for `Link`, the `isExternal` icon and
  `target`/`rel`. Move the child's text to the component's children and drop
  any icon you re-created inside the child; set `icon` instead.
- These components ignore children written inside the `render` element:
  `render` swaps only the root element, and the label is the component's
  children. `<Button render={<a href='/x'>Label</a>} />` shows no text; write
  `<Button render={<a href='/x' />}>Label</Button>`. Where `children` is
  required, the typecheck flags the missing label; React Native `Link` drops
  it silently.
- The label now sits in Lumen's own wrapper. `Button` clamps it to two lines,
  start-aligned; a trailing icon stays in the children, inside that wrapper.
  `Link` truncates it to one line, so a long link inside a sentence ends with
  an ellipsis instead of wrapping. `Link`'s `icon` and `isExternal` now apply,
  where `asChild` ignored them.
- A `Button` rendered as a non-interactive element (`render={<span />}` or a
  `div`), used only for its look inside a clickable card, becomes a focusable
  `role='button'` nested in the card. Keep it out of the tab order and the
  accessibility tree, and pass the card's `disabled` so it looks disabled with
  it:

  ```tsx
  <Button render={<span role='presentation' tabIndex={-1} />} disabled={disabled}>
    Open
  </Button>
  ```

- Wrappers: a component that declared `asChild` and forwarded it to a Lumen
  component takes `render?: RenderProp` (from `@ledgerhq/lumen-ui-react`)
  instead. A wrapper that passes its `children` to a trigger's `render` types
  them as `ReactElement`, not `ReactNode`.
- `DialogContent.asChild` has no replacement; remove it.
- `@radix-ui/react-slot` is no longer a peer of `@ledgerhq/lumen-ui-react`.
  Keep it only if the app imports it directly.
- React Native `TooltipTrigger`: `<TooltipTrigger asChild><Button>Help</Button></TooltipTrigger>`
  becomes `<TooltipTrigger render={<Button>Help</Button>} />`. An Expo Router
  `<Link asChild>` wrapping a Lumen component is Expo's API and stays as is.
- `Tile` now renders its main action with `type='button'`, like the other
  Lumen buttons. A tile inside a `<form>` that was meant to submit it needs
  `type='submit'`.
- Cards, list items and banners with `onClick` now activate on Space when the
  key is released, like a native button, instead of when it is pressed.

## Verify

Zero `detect` hits. The patterns match the component names, so a component
imported under another name (`Link as TextLink`) is caught by the typecheck
only. Typecheck passes. Every `Button` and `Link` still shows its label. Links
rendered through `render` keep their `href` and navigate.
