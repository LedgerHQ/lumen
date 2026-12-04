# @ledgerhq/lumen-symbols

Symbols for the Lumen design system, one folder per kind and one typed module per symbol.

| Folder     | Contents                                     | Import                                   |
| ---------- | -------------------------------------------- | ---------------------------------------- |
| `icons/`   | Icons, an ES module exporting the SVG string | `@ledgerhq/lumen-symbols/icons/<name>`   |
| `lotties/` | Lottie animations, `.lottie` per appearance  | `@ledgerhq/lumen-symbols/lotties/<name>` |

## Install

```bash
npm install @ledgerhq/lumen-symbols
```

## Usage

Import each symbol by its own path. There is deliberately no index re-exporting everything: bundlers that transform modules to CommonJS (Re.Pack with `@react-native/babel-preset`) can't tree-shake one, and would ship every asset.

```ts
import { star } from '@ledgerhq/lumen-symbols/lotties/star';
```

Each animation is a `{ light, dark }` pair of `.lottie` archives, so your bundler must treat `.lottie` as an asset (on Metro, add `lottie` to `resolver.assetExts`; on Vite, add `'**/*.lottie'` to `assetsInclude`). That rule must also cover `node_modules/@ledgerhq/lumen-symbols`.

### Icons

Each icon is an ES module with one named export, `<camelCaseName>Icon`, holding the SVG markup as a string. It is generated from the Figma export and paints with `currentColor`, so it follows the text color. Plain JavaScript resolves in every bundler, in Node and in tests, and a library can leave the import external.

In React and React Native apps, prefer the components from `@ledgerhq/lumen-ui-react` / `@ledgerhq/lumen-ui-rnative`. Use these strings where they don't fit: web components, Vue, plain DOM, `<img>`.

```ts
import { arrowLeftIcon } from '@ledgerhq/lumen-symbols/icons/arrow-left';
// '<svg class="lumen-icon lumen-icon-arrow-left" width="16" height="16" viewBox="0 0 16 16" …>…</svg>'
```

Mark decorative icons `aria-hidden`; give a meaningful one `role="img"` and an `aria-label`.

The SVG is 16×16 by default. Every icon has the classes `lumen-icon` and `lumen-icon-<name>`, so CSS resizes them:

```css
.lumen-icon {
  width: 24px;
  height: 24px;
}
```

**Lit**

```ts
import { html } from 'lit';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';

html`<span aria-hidden="true">${unsafeHTML(arrowLeftIcon)}</span>`;
```

**Vue**

```vue
<span aria-hidden="true" v-html="arrowLeftIcon" />
```

**React** (when the `ui-react` components don't fit)

```tsx
<span aria-hidden dangerouslySetInnerHTML={{ __html: arrowLeftIcon }} />
```

**React Native** (with `react-native-svg`)

```tsx
import { SvgXml } from 'react-native-svg';

<SvgXml xml={arrowLeftIcon} color={color} width={24} height={24} />;
```

**Plain DOM, `<img>` or CSS**

```ts
element.innerHTML = arrowLeftIcon;
const url = `data:image/svg+xml,${encodeURIComponent(arrowLeftIcon)}`; // <img src> or background-image, no currentColor
```

The package is ESM only: with Jest, let babel-jest transform it (`transformIgnorePatterns: ['/node_modules/(?!@ledgerhq/)']`). Vitest needs no setup.
