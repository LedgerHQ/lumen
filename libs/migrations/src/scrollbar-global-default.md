---
changes:
  - change: changed
    surface: token
    ref: '@ledgerhq/lumen-design-core#scrollbar-custom'
    signal: visual # every scrollable element now gets the thin Lumen scrollbar, with no class
    detect:
      - { pattern: '::-webkit-scrollbar' }
      - { pattern: 'scrollbar-(width|color)\s*:', expect: review }
      - { pattern: '\bscrollbar-custom\b' }
      - { pattern: '\b(trackSize|scrollbarSize)\b', expect: review }
      - { pattern: '\boffsetWidth\s*-\s*[\w.]*clientWidth\b', expect: review }
      - { pattern: '\bscrollbarWidth:\s*[''"`]', expect: review }
---

## Before → after

```css before
* {
  scrollbar-width: thin;
}
.list::-webkit-scrollbar {
  width: 12px;
}
.list::-webkit-scrollbar-thumb {
  background: var(--my-thumb-color);
}
.panel.hide-scrollbar::-webkit-scrollbar {
  display: none;
}
.modal-body {
  padding-right: calc(20px - 12px); /* the 12px scrollbar makes up the rest */
}
```

```css after
.modal-body {
  padding-right: 20px;
}
```

```tsx before
const trackSize = 12;
const barWidth = list.offsetWidth - list.clientWidth;

<div className='overflow-y-auto scrollbar-custom' style={{ paddingRight: 20 - trackSize }}>…</div>
<div className='overflow-y-auto hide-scrollbar'>…</div>
<div className='overflow-x-auto [&::-webkit-scrollbar]:hidden'>…</div>
<div style={{ scrollbarWidth: 'none' }}>…</div>
```

```tsx after
<div className='overflow-y-auto px-20 scrollbar-gutter-stable'>…</div>
<div className='overflow-y-auto scrollbar-none'>…</div>
<div className='overflow-x-auto scrollbar-none'>…</div>
<div className='scrollbar-none'>…</div>
```

## Decide

The Lumen theme CSS now applies the Lumen scrollbar to every element from
`@layer base`: thin width, `--background-muted-strong` thumb, transparent
track. Rely on it and remove the app's own scrollbar styling. Default for
every hit: delete it, and use the Lumen utilities below for the cases that
still need something.

- **`::-webkit-scrollbar` rules no longer apply**, wherever they sit (`*`,
  `@layer base`, a class, styled-components). In Chromium 121+ (Chrome,
  Edge, Electron 29+), an element with a `scrollbar-width` or
  `scrollbar-color` other than `auto` ignores every `::-webkit-scrollbar`
  rule, even unlayered ones that win the cascade. Custom widths, colors,
  hover thumbs and `display: none` hides on webkit pseudo-elements stop
  working. Delete them. Default: the Lumen scrollbar.
- **Hiding a scrollbar**: use the `scrollbar-none` class. Replace the app's
  own hide utilities (`no-scrollbar`, `hide-scrollbar`…), Tailwind arbitrary
  classes (`[scrollbar-width:none]`, `[&::-webkit-scrollbar]:hidden`) and
  inline `scrollbarWidth: 'none'` styles with it, then delete the utility. A
  webkit-only hide now shows an 11px bar on Windows and on macOS with
  "Always show scroll bars", and the content rewraps. To hide every
  scrollbar in a media query (touch layouts), keep `* { scrollbar-width:
none }` there and drop its `::-webkit-scrollbar` part.
- **Utilities that restyle the scrollbar** (`scrollbar-always-visible`,
  thin or colored variants): delete them and the classes that use them.
  The Lumen scrollbar is the default. Standard CSS can't keep a macOS
  overlay scrollbar visible, so these never did in Chromium 121+ either.
- **Layout built on the scrollbar width** (`trackSize`-style constants,
  `padding-right: calc(X - barWidth)`, negative margins that cancel the bar,
  JS that measures `offsetWidth - clientWidth`): the bar is now 0px on macOS
  overlay scrollbars and 11px with classic scrollbars, not the app's value.
  Use symmetric padding and remove the compensation. Where the content must
  not shift when the bar appears, add `scrollbar-gutter-stable`.
- **App-wide `scrollbar-width` or `scrollbar-color` rules** (for example
  `* { scrollbar-width: thin }` or `html { scrollbar-color: … }`): unlayered
  CSS beats `@layer base`, and it also beats Lumen's `scrollbar-none`. Delete
  them. Keep a `scrollbar-width` or `scrollbar-color` only on a specific
  element that must differ from Lumen.
- **`scrollbar-custom`** is now the default. Remove the class; it is still
  valid, so leaving it changes nothing.
- **Classic scrollbars get narrower**: Windows, Linux and macOS with "Always
  show scroll bars" go from about 15px to 11px, so scroll areas gain about
  4px of width. macOS overlay scrollbars keep taking no space. Fixed-width
  rows and tables that just fit may reflow. Nothing to change unless a
  screen breaks.
- **Third-party widgets** (selects, code editors, virtualized lists) in the
  page now get the Lumen scrollbar too. Delete overrides written to make them
  match the app.
- **Firefox** now shows the thin Lumen scrollbar as well.
- **Shadow DOM** (web components): the rule reaches a shadow root only where
  the Lumen theme CSS is loaded inside it, as for every Lumen class.
- **Screenshot tests** that hide scrollbars with `::-webkit-scrollbar` now
  capture them. Hide them with `* { scrollbar-width: none !important; }` in
  the test setup instead, then update the baselines.

## Verify

Zero `::-webkit-scrollbar` and `scrollbar-custom` hits, and every other
`detect` hit reviewed. On Windows (or macOS with "Always show scroll bars")
and on macOS with overlay scrollbars, open the screens that scroll: modals,
side panels, dropdowns and lists show the thin Lumen scrollbar, hidden ones
stay hidden, and right margins match left margins.
