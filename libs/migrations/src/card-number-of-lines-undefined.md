---
changes:
  - change: changed
    surface: value
    ref: '@ledgerhq/lumen-ui-rnative#CardContent*.numberOfLines=undefined'
    signal: silent # undefined used to lift the limit; it now means the default of one line
    detect:
      - { pattern: '<CardContent(Title|Description)\b[^>]*\bnumberOfLines=\{(?!\s*\d+\s*\})', expect: review }
---

## Before → after

React Native (`@ledgerhq/lumen-ui-rnative`), `undefined` no longer lifts the
limit on `CardContentTitle` and `CardContentDescription`. This covers any value
that can be `undefined`: a conditional, an optional variable, or a prop that a
wrapper component forwards.

```tsx before
<CardContentTitle numberOfLines={contact ? 1 : undefined}>{name}</CardContentTitle>;

// A wrapper that forwards an optional prop: omitting it showed the full text
const AssetName = ({ numberOfLines }: { numberOfLines?: number }) => <CardContentTitle numberOfLines={numberOfLines}>{name}</CardContentTitle>;
```

```tsx after
<CardContentTitle numberOfLines={contact ? 1 : 0}>{name}</CardContentTitle>;

// Default the forwarded prop to 0 to keep the full text when it is omitted
const AssetName = ({ numberOfLines = 0 }: { numberOfLines?: number }) => <CardContentTitle numberOfLines={numberOfLines}>{name}</CardContentTitle>;
```

## Decide

`CardContentTitle` and `CardContentDescription` now default `numberOfLines` to
`1`, and `undefined` gets that default like an omitted prop. Before, an
explicit `undefined` overrode the default and removed the limit. `0` still
means no limit, as in React Native.

- `numberOfLines={undefined}`, or any expression that can be `undefined`, used
  to remove the limit: a conditional, an optional variable, or a prop a wrapper
  forwards. It now falls back to one line. Default: use `0` where the full text
  was shown, and give a forwarded prop a default of `0` (`numberOfLines = 0`).
- An object spread that carries `numberOfLines: undefined`
  (`<CardContentTitle {...textProps} />`) has the same effect, and `detect`
  can't see it. Check the spreads on these parts.

## Verify

Every `numberOfLines={…}` on a Card part that is not a plain number reviewed:
each one still shows the text as before (the full text where it was not
limited, `0` where it must stay unlimited). Open each screen where these texts
wrapped or were clamped: they look as before.
