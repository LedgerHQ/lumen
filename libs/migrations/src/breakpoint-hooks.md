---
changes:
  # Additive: nothing breaks. `review` lists the app's own hooks, without failing.
  - change: changed
    surface: export
    ref: '@ledgerhq/lumen-ui-react#useBreakpoint'
    signal: silent
    detect:
      - { pattern: '\b(?:function|const)\s+use(?:Is(?:Mobile|Tablet|Desktop)|MediaQuer(?:y|ies)|MatchMedia|WindowSize|(?:Responsive)?Breakpoints?)\b', expect: review }
      - { pattern: '\bwindow\.innerWidth\s*[<>]', expect: review }
  - change: changed
    surface: export
    ref: '@ledgerhq/lumen-ui-react#useBreakpointValue'
    signal: silent
    detect:
      - { pattern: '\((?:min|max)-width:[^)]*\)[''"`]', expect: review }
---

Lumen now has `useBreakpoint`, `useBreakpointValue` and `useMediaQuery`. They
follow the app's CSS breakpoints. Replace the app's own hooks with them.

## Before → after

One threshold, in an app that renders only in the browser. A server-rendered app
keeps this hook: it returns `false` on the server (wide layout), while
`!useBreakpoint('md')` returns `true` there (narrow layout), which changes the
first paint.

```tsx before
export function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const update = () => setIsMobile(window.innerWidth < 768);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return isMobile;
}
```

```tsx after
import { useBreakpoint } from '@ledgerhq/lumen-ui-react';

export function useIsMobile() {
  return !useBreakpoint('md');
}
```

Several sizes, or a prop that depends on the size:

```tsx before
const isTablet = useMediaQuery('(min-width: 768px)');
const isDesktop = useMediaQuery('(min-width: 1024px)');
const size = isDesktop ? 'desktop' : isTablet ? 'tablet' : 'mobile';
const iconSize = isDesktop ? 56 : isTablet ? 48 : 40;
```

```tsx after
import { useBreakpointValue } from '@ledgerhq/lumen-ui-react';

const size = useBreakpointValue({ base: 'mobile', md: 'tablet', lg: 'desktop' });
const iconSize = useBreakpointValue({ base: 40, md: 48, lg: 56 });
```

## Decide

- Nothing is broken, so the app works without this. Default: migrate each hook
  that reads the viewport width. Keep its name and return value, and change only
  its body, so its callers stay as they are.
- `isMobile` can mean the device or the host app (user agent, wallet info, URL
  parameter), not a width. Default: leave those hooks alone.
- Never move a threshold. If the app's width is not a Lumen breakpoint, declare
  it in the app's CSS with `@theme static { --breakpoint-desktop: 710px; }` and
  add its name to the `CustomBreakpoints` interface. If the app still sets its
  breakpoints in a JS Tailwind config, leave the hook and report it.
- `max-width` includes its value: `(max-width: 767px)` is `!useBreakpoint('md')`,
  but `(max-width: 768px)` also matches at 768px. Default: use the breakpoint,
  which agrees with the Tailwind prefix, and report the 1px change.
- One yes or no question: `useBreakpoint`. One value among several:
  `useBreakpointValue`. Two unrelated questions stay two `useBreakpoint` calls.
- A size that only picks class names needs no hook. Default: use Tailwind
  prefixes when the edit is local, else leave it.
- On a server-rendered page, the hooks return `false` or `base` until hydration.
  Default: leave a hook whose server value is the wide layout, like the
  `useIsMobile` above, and report it.
- The hooks read the CSS variables kept by
  `@import '@ledgerhq/lumen-ui-react/tailwind.css'`. Add it if it is missing.
- Queries that are not a width (motion, pointer, color scheme): use
  `useMediaQuery` from Lumen, with the same query.

## Verify

Every hit reviewed: replaced, or left for a reason above. Typecheck passes. Unit
tests that set `window.innerWidth` now need to stub `window.matchMedia`, which
jsdom does not have. In the app, resize across each threshold: the layout
switches at the same width as before.
