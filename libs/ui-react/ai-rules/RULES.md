# Lumen UI React - AI Assistant Rules

## About Lumen

**Lumen** (Ledger Design Language System), also known as **Lumen**, is Ledger's comprehensive design system providing:

- **UI components** available via `@ledgerhq/lumen-ui-react`
- **Design tokens** (colors, spacing, typography) available via `@ledgerhq/lumen-design-core`
- **Multiple brand themes**: available via `@ledgerhq/lumen-design-core`

## Setup Requirements

### Package Installation

- Import components from `@ledgerhq/lumen-ui-react`
- Import icons from `@ledgerhq/lumen-ui-react/symbols` (not from main package)
- Import charts from `@ledgerhq/lumen-ui-react/visualization` (not from main package)
- Import `LottieView` from `@ledgerhq/lumen-ui-react/animations/lottie` (not from main package); it needs `@lottiefiles/dotlottie-react` installed
- Import design tokens and brand themes from `@ledgerhq/lumen-design-core`
- Import `cn` from `@ledgerhq/lumen-design-core/cn` (subpath only, not the package root)

### Font Family (REQUIRED)

Lumen typography classes set `font-family: Inter` via design tokens. The consumer project must load the Inter font. Recommend Google Fonts or self-hosting.

### Tailwind Configuration (REQUIRED)

- Tailwind v4 is required. No `tailwind.config` is needed: the main stylesheet
  imports Tailwind, one Lumen brand theme, then Lumen's stylesheet:

  ```css
  @import 'tailwindcss';
  @import '@ledgerhq/lumen-design-core/themes/tailwind/ledger-live.css';
  @import '@ledgerhq/lumen-ui-react/tailwind.css';
  ```

- Brand themes: `ledger-live.css`, `enterprise.css`, `websites.css`, or
  `all-brands.css` (brand switched by a class on a parent).
- `@ledgerhq/lumen-ui-react/tailwind.css` makes Tailwind scan the compiled
  components, charts included. Do NOT add
  `./node_modules/@ledgerhq/lumen-ui-react/dist/**` as a source — that path is
  internal and may change in any release.
- The JS presets (`ledgerLivePreset`, …) are removed: replace an
  `@config` that loads one with the matching brand theme import.

### Linting

This project can lint these rules with `@ledgerhq/lumen-lint-plugin` (ESLint or oxlint). When it reports a `shadcn/*` or `better-tailwindcss/*` violation, fix it with a design token instead of disabling the rule.

### Peer Dependencies

- Dialog requires `@radix-ui/react-dialog`
- Tooltip requires `@radix-ui/react-tooltip`
- Select requires `@base-ui/react/combobox`

---

## Design Tokens

### Typography Utilities

- Do not use Tailwind Typography utilities (e.g., `font-bold`, `text-sm`, etc.)
- Use Lumen custom typography utilities:
  - `responsive-display-1` to `responsive-display-4`
  - `heading-0`, `heading-0-semi-bold` through `heading-5`, `heading-5-semi-bold`
  - `body-1`, `body-1-semi-bold` through `body-4`, `body-4-semi-bold`

### Colors and Background

- Do not use Tailwind default color palette (e.g., `text-gray-500`, `bg-blue-600`)
- Use Lumen design tokens

#### Available background Colors

- **Canvas**: `bg-canvas`, `bg-canvas-muted`, `bg-canvas-sheet`, `bg-canvas-overlay`
- **Base**: `bg-base`, `bg-base-hover`, `bg-base-pressed`
- **Base Transparent**: `bg-base-transparent`, `bg-base-transparent-hover`, `bg-base-transparent-pressed`
- **Muted**: `bg-muted`, `bg-muted-hover`, `bg-muted-pressed`
- **Muted Transparent**: `bg-muted-transparent`, `bg-muted-transparent-hover`, `bg-muted-transparent-pressed`, `bg-muted-transparent-disabled`
- **Muted Strong**: `bg-muted-strong`, `bg-muted-strong-hover`, `bg-muted-strong-pressed`
- **Accent**: `bg-accent`, `bg-accent-hover`, `bg-accent-pressed`
- **Interactive**: `bg-interactive`, `bg-interactive-hover`, `bg-interactive-pressed`
- **Status**: `bg-error`, `bg-error-strong`, `bg-error-transparent`, `bg-warning`, `bg-warning-strong`, `bg-success`, `bg-success-strong`, `bg-success-transparent`
- **Active**: `bg-active`, `bg-active-hover`, `bg-active-pressed`, `bg-active-subtle`, `bg-active-subtle-hover`, `bg-active-subtle-pressed`
- **Surface**: `bg-surface`, `bg-surface-hover`, `bg-surface-pressed`
- **Utility**: `bg-white`, `bg-black`, `bg-disabled`, `bg-disabled-strong`

