---
changes:
  - change: changed
    surface: export
    ref: '@ledgerhq/lumen-ui-react#DialogContent'
    signal: visual # default width 400 → 448px, height='fit' max and height='fixed' 560 → 576px
    detect:
      - { pattern: '<DialogContent\b', expect: review }
  - change: changed
    surface: value
    ref: '@ledgerhq/lumen-ui-react#PopoverContent.width=fixed'
    signal: visual # 400 → 448px
    detect:
      - { pattern: '<PopoverContent\b[^>]*\bwidth=[''"]fixed[''"]', expect: review }
  - change: changed
    surface: export
    ref: '@ledgerhq/lumen-ui-react#Menu*Content'
    signal: visual # MenuContent and MenuSubContent: min width 160 → 176px
    detect:
      - { pattern: '<Menu(Sub)?Content\b', expect: review }
  - change: changed
    surface: export
    ref: '@ledgerhq/lumen-ui-react#Toaster'
    signal: visual # max width 400 → 448px
    detect:
      - { pattern: '<Toaster\b', expect: review }
---

## Before → after

The components resize themselves. Only a layout built around their old size
needs a change:

```tsx before
<aside className='w-400'>
  <PopoverContent width='fixed' />
</aside>
```

```tsx after
<aside className='w-md'>
  <PopoverContent width='fixed' />
</aside>
```

## Decide

Lumen moved its overlays to the t-shirt sizes, at the larger neighbor of each
removed pixel size:

| Component                                 | Before | After        |
| ----------------------------------------- | ------ | ------------ |
| `DialogContent` width                     | 400px  | 448px (`md`) |
| `DialogContent` `height` fit, fixed       | 560px  | 576px (`xl`) |
| `PopoverContent` `fixed`                  | 400px  | 448px (`md`) |
| `MenuContent`, `MenuSubContent` min width | 160px  | 176px        |
| `Toaster` toasts max width                | 400px  | 448px (`md`) |

- A container sized to hold one of these (a sidebar holding a fixed popover,
  a test asserting a width) must grow with it. Default: grow it.
- A `className` override that pinned the old size (`w-400`) is covered by the
  `size-scale-t-shirt` migration. Default: drop it, unless design asked for
  the old size.

## Verify

Every hit reviewed. Open a dialog, a fixed popover, a menu and a toast: none
overflows its container or the viewport on small screens.
