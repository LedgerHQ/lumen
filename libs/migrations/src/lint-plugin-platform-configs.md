---
changes:
  - change: renamed
    surface: token
    ref: '@ledgerhq/lumen-lint-plugin/eslint#*configs.recommended*'
    to: '@ledgerhq/lumen-lint-plugin/eslint#configs.react.recommended'
    signal: silent # spreading the old preset yields an empty config
    detect:
      - { pattern: '\b\w*[Ll]umen\w*\.configs\.recommended\b' }
  - change: renamed
    surface: token
    ref: '@ledgerhq/lumen-lint-plugin/eslint#*configs.strict*'
    to: '@ledgerhq/lumen-lint-plugin/eslint#configs.react.strict'
    signal: silent
    detect:
      - { pattern: '\b\w*[Ll]umen\w*\.configs\.strict\b' }
  - change: renamed
    surface: token
    ref: '@ledgerhq/lumen-lint-plugin/oxlint#*configs.recommended*'
    to: '@ledgerhq/lumen-lint-plugin/oxlint#configs.react.recommended'
    signal: silent
    detect:
      - { pattern: '\b\w*[Ll]umen\w*\.configs\.recommended\b' }
  - change: renamed
    surface: token
    ref: '@ledgerhq/lumen-lint-plugin/oxlint#*configs.strict*'
    to: '@ledgerhq/lumen-lint-plugin/oxlint#configs.react.strict'
    signal: silent
    detect:
      - { pattern: '\b\w*[Ll]umen\w*\.configs\.strict\b' }
---

## Before → after

```js before
// eslint.config.mjs
import lumen from '@ledgerhq/lumen-lint-plugin/eslint';

export default [lumen.configs.recommended, { ...lumen.configs.strict, files: ['src/**/*.web.tsx'] }];
```

```js after
// eslint.config.mjs
import lumen from '@ledgerhq/lumen-lint-plugin/eslint';

export default [lumen.configs.react.recommended, { ...lumen.configs.react.strict, files: ['src/**/*.web.tsx'] }];
```

```ts before
// oxlint.config.ts
import lumen from '@ledgerhq/lumen-lint-plugin/oxlint';

const { jsPlugins, rules } = lumen.configs.strict;

export default defineConfig({
  extends: [lumen.configs.recommended],
  jsPlugins,
  overrides: [{ files: ['src/**/*.web.tsx'], rules }],
});
```

```ts after
// oxlint.config.ts
import lumen from '@ledgerhq/lumen-lint-plugin/oxlint';

const { jsPlugins, rules } = lumen.configs.react.strict;

export default defineConfig({
  extends: [lumen.configs.react.recommended],
  jsPlugins,
  overrides: [{ files: ['src/**/*.web.tsx'], rules }],
});
```

## Decide

The presets are grouped by platform: `configs.react.recommended` and
`configs.react.strict`, the same on the `/eslint` and `/oxlint` entries.
The old names are gone: a direct reference fails the config, a spread
(`{ ...lumen.configs.strict }`) silently lints nothing. The `oxlint/*.json`
paths are unchanged. Other plugins' presets (`js.configs.recommended`,
`tseslint.configs.strict`) are not Lumen's: leave them as they are.

`detect` matches the Lumen import by a binding named like `lumen`. If the
plugin is imported under another name, search that binding's `configs.*` too.

Rename every `configs.recommended` / `configs.strict` to `configs.react.*`.
Default: keep the same level. Change no class or style: physical left/right
classes are the app's call.

## Verify

No Lumen `configs.recommended` / `configs.strict` reference left, only
`configs.react.*`. ESLint and oxlint load without a config error.
