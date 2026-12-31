---
changes:
  - change: changed
    surface: module
    ref: '@ledgerhq/lumen-design-core/themes/tailwind/lumen.css'
    signal: visual # dark: no longer applies on or under a .light nested in .dark, and now applies on the .dark element itself
    detect:
      - { pattern: '\bdark:', expect: review }
  - change: changed
    surface: token
    ref: '@ledgerhq/lumen-design-core#--color-*'
    signal: visual # a nested .light now redeclares the light theme, so its subtree turns light on a dark page
    detect:
      - { pattern: '(class|className)=[''"{`][^''"`]*\blight\b', expect: review }
---

## Before → after

```tsx before
<html className='dark'>
  <div className='light'>{/* stayed dark: .light did nothing */}</div>
  <div className='dark:hidden'>{/* hidden */}</div>
</html>
```

```tsx after
<html className='dark'>
  <div className='light'>{/* now light, with dark: utilities off inside */}</div>
  <ScopedColorScheme colorScheme='light'>{/* the intended way */}</ScopedColorScheme>
</html>
```

## Decide

- A `light` class on an element below the page's `.dark` now turns that subtree
  light, tokens and `dark:` utilities alike. Remove it if it was a leftover;
  keep it, or switch to `ScopedColorScheme`, if light was intended.
- `dark:` now also applies on the element carrying `.dark`, not only below it.
- A `.dark` nested inside a `.light` that is itself inside `.dark` gets dark
  tokens but no `dark:` utilities. Use tokens rather than `dark:` there.
- In `all-brands.css`, a nested `.light` or `.dark` takes the brand class on
  the same element, else the nearest brand around it (up to two nested brands;
  deeper, the brand that comes last in the file wins).

## Verify

Review hits are checked visually in both color schemes: the elements with a
`light` class, and `dark:` utilities on or under them.
