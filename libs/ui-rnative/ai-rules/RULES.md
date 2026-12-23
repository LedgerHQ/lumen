# Lumen UI React Native - AI Assistant Rules

## About Lumen

**Lumen** (Ledger Design Language System), also known as **Lumen**, is Ledger's comprehensive design system providing:

- **UI components** available via `@ledgerhq/lumen-ui-rnative`
- **Design tokens** (colors, spacing, typography) available via `@ledgerhq/lumen-design-core`
- **Multiple brand themes**: available via `@ledgerhq/lumen-design-core`

## Setup Requirements

### Package Installation

- Import components from `@ledgerhq/lumen-ui-rnative`
- Import icons from `@ledgerhq/lumen-ui-rnative/symbols` (not from main package)
- Import charts from `@ledgerhq/lumen-ui-rnative/visualization` (not from main package)
- Import `LottieView` from `@ledgerhq/lumen-ui-rnative/animations/lottie` (not from main package); it needs `lottie-react-native` installed and a native rebuild
- Import design tokens and brand themes from `@ledgerhq/lumen-design-core`

### Font Family (REQUIRED)

Lumen typography tokens set `fontFamily: 'Inter'`. The consumer project must load the Inter font with all required weight variants. On Android, Lumen appends weight suffixes to the font family name, so font files must be named accordingly (`Inter`, `Inter-Medium`, `Inter-SemiBold`, `Inter-Bold`).

---

## Available React Native Components

Below is a complete list of all available Lumen React Native components. Click any component name to view its documentation and interactive examples in Storybook.

**Components:**

- [Button](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-button--docs) - Primary action button component
- [CardButton](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-cardbutton--docs) - Card-style interactive button
- [IconButton](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-iconbutton--docs) - Button with icon only
- [InteractiveIcon](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-interactiveicon--docs) - Interactive icon with states
- [Link](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-link--docs) - Hyperlink component
- [TileButton](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-tilebutton--docs) - Interactive tile button
- [AmountDisplay](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-amountdisplay--docs) - Display formatted amounts with currency
- [Avatar](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-avatar--docs) - User avatar with image, initials, or placeholder
- [Banner](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-banner--docs) - Alert and notification banners
- [ContentBanner](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-contentbanner--docs) - Rich content banner with image support
- [MediaBanner](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-mediabanner--docs) - Rich media banner with image and content
- [MediaCard](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-mediacard--docs) - Card with media content
- [MediaImage](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-mediaimage--docs) - Image display component with loading states
- [PageIndicator](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-pageindicator--docs) - Step and page progress indicator
- [Skeleton](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-skeleton--docs) - Loading placeholder skeleton
- [Spinner](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-spinner--docs) - Loading spinner indicator
- [Spot](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-spot--docs) - Icon container with background
- [Stepper](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-stepper--docs) - Multi-step progress indicator
- [Subheader](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-subheader--docs) - Section subheader component
- [Tag](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-tag--docs) - Label and tag component
- [Tooltip](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-tooltip--docs) - Tooltip overlay component
- [BottomSheet](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-bottomsheet--docs) - Bottom sheet modal component
- [Card](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-card--docs) - Content container card
- [ListItem](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-listitem--docs) - List item with flexible composition
- [Tile](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-tile--docs) - Content container tile
- [AddressInput](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-addressinput--docs) - Input field for cryptocurrency addresses
- [AmountInput](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-amountinput--docs) - Input field for amount values
- [SearchInput](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-searchinput--docs) - Search input field
- [TextInput](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-textinput--docs) - Text input field
- [Divider](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-divider--docs) - Visual separator line
- [NavBar](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-navbar--docs) - Top navigation bar
- [SegmentedControl](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-segmentedcontrol--docs) - Segmented control for toggling between views
- [TabBar](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-tabbar--docs) - Bottom tab navigation bar
- [Checkbox](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-checkbox--docs) - Checkbox input for selections
- [Switch](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-switch--docs) - Toggle switch component

**Symbols:**

- [Icon](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-icon--docs) - Interface icon components

**Utility Components:**

- [Box](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-box--docs) - Layout container with style props
- [LinearGradient](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-lineargradient--docs) - Linear gradient component
- [Pressable](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-pressable--docs) - Pressable wrapper with visual feedback
- [RadialGradient](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-radialgradient--docs) - Radial gradient component
- [Text](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-text--docs) - Text component with style props

