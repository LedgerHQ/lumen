---
changes:
  - change: renamed
    surface: value
    ref: '@ledgerhq/lumen-ui-react#Avatar.size=xs'
    to: '@ledgerhq/lumen-ui-react#Avatar.size=2xs'
    signal: visual # xs still exists but is now 32px instead of 24px
    detect:
      - { pattern: '<Avatar\b[^>]*\bsize=[''"{]+xs\b' }
  - change: renamed
    surface: value
    ref: '@ledgerhq/lumen-ui-react#AvatarButton.size=xs'
    to: '@ledgerhq/lumen-ui-react#AvatarButton.size=2xs'
    signal: visual
    detect:
      - { pattern: '<AvatarButton\b[^>]*\bsize=[''"{]+xs\b' }
  - change: renamed
    surface: value
    ref: '@ledgerhq/lumen-ui-rnative#Avatar.size=xs'
    to: '@ledgerhq/lumen-ui-rnative#Avatar.size=2xs'
    signal: visual
    detect:
      - { pattern: '<Avatar\b[^>]*\bsize=[''"{]+xs\b' }
  - change: renamed
    surface: value
    ref: '@ledgerhq/lumen-ui-rnative#AvatarButton.size=xs'
    to: '@ledgerhq/lumen-ui-rnative#AvatarButton.size=2xs'
    signal: visual
    detect:
      - { pattern: '<AvatarButton\b[^>]*\bsize=[''"{]+xs\b' }
---

## Before → after

```tsx before
<Avatar src={url} size='xs' />
<AvatarButton src={url} size='xs' />
```

```tsx after
<Avatar src={url} size='2xs' />
<AvatarButton src={url} size='2xs' />
```

## Decide

`xs` is now 32px (it was 24px) and the old 24px size is `2xs`. Both
platforms and `AvatarButton` follow the same rule.

- Keep the rendered size: rename every `xs` to `2xs`. Default.
- Use `xs` only where design asks for the new 32px avatar.
- `size` passed through a variable or spread props isn't found by `detect`:
  search for `'xs'` values typed as `AvatarSize` and rename them the same way.

## Verify

Zero `detect` hits. Typecheck passes. Avatars that were `xs` keep their 24px
outer size.