#### Available Text Colors

- **Base**: `text-base`, `text-base-hover`, `text-base-pressed`
- **Muted**: `text-muted`, `text-muted-hover`, `text-muted-pressed`, `text-muted-subtle`
- **Interactive**: `text-interactive`, `text-interactive-hover`, `text-interactive-pressed`
- **Status**: `text-error`, `text-warning`, `text-success`
- **On Colors**: `text-on-accent`, `text-on-interactive`, `text-on-error-strong`, `text-on-warning`, `text-on-success-strong`
- **Utility**: `text-white`, `text-black`, `text-grey`, `text-disabled`, `text-active`

#### Available Border Colors

- **Base**: `border-base`, `border-base-hover`, `border-base-pressed`
- **Muted**: `border-muted`, `border-muted-hover`, `border-muted-pressed`, `border-muted-subtle`
- **Status**: `border-error`, `border-warning`, `border-success`
- **Interactive**: `border-focus`, `border-active`
- **Utility**: `border-black`, `border-white`, `border-disabled`

#### Available Crypto Colors

Use with `bg-crypto-*` prefix. Available tokens include: `bitcoin`, `ethereum`, `bitcoin-cash`, `litecoin`, `cardano`, `polkadot`, `solana`, `avax`, `polygon`, `cosmos`, `tezos`, `algorand`, `stellar`, `dogecoin`, `chainlink`, `uniswap`, `compound`, `dai`, `usdc`, `tether-usdt`, and many more.

#### Available Discover Colors

Use with `bg-discover-*` prefix. Available for platform integrations: `1inch`, `changelly`, `compound`, `opensea`, `paraswap`, `rarible`, `zerion`, `bitrefill`, `simplex`, `mercuryo`, `lido`, etc.

#### Colors mapping

To verify or discover additional color tokens, explore:

- Theme variables: `node_modules/@ledgerhq/lumen-design-core/themes/css/ledger-live.css` (or `enterprise`, `websites`)
- Look for CSS variables: `--color-background-*`, `--color-text-*`, `--color-border-*`, `--color-crypto-*`, `--color-discover-*`
- Utility mapping: `node_modules/@ledgerhq/lumen-design-core/themes/tailwind/theme.css` shows which Tailwind utilities each CSS variable provides

### Size (Width & Height)

- Size utilities use a **pixel-based scale** (not rem-based like default Tailwind)
- The number in each utility corresponds directly to pixels (e.g., `h-64` = `64px`, `w-160` = `160px`)
- Available size utilities:
  - Width: `w-{size}`, `min-w-{size}`, `max-w-{size}`
  - Height: `h-{size}`, `min-h-{size}`, `max-h-{size}`
  - Both: `size-{size}` (sets both width and height)
- Available size scale: `1, 2, 4, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 112, 128, 144, 160, 176, 208, 224, 256, 320, 400, 480, 560`

### Spacing (Padding, Margin, Gap)

- Spacing utilities use a **pixel-based scale** (not rem-based like default Tailwind)
- The number in each utility corresponds directly to pixels (e.g., `p-16` = `16px`, `gap-24` = `24px`)
- Available spacing utilities:
  - Padding: `p-{size}`, `px-{size}`, `py-{size}`, `pt-{size}`, `pr-{size}`, `pb-{size}`, `pl-{size}`
  - Margin: `m-{size}`, `mx-{size}`, `my-{size}`, `mt-{size}`, `mr-{size}`, `mb-{size}`, `ml-{size}`
  - Gap: `gap-{size}`, `gap-x-{size}`, `gap-y-{size}`
- Available spacing scale: `0, 1, 2, 4, 6, 8, 10, 12, 14, 16, 20, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160, 256`

#### Size & Spacing Discovery

To verify or discover additional values, explore:

- Utility mapping: `node_modules/@ledgerhq/lumen-design-core/themes/tailwind/theme.css`
- Look for CSS variables: `--spacing-*` (for padding/margin/gap) and `--size-*` (for width/height)

### Borders and Shadows

