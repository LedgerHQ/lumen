---
changes:
  - change: changed
    surface: member
    ref: '@ledgerhq/lumen-ui-rnative#useTheme.colorScheme'
    signal: silent # narrower type: most code still compiles, fallbacks become dead code
    detect:
      - { pattern: 'colorScheme\s*(===?|!==?)\s*(["'']unspecified["'']|null|undefined)|colorScheme\s*\?\?', expect: review }
---

## Before → after

```tsx before
const { colorScheme } = useTheme();
const isDark = (colorScheme ?? 'dark') === 'dark';
const lottie = colorScheme === 'light' ? 'light' : 'dark';
```

```tsx after
const { colorScheme } = useTheme();
const isDark = colorScheme === 'dark';
const lottie = colorScheme;
```

## Decide

`useTheme().colorScheme` is now always `'light'` or `'dark'` (type
`ColorScheme`, exported by `@ledgerhq/lumen-utils-shared`), instead of React
Native's `ColorSchemeName`. The `colorScheme` prop of `ThemeProvider` still
takes `ColorSchemeName`: when it is `unspecified` (or missing), the provider
uses the device setting, then dark. Before, `unspecified` gave no theme.

For each hit, drop the fallbacks for `null`, `undefined` or `unspecified`.
Test mocks of `useTheme` that return one of those no longer typecheck: return
`'light'` or `'dark'`.

## Verify

Review every `detect` hit. Typecheck passes, test mocks included.
