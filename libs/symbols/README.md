# @ledgerhq/lumen-symbols

Symbols for the Lumen design system, one folder per kind and one typed module per symbol.

| Folder     | Contents                | Import                                     |
| ---------- | ----------------------- | ------------------------------------------ |
| `icons/`   | Icons, one SVG per icon | `@ledgerhq/lumen-symbols/icons/<name>.svg` |
| `lotties/` | Lottie animations, JSON | `@ledgerhq/lumen-symbols/lotties/<name>`   |

## Install

```bash
npm install @ledgerhq/lumen-symbols
```

## Usage

Import each symbol by its own path. There is deliberately no index re-exporting everything: bundlers that transform modules to CommonJS (Re.Pack with `@react-native/babel-preset`) can't tree-shake one, and would ship every asset.

```ts
import { star } from '@ledgerhq/lumen-symbols/lotties/star';
```

If your bundler emits Lottie JSON as separate files rather than inlining it, make sure that rule also covers `node_modules/@ledgerhq/lumen-symbols`.

### Icons

Icons are generated from the Figma export and paint with `currentColor`, so they follow the text color. Use them where the React or React Native components from `ui-react` / `ui-rnative` don't fit (Lit, plain DOM, `<img>`). Loading a `.svg` file depends on your bundler (for example `?raw` in Vite).

```ts
import arrowLeft from '@ledgerhq/lumen-symbols/icons/arrow-left.svg?raw';
```