- Border radius: `rounded-sm`, `rounded-md`, `rounded-lg`, etc.
- Border width: `border` for default, `border-2` for active/emphasized states
- Drop shadows: `drop-shadow-sm`, `drop-shadow-md`, `drop-shadow-lg`, `drop-shadow-xl`, `drop-shadow-2xl`

### Gradients

- Background gradients: `bg-gradient-top`, `bg-gradient-bottom`, `bg-gradient-{crypto}`

### Tailwind Classnames Rules

- Tailwind utilities should never be concatenated
- Always use complete class names as strings
- Use conditional logic for dynamic class names
- Valid example: `className={cn("text-base", color && "bg-muted")}` ✅
- Invalid Example: `className={text-${color}}`

### Merging Classnames (`cn`)

- Compose every `className` with `cn` from `@ledgerhq/lumen-design-core/cn`. Do not write a local `twMerge(clsx(...))` helper: plain tailwind-merge misreads Lumen classes
- Put the incoming `className` last: `cn('p-16 text-base', className)`. On conflict, the later class wins
- `cn` is configured for the Lumen theme:
  - Lumen `text-*` tokens are colors, including `text-base` (`text-base` + `text-muted` → `text-muted`). Tailwind size names (`text-sm`, `text-2xl`) and arbitrary lengths (`text-[14px]`) stay font sizes, so they never drop a color. The Lumen theme emits no CSS for size names: use typography classes instead
  - Typography classes (`responsive-display-*`, `heading-*`, `body-*`) replace each other, and replace earlier `font-*`, `leading-*`, `tracking-*` and `text-*` font sizes. A later `font-*` / `leading-*` is kept as a partial override: `cn('body-2', 'font-bold')` → both
  - `bg-gradient-{name}` is a background image and coexists with `bg-*` colors. `bg-gradient-{n}` / `bg-gradient-overlay-{n}` are color tokens
- Not merged (both kept, CSS order decides): `icon-*`, `spot-*`, `z-*`, `scrollbar-*`, `mask-fade-*`, `animate-*`, and app-defined custom classes

### Responsiveness

- Keep Lumen's breakpoints unless the app asks for its own. Customize them only in CSS, never in JS
- Change one with `@theme { --breakpoint-md: 716px; }`; add one with `@theme static`, and declare its name in the `CustomBreakpoints` interface
- Style with mobile-first prefixes (`md:flex-row`)
- For behavior CSS cannot express, use `useBreakpoint('md')` for one threshold, never `window.innerWidth`
- To pick a value or a size among several, use `useBreakpointValue({ base: 40, md: 48, lg: 56 })`, not several `useBreakpoint` calls. `base` is required
- Use `useMediaQuery` only for non-width queries (height, pointer, motion)

---

## Component Pattern Examples

### Building a Card Component

```tsx
import { Button } from '@ledgerhq/lumen-ui-react';
import { ArrowRight } from '@ledgerhq/lumen-ui-react/symbols';

const Card = () => (
  <div className='bg-base border border-base rounded-lg p-16'>
    <h2 className='heading-4'>Card Title</h2>
    <p className='body-2 text-muted mt-8'>This is a description using proper spacing and typography tokens.</p>
    <Button icon={ArrowRight} className='mt-16'>
      Learn More
    </Button>
  </div>
);
```

### Building a Status Banner

```tsx
import { Banner, Button } from '@ledgerhq/lumen-ui-react';

// Info banner
<Banner
  appearance='info'
  title='New Feature Available'
  description='Check out our latest update to improve your experience'
/>

// Warning banner with actions
<Banner
  appearance='warning'
  title='Terms of Service Updated'
  description='Please review and accept the updated terms to continue'
  primaryAction={
    <Button appearance='transparent' size='sm' onClick={() => console.log('Accept')}>
      Accept
    </Button>
  }
  secondaryAction={
    <Button appearance='no-background' size='sm' onClick={() => console.log('Review')}>
      Review Later
    </Button>
  }
/>

// Error banner with close
<Banner
  appearance='error'
  title='Connection Failed'
  description='Unable to connect to the server. Please try again.'
  onClose={() => console.log('Closed')}
  closeAriaLabel='Close error banner'
/>
```

### Building a List with Interactive Items

