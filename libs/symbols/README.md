# @ledgerhq/lumen-symbols

Lumen's design assets, shared by web and React Native. Each kind of asset has its own folder, and each asset has its own import path.

```bash
npm install @ledgerhq/lumen-symbols
```

| Module                | What's inside     | Import                                   |
| --------------------- | ----------------- | ---------------------------------------- |
| [`icons`](#icons)     | Icons, SVG string | `@ledgerhq/lumen-symbols/icons/<name>`   |
| [`lotties`](#lotties) | Lottie animations | `@ledgerhq/lumen-symbols/lotties/<name>` |

## How the package works

Every asset has its own import path and there is no index on purpose, because some React Native bundlers (Re.Pack) can't drop unused exports from one and would end up shipping every asset. Assets are imported as files, so your bundler must know how to load each module's file type, including from `node_modules/@ledgerhq/lumen-symbols`; each module below says which (icons are plain JavaScript and need no setup). The import is the same on web and React Native, and the bundler turns the file into what each platform needs.

### Adding a new module

1. Create `src/<module>/`, with one `.ts` file per asset, and any asset files in `src/<module>/assets/`.
2. Add an `exports` entry for `./<module>/*` in `package.json`.
3. If the module has asset files, make the `build` target in `project.json` copy `src/<module>/assets` to `dist/`.
4. Add a section for it below, and a row in the table above.

---

## Lotties

Animations, played with `LottieView` from `@ledgerhq/lumen-ui-react/animations/lottie` or `@ledgerhq/lumen-ui-rnative/animations/lottie`. Browse them in Storybook, under **Lottie / Gallery**.

### Use an animation

```tsx
import { success } from '@ledgerhq/lumen-symbols/lotties/success';
import { LottieView } from '@ledgerhq/lumen-ui-react/animations/lottie'; // or @ledgerhq/lumen-ui-rnative/animations/lottie

<LottieView animation={success} />;
```

Each animation has a light and a dark version, and `LottieView` picks the one that matches the theme. Pass the animation straight to `LottieView` rather than reading it, since it's a file reference that becomes a URL on web and a number on React Native. Your bundler must load `.lottie` files, which means adding `lottie` to `resolver.assetExts` on Metro or `'**/*.lottie'` to `assetsInclude` on Vite; the `LottieView` docs have the full setup.

### Adding or updating an animation

Animations come from design as a light and a dark `.lottie` file. The design guidelines (export, naming, what to avoid) live in Storybook, under **Lottie / Introduction**.

`src/lotties/` is generated: never add or edit files there by hand (`types.ts` and `assets.d.ts` excepted). Drop the light and dark `.lottie` exports in [`internals/design-sources/lotties/`](../../internals/design-sources/lotties/README.md) and run the **Import Lotties** workflow on that branch, or `npx nx run design-build:lotties` locally. It validates both files, moves them to `src/lotties/assets/` as `<name>.<theme>.lottie`, writes `src/lotties/<name>.ts` and empties the inbox. `design-build:check` fails a PR whose modules and assets disagree.

Then open **Lottie / Gallery** in Storybook (`npx nx run @ledgerhq/lumen-ui-react:serve:storybook`), check the animation in both themes, and add a version plan for `@ledgerhq/lumen-symbols` (see the `release-plan` skill).

Renaming or removing an animation changes the public API: delete its assets, run the import, and write a migration (`write-migration` skill).

---

## Icons

Each icon is an ES module with one named export, `<camelCaseName>Icon`, holding the SVG markup as a string. It is generated from the Figma export and paints with `currentColor`, so it follows the text color. Plain JavaScript resolves in every bundler, in Node and in tests, and a library can leave the import external.

In React and React Native apps, prefer the components from `@ledgerhq/lumen-ui-react` / `@ledgerhq/lumen-ui-rnative`. Use these strings where they don't fit: web components, Vue, plain DOM, `<img>`.

```ts
import { arrowLeftIcon } from '@ledgerhq/lumen-symbols/icons/arrow-left';
// '<svg class="lumen-icon lumen-icon-arrow-left" width="16" height="16" viewBox="0 0 16 16" …>…</svg>'
```

### Names

Each icon has one canonical name, its kebab-case file name. Every other spelling is derived from it:

| Where                                         | Spelling        |
| --------------------------------------------- | --------------- |
| Canonical name, import path, CSS class, Figma | `arrow-left`    |
| String export in this package                 | `arrowLeftIcon` |
| Component in `ui-react` / `ui-rnative`        | `ArrowLeft`     |

`icons/names` lists every canonical name and types it. It holds names only, so importing it ships no icon:

```ts
import { iconNames, type IconName } from '@ledgerhq/lumen-symbols/icons/names';

const name: IconName = 'arrow-left'; // a typo is a type error

// Look icons up by name through your own map of the ones you use, so only those ship.
const icons = { 'arrow-left': arrowLeftIcon } satisfies Partial<Record<IconName, string>>;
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