### Icons

[View all available icons in Storybook →](https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-icon--docs)

- Always import icons from `/symbols` entry point
- Import: `import { ArrowRight, CheckCircle } from '@ledgerhq/lumen-ui-rnative/symbols'`
- Use as components: `<ArrowRight size={20} />`
- Pass as props: `<Button icon={ArrowRight}>Label</Button>`
- Available sizes: 12, 16, 20, 24, 32, 40, 48, 56

---

## React Native Style System

Lumen React Native uses a custom style system called `lx` that provides type-safe access to design tokens.

Explore the complete theme reference:

- [Colors](https://lumen-storybook-rn.ledger.com/?path=/docs/style-system-theme-colors--docs) - Semantic color tokens for background, text, and borders
- [Spacings](https://lumen-storybook-rn.ledger.com/?path=/docs/style-system-theme-spacings--docs) - Spacing scale for padding, margin, and gaps
- [Sizes](https://lumen-storybook-rn.ledger.com/?path=/docs/style-system-theme-sizes--docs) - Size tokens for width and height
- [Shadows](https://lumen-storybook-rn.ledger.com/?path=/docs/style-system-theme-shadows--docs) - Elevation shadow styles
- [Border Width](https://lumen-storybook-rn.ledger.com/?path=/docs/style-system-theme-border-width--docs) - Border width tokens
- [Border Radius](https://lumen-storybook-rn.ledger.com/?path=/docs/style-system-theme-border-radius--docs) - Border radius tokens

### Style System Usage

- [Style System](https://lumen-storybook-rn.ledger.com/?path=/docs/style-system-style-system--docs) - high level guidelines
- [useTheme](https://lumen-storybook-rn.ledger.com/?path=/docs/style-system-usetheme--docs) - useTheme hook
- [useStyleSheet](https://lumen-storybook-rn.ledger.com/?path=/docs/style-system-usestylesheet--docs) - useStyleSheet
- [lx property](https://lumen-storybook-rn.ledger.com/?path=/docs/style-system-lx--docs) - lx property

---

## Design Tokens

### Colors

Use Lumen design tokens -- do not use default React Native color values.

#### Available Background Colors

- **Canvas**: `canvas`, `canvas-muted`, `canvas-sheet`, `canvas-overlay`
- **Base**: `base`, `base-hover`, `base-pressed`
- **Base Transparent**: `base-transparent`, `base-transparent-hover`, `base-transparent-pressed`
- **Muted**: `muted`, `muted-hover`, `muted-pressed`
- **Muted Transparent**: `muted-transparent`, `muted-transparent-hover`, `muted-transparent-pressed`, `muted-transparent-disabled`
- **Muted Strong**: `muted-strong`, `muted-strong-hover`, `muted-strong-pressed`
- **Accent**: `accent`, `accent-hover`, `accent-pressed`
- **Interactive**: `interactive`, `interactive-hover`, `interactive-pressed`
- **Status**: `error`, `error-strong`, `error-transparent`, `warning`, `warning-strong`, `success`, `success-strong`, `success-transparent`
- **Active**: `active`, `active-hover`, `active-pressed`, `active-subtle`, `active-subtle-hover`, `active-subtle-pressed`
- **Surface**: `surface`, `surface-hover`, `surface-pressed`
- **Utility**: `white`, `black`, `disabled`, `disabled-strong`

#### Available Text Colors

- **Base**: `base`, `base-hover`, `base-pressed`
- **Muted**: `muted`, `muted-hover`, `muted-pressed`, `muted-subtle`
- **Interactive**: `interactive`, `interactive-hover`, `interactive-pressed`
- **Status**: `error`, `warning`, `success`
- **On Colors**: `on-accent`, `on-interactive`, `on-error-strong`, `on-warning`, `on-success-strong`
- **Utility**: `white`, `black`, `grey`, `disabled`, `active`

#### Available Border Colors

- **Base**: `base`, `base-hover`, `base-pressed`
- **Muted**: `muted`, `muted-hover`, `muted-pressed`, `muted-subtle`
- **Status**: `error`, `warning`, `success`
- **Interactive**: `focus`, `active`
- **Utility**: `black`, `white`, `disabled`

### Dark Mode

- Lumen components support dark mode automatically via the theme provider
- No component-level changes needed
