# @ledgerhq/lumen-symbols

Symbols for the Lumen design system, one folder per kind and one typed module per symbol.

| Folder     | Contents                                                      | Import                                                         |
| ---------- | ------------------------------------------------------------- | -------------------------------------------------------------- |
| `icons/`   | Icons: an ES module exporting the SVG string, or the SVG file | `@ledgerhq/lumen-symbols/icons/<name>` or `…/icons/<name>.svg` |
| `lotties/` | Lottie animations, JSON                                       | `@ledgerhq/lumen-symbols/lotties/<name>`                       |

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

Icons are generated from the Figma export and paint with `currentColor`, so they follow the text color. Use them where the React or React Native components from `ui-react` / `ui-rnative` don't fit (Lit, plain DOM, `<img>`). Prefer the module (one named export, `<camelCaseName>Icon`): it is plain JavaScript, so it works in every bundler, in Node and in tests, and a library can leave the import external. The `.svg` file needs bundler setup (`?raw` in Vite, an asset rule in webpack).

```ts
import { arrowLeftIcon } from '@ledgerhq/lumen-symbols/icons/arrow-left'; // '<svg …>…</svg>'
```
