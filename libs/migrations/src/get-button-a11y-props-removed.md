---
changes:
  - change: removed
    surface: export
    ref: '@ledgerhq/lumen-utils-shared#getButtonA11yProps'
    signal: loud
    detect:
      - { pattern: '\bgetButtonA11yProps\b' }
---

## Before → after

Lumen's clickable cards, list items and banners now get their button behavior
from the `render` hooks, so the helper is gone. For your own clickable element,
prefer a native button:

```tsx before
import { getButtonA11yProps } from '@ledgerhq/lumen-utils-shared';

<div {...getButtonA11yProps({ onClick: open, disabled })}>Open</div>
```

```tsx after
<button type='button' onClick={open} disabled={disabled}>
  Open
</button>
```

## Decide

- If the element must stay a `div` (layout inside a flex row, nested
  content), set `role='button'`, `tabIndex={disabled ? -1 : 0}`,
  `aria-disabled` and Enter/Space handling yourself.

## Verify

Zero `detect` hits. Typecheck passes.