```tsx
import { ListItem, Spot } from '@ledgerhq/lumen-ui-react';
import { ChevronRight, Settings } from '@ledgerhq/lumen-ui-react/symbols';

const InteractiveList = () => (
  <div className='flex flex-col gap-2'>
    {items.map((item) => (
      <ListItem>
        <ListItemLeading>
          <Spot icon={Settings} />
          <ListItemContent>
            <ListItemTitle>Simple composition</ListItemTitle>
            <ListItemDescription>With description</ListItemDescription>
          </ListItemContent>
        </ListItemLeading>
        <ListItemTrailing>
          <ChevronRight />
        </ListItemTrailing>
      </ListItem>
    ))}
  </div>
);
```

---

## Component Usage

### Component Imports

- Import components from `@ledgerhq/lumen-ui-react`
- Import compound components together: `Select, SelectTrigger, SelectContent, SelectItem, SelectItemText`
- Example: `import { Button, Banner, Tag } from '@ledgerhq/lumen-ui-react'`

### Available Components

Below is a complete list of all available Lumen components. Click any component name to view its documentation and interactive examples in Storybook.

- [AddressInput](https://lumen-storybook-react.ledger.com/?path=/docs/react-addressinput--docs) - Input field for cryptocurrency addresses
- [AmountDisplay](https://lumen-storybook-react.ledger.com/?path=/docs/react-amountdisplay--docs) - Display formatted amounts with currency
- [AmountInput](https://lumen-storybook-react.ledger.com/?path=/docs/react-amountinput--docs) - Input field for amount values
- [Avatar](https://lumen-storybook-react.ledger.com/?path=/docs/react-avatar--docs) - User avatar with image, initials, or placeholder
- [Banner](https://lumen-storybook-react.ledger.com/?path=/docs/react-banner--docs) - Alert and notification banners
- [Button](https://lumen-storybook-react.ledger.com/?path=/docs/react-button--docs) - Primary action button component
- [Card](https://lumen-storybook-react.ledger.com/?path=/docs/react-card--docs) - Content container card
- [Checkbox](https://lumen-storybook-react.ledger.com/?path=/docs/react-checkbox--docs) - Checkbox input for selections
- [ContentBanner](https://lumen-storybook-react.ledger.com/?path=/docs/react-contentbanner--docs) - Rich content banner with image support
- [DataTable](https://lumen-storybook-react.ledger.com/?path=/docs/react-datatable--docs) - Advanced data table with sorting and filtering
- [Dialog](https://lumen-storybook-react.ledger.com/?path=/docs/react-dialog--docs) - Modal dialog and sheet component
- [Divider](https://lumen-storybook-react.ledger.com/?path=/docs/react-divider--docs) - Visual separator line
- [Icon](https://lumen-storybook-react.ledger.com/?path=/docs/react-icon--docs) - Interface icon components
- [IconButton](https://lumen-storybook-react.ledger.com/?path=/docs/react-iconbutton--docs) - Button with icon only
- [InteractiveIcon](https://lumen-storybook-react.ledger.com/?path=/docs/react-interactiveicon--docs) - Interactive icon with states
- [Link](https://lumen-storybook-react.ledger.com/?path=/docs/react-link--docs) - Hyperlink component
- [ListItem](https://lumen-storybook-react.ledger.com/?path=/docs/react-listitem--docs) - List item with flexible composition
- [MediaBanner](https://lumen-storybook-react.ledger.com/?path=/docs/react-mediabanner--docs) - Rich media banner with image and content
- [MediaCard](https://lumen-storybook-react.ledger.com/?path=/docs/react-mediacard--docs) - Card with media content
- [MediaImage](https://lumen-storybook-react.ledger.com/?path=/docs/react-mediaimage--docs) - Image display component with loading states
- [Menu](https://lumen-storybook-react.ledger.com/?path=/docs/react-menu--docs) - Dropdown menu component
- [NavBar](https://lumen-storybook-react.ledger.com/?path=/docs/react-navbar--docs) - Top navigation bar
- [PageIndicator](https://lumen-storybook-react.ledger.com/?path=/docs/react-pageindicator--docs) - Step and page progress indicator
- [Popover](https://lumen-storybook-react.ledger.com/?path=/docs/react-popover--docs) - Popover overlay component
- [SearchInput](https://lumen-storybook-react.ledger.com/?path=/docs/react-searchinput--docs) - Search input field
- [SegmentedControl](https://lumen-storybook-react.ledger.com/?path=/docs/react-segmentedcontrol--docs) - Segmented control for toggling between views
- [Select](https://lumen-storybook-react.ledger.com/?path=/docs/react-select--docs) - Dropdown select component
- [SideBar](https://lumen-storybook-react.ledger.com/?path=/docs/react-sidebar--docs) - Side navigation panel
- [Skeleton](https://lumen-storybook-react.ledger.com/?path=/docs/react-skeleton--docs) - Loading placeholder skeleton
- [Spinner](https://lumen-storybook-react.ledger.com/?path=/docs/react-spinner--docs) - Loading spinner indicator
- [Spot](https://lumen-storybook-react.ledger.com/?path=/docs/react-spot--docs) - Icon container with background
- [Stepper](https://lumen-storybook-react.ledger.com/?path=/docs/react-stepper--docs) - Multi-step progress indicator
- [Subheader](https://lumen-storybook-react.ledger.com/?path=/docs/react-subheader--docs) - Section subheader component
- [Switch](https://lumen-storybook-react.ledger.com/?path=/docs/react-switch--docs) - Toggle switch component
- [Table](https://lumen-storybook-react.ledger.com/?path=/docs/react-table--docs) - Static data table component
- [Tag](https://lumen-storybook-react.ledger.com/?path=/docs/react-tag--docs) - Label and tag component
- [TextInput](https://lumen-storybook-react.ledger.com/?path=/docs/react-textinput--docs) - Text input field
- [Tile](https://lumen-storybook-react.ledger.com/?path=/docs/react-tile--docs) - Content container tile
- [TileButton](https://lumen-storybook-react.ledger.com/?path=/docs/react-tilebutton--docs) - Interactive tile button
- [Tooltip](https://lumen-storybook-react.ledger.com/?path=/docs/react-tooltip--docs) - Tooltip overlay component

### Icons

[View all available icons in Storybook →](https://lumen-storybook-react.ledger.com/?path=/docs/react-icon--docs)

- Always import icons from `/symbols` entry point
- Import: `import { ArrowRight, CheckCircle } from '@ledgerhq/lumen-ui-react/symbols'`
- Use as components: `<ArrowRight size={20} />`
- Pass as props: `<Button icon={ArrowRight}>Label</Button>`
- Available sizes: 12, 16, 20, 24, 32, 40, 48, 56

### Compound Components

Import all parts together:

```tsx
// Select
import { Select, SelectTrigger, SelectContent, SelectItem, SelectItemText } from '@ledgerhq/lumen-ui-react';

// Dialog
import { Dialog, DialogTrigger, DialogContent, DialogHeader } from '@ledgerhq/lumen-ui-react';

// Tooltip
import { Tooltip, TooltipTrigger, TooltipContent } from '@ledgerhq/lumen-ui-react';
```

### Dark Mode

- Lumen components support dark mode automatically via CSS custom properties
- Enable by adding `dark` class to root element: `<html className="dark">`
- No component-level changes needed

---

## Figma Integration

Use these rules when extracting components from Figma designs.

### Token to Tailwind Mapping

Combine the Tailwind prefix for the CSS property with the unique part of the token name.
Use ONLY the unique part after the last hyphen of the CSS variable name.

#### Background Colors

- Figma shows: `background-color: var(--background-base);`
- Result: `bg-base` (NOT `bg-background-base`)

#### Text Colors

- Figma shows: `color: var(--text-on-accent);`
- Result: `text-on-accent` (NOT `text-text-on-accent`)

#### Border Colors

- Figma shows: `border-color: var(--border-muted);`
- Result: `border-muted` (NOT `border-border-muted`)

#### Spacing

- Figma shows: `padding: var(--spacing-16);`
- Result: `p-16` (NOT `p-spacing-16`)

- Figma shows: `margin: var(--spacing-8);`
- Result: `m-8` (NOT `m-spacing-8`)

#### Border Radius

- Figma shows: `border-radius: var(--radius-lg);`
- Result: `rounded-lg` (NOT `rounded-radius-lg`)

#### Border Width

- Figma shows: `border-width: var(--border-width);`
- Result: `border` (NOT `border-width`)

- Figma shows: `border-width: var(--border-width-active);`
- Result: `border-2` (NOT `border-width-active`)

#### Typography Styles

- Figma shows: a comment with the style name, like `/* body/3 */`
- Transform: replace `/` with `-`
- Result: `body-3` (transform `body/3` → `body-3`)
- Example: `/* heading/2-semi-bold */` → `heading-3-semi-bold`
