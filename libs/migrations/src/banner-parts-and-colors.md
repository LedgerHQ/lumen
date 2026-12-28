---
changes:
  - change: required
    surface: member
    ref: '@ledgerhq/lumen-ui-react#Banner.children'
    signal: loud
  - change: removed
    surface: member
    ref: '@ledgerhq/lumen-ui-react#Banner.title'
    signal: loud
    detect:
      - { pattern: '<Banner\b[^>]*\btitle=' }
  - change: removed
    surface: member
    ref: '@ledgerhq/lumen-ui-react#Banner.description'
    signal: loud
    detect:
      - { pattern: '<Banner\b[^>]*\bdescription=' }
  - change: removed
    surface: member
    ref: '@ledgerhq/lumen-ui-react#Banner.primaryAction'
    signal: loud
    detect:
      - { pattern: '\bprimaryAction=\{' }
  - change: removed
    surface: member
    ref: '@ledgerhq/lumen-ui-react#Banner.secondaryAction'
    signal: loud
    detect:
      - { pattern: '\bsecondaryAction=\{' }
  - change: renamed
    surface: value
    ref: '@ledgerhq/lumen-ui-react#Banner.appearance=info'
    to: '@ledgerhq/lumen-ui-react#Banner.appearance=gray'
    signal: loud
    detect:
      - { pattern: '<Banner\b[^>]*\bappearance=\{?[''"](info|success|warning|error)[''"]' }
  - change: renamed
    surface: value
    ref: '@ledgerhq/lumen-ui-react#Banner.appearance=success'
    to: '@ledgerhq/lumen-ui-react#Banner.appearance=green'
    signal: loud
  - change: renamed
    surface: value
    ref: '@ledgerhq/lumen-ui-react#Banner.appearance=warning'
    to: '@ledgerhq/lumen-ui-react#Banner.appearance=yellow'
    signal: loud
  - change: renamed
    surface: value
    ref: '@ledgerhq/lumen-ui-react#Banner.appearance=error'
    to: '@ledgerhq/lumen-ui-react#Banner.appearance=red'
    signal: loud
  - change: changed
    surface: export
    ref: '@ledgerhq/lumen-ui-react#Banner'
    signal: visual # no default icon, new markup and classes, and the description is no longer clamped
    detect:
      - { pattern: '<Banner\b', expect: review }
      - { pattern: '<Banner\b[^>]*\bclassName=[^>]*(line-clamp|\[&)', expect: review }
  - change: required
    surface: member
    ref: '@ledgerhq/lumen-ui-rnative#Banner.children'
    signal: loud
  - change: removed
    surface: member
    ref: '@ledgerhq/lumen-ui-rnative#Banner.title'
    signal: loud
    detect:
      - { pattern: '<Banner\b[^>]*\btitle=' }
  - change: removed
    surface: member
    ref: '@ledgerhq/lumen-ui-rnative#Banner.description'
    signal: loud
    detect:
      - { pattern: '<Banner\b[^>]*\bdescription=' }
  - change: removed
    surface: member
    ref: '@ledgerhq/lumen-ui-rnative#Banner.primaryAction'
    signal: loud
    detect:
      - { pattern: '\bprimaryAction=\{' }
  - change: removed
    surface: member
    ref: '@ledgerhq/lumen-ui-rnative#Banner.secondaryAction'
    signal: loud
    detect:
      - { pattern: '\bsecondaryAction=\{' }
  - change: renamed
    surface: value
    ref: '@ledgerhq/lumen-ui-rnative#Banner.appearance=info'
    to: '@ledgerhq/lumen-ui-rnative#Banner.appearance=gray'
    signal: loud
    detect:
      - { pattern: '<Banner\b[^>]*\bappearance=\{?[''"](info|success|warning|error)[''"]' }
  - change: renamed
    surface: value
    ref: '@ledgerhq/lumen-ui-rnative#Banner.appearance=success'
    to: '@ledgerhq/lumen-ui-rnative#Banner.appearance=green'
    signal: loud
  - change: renamed
    surface: value
    ref: '@ledgerhq/lumen-ui-rnative#Banner.appearance=warning'
    to: '@ledgerhq/lumen-ui-rnative#Banner.appearance=yellow'
    signal: loud
  - change: renamed
    surface: value
    ref: '@ledgerhq/lumen-ui-rnative#Banner.appearance=error'
    to: '@ledgerhq/lumen-ui-rnative#Banner.appearance=red'
    signal: loud
  - change: changed
    surface: export
    ref: '@ledgerhq/lumen-ui-rnative#Banner'
    signal: visual # no default icon, and the description is no longer clamped to 5 lines
    detect:
      - { pattern: '<Banner\b', expect: review }
---

## Before → after

```tsx before
import { Banner, Button } from '@ledgerhq/lumen-ui-react';

<Banner
  className='[&_.line-clamp-5]:line-clamp-none'
  appearance='warning'
  title='Network congestion'
  description='Transactions may take longer.'
  primaryAction={
    <Button size='sm' onClick={learnMore}>
      Learn more
    </Button>
  }
  secondaryAction={
    <Button size='sm' appearance='no-background' onClick={hide}>
      Dismiss
    </Button>
  }
  onClose={hide}
/>;
```

```tsx after
import { Banner, BannerContent, BannerTitle, BannerDescription, BannerActions, Button } from '@ledgerhq/lumen-ui-react';
import { WarningFill } from '@ledgerhq/lumen-ui-react/symbols';

<Banner appearance='yellow' icon={WarningFill} onClose={hide}>
  <BannerContent>
    <BannerTitle>Network congestion</BannerTitle>
    <BannerDescription>Transactions may take longer.</BannerDescription>
    <BannerActions>
      <Button size='sm' onClick={learnMore}>
        Learn more
      </Button>
      <Button size='sm' appearance='no-background' onClick={hide}>
        Dismiss
      </Button>
    </BannerActions>
  </BannerContent>
</Banner>;
```

React Native: the same, imported from `@ledgerhq/lumen-ui-rnative` and
`@ledgerhq/lumen-ui-rnative/symbols`, with `onPress` on the buttons.

## Decide

- Each prop becomes a part inside one `BannerContent`, in this order:
  `title` → `BannerTitle`, `description` → `BannerDescription`,
  `primaryAction` then `secondaryAction` → one `BannerActions`. Leave out the
  parts whose prop was not set.
- Banner no longer adds an icon. Pass the one each Banner showed, from the
  old `appearance` (no `appearance` meant `info`): `info` → `InformationFill`,
  `success` → `CheckmarkCircleFill`, `warning` → `WarningFill`, `error` →
  `DeleteCircleFill`, imported from the package's `/symbols` entry. A dynamic
  appearance needs a matching dynamic icon. Default: keep the icon.
- `appearance` maps one to one: `info` → `gray`, `success` → `green`,
  `warning` → `yellow`, `error` → `red`. A Banner without `appearance` keeps
  the same fill (`gray` is the default). A dynamic value (a variable or a ternary) needs its source
  mapped too, including any type that lists the old values.
- The description is no longer clamped to 5 lines. A selector that undoes the
  clamp (such as `[&_.line-clamp-5]:line-clamp-none`) is now useless: remove
  it. Other selectors on Banner's inner elements no longer match: style
  the part you pass instead. Default: remove the selector.
- Leave `layout` out: the old Banner is the default `card` layout.

## Verify

Zero `detect` hits, and every Banner reviewed. Typecheck passes. Each Banner shows the same color, icon,
title, text and buttons as before.
