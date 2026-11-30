---
changes:
  - change: removed
    surface: member
    ref: '@ledgerhq/lumen-ui-react#Button.asChild'
    signal: loud
    detect:
      - { pattern: '<Button\b[^>]*\basChild\b' }
  - change: removed
    surface: member
    ref: '@ledgerhq/lumen-ui-react#IconButton.asChild'
    signal: loud
    detect:
      - { pattern: '<IconButton\b[^>]*\basChild\b' }
  - change: removed
    surface: member
    ref: '@ledgerhq/lumen-ui-react#Link.asChild'
    signal: loud
    detect:
      - { pattern: '<Link\b[^>]*\basChild\b' }
  - change: removed
    surface: member
    ref: '@ledgerhq/lumen-ui-react#MediaButton.asChild'
    signal: loud
    detect:
      - { pattern: '<MediaButton\b[^>]*\basChild\b' }
  - change: removed
    surface: member
    ref: '@ledgerhq/lumen-ui-react#TileButton.asChild'
    signal: loud
    detect:
      - { pattern: '<TileButton\b[^>]*\basChild\b' }
  - change: removed
    surface: member
    ref: '@ledgerhq/lumen-ui-react#DialogTrigger.asChild'
    signal: loud
    detect:
      - { pattern: '<DialogTrigger\b[^>]*\basChild\b' }
  - change: removed
    surface: member
    ref: '@ledgerhq/lumen-ui-react#DialogClose.asChild'
    signal: loud
    detect:
      - { pattern: '<DialogClose\b[^>]*\basChild\b' }
  - change: removed
    surface: member
    ref: '@ledgerhq/lumen-ui-react#DialogContent.asChild'
    signal: loud
    detect:
      - { pattern: '<DialogContent\b[^>]*\basChild\b' }
  - change: removed
    surface: member
    ref: '@ledgerhq/lumen-ui-react#TooltipTrigger.asChild'
    signal: loud
    detect:
      - { pattern: '<TooltipTrigger\b[^>]*\basChild\b' }
  - change: removed
    surface: member
    ref: '@ledgerhq/lumen-ui-rnative#TooltipTrigger.asChild'
    signal: loud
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
- `DialogContent.asChild` has no replacement; remove it.
- `@radix-ui/react-slot` is no longer a peer of `@ledgerhq/lumen-ui-react`.
  Keep it only if the app imports it directly.
- React Native `TooltipTrigger`: `<TooltipTrigger asChild><Button>Help</Button></TooltipTrigger>`
  becomes `<TooltipTrigger render={<Button>Help</Button>} />`. An Expo Router
  `<Link asChild>` wrapping a Lumen component is Expo's API and stays as is.

## Verify

Zero `detect` hits. Typecheck passes. Links rendered through `render` keep their
`href` and navigate.
