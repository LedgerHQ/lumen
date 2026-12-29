---
changes:
  - change: changed
    surface: export
    ref: '@ledgerhq/lumen-ui-react#ThemeProvider'
    signal: silent # on RTL pages, arrow keys in Menu, Tabs, Slider and Combobox now move right-to-left
    detect:
      - { pattern: '<ThemeProvider\b', expect: review }
      - { pattern: '\bdir=[''"{]|\.dir\s*=|setAttribute\(\s*[''"]dir[''"]|<DirectionProvider\b', expect: review }
---

## Before → after

```tsx before
document.documentElement.dir = isRTL ? 'rtl' : 'ltr';

<ThemeProvider>
  <App />
</ThemeProvider>;
```

```tsx after
<ThemeProvider direction={isRTL ? 'rtl' : 'ltr'}>
  <App />
</ThemeProvider>
```

## Decide

- Lumen components under `ThemeProvider` now follow `<html dir>`. Before, they
  always behaved left-to-right. If the app sets `dir="rtl"`, arrow keys in
  `Menu`, `Tabs`, `Slider` and `Combobox` now move the other way. That is the
  intended behavior. Default: keep it.
- If the app sets `<html dir>` itself, pass the same value to the new
  `direction` prop and remove the manual write, so there is one source.
  Default: do it.
- A Base UI `DirectionProvider` above `ThemeProvider` no longer reaches Lumen
  components: the `ThemeProvider` direction wins. Pass its value to
  `direction` instead. Default: do it.
- Apps that never set `dir="rtl"` see no change.

## Verify

Review every `detect` hit. Typecheck passes. With the app in a right-to-left
language, open a `Menu`, `Tabs`, `Slider` and `Combobox`: the arrow keys move
in the reading direction (Right goes to the previous item, Left to the next).
