import type { SourceFile, Token, TokenModel } from '@lumen/design-sources';

/*
 * Which combinations of modes the targets build: the breakpoints in order,
 * every brand × theme, the single-file collections, and the collections no
 * output builds.
 */

/** Breakpoint → its `screen.*` min-width in px. */
export const breakpointMinWidths = (model: TokenModel): Map<string, number> =>
  new Map(
    model
      .tokens(model.sources.filter(({ collection }) => collection === 'screen'))
      .map((token) => [
        token.path[1],
        (model.resolve(token, model.sources) as { value: number }).value,
      ]),
  );

/**
 * The breakpoint modes, base first, ordered by their `screen.*` min-width.
 * Every target reads breakpoints from here, so a new Figma breakpoint either
 * builds everywhere or fails everywhere (until its min-width exists).
 */
export const orderedBreakpoints = (model: TokenModel): string[] => {
  const widths = breakpointMinWidths(model);
  const modes = model.modesOf('breakpoint');
  const missing = modes.filter((mode) => !widths.has(mode));
  if (missing.length) {
    throw new Error(
      `Breakpoint(s) ${missing.join(', ')} have no min-width: add them to tokens/code/screen.tokens.json`,
    );
  }
  return [...modes].sort(
    (a, b) => (widths.get(a) as number) - (widths.get(b) as number),
  );
};

/**
 * Every collection with a single file: the primitives, Figma's single-mode
 * collections (motion) and the hand-written code tokens. Selected by shape,
 * not by name, so renaming a Figma collection doesn't drop it.
 */
export const coreFiles = (model: TokenModel): SourceFile[] =>
  model.sources.filter(
    (source) =>
      model.sources.filter(({ collection }) => collection === source.collection)
        .length === 1,
  );

/** The multi-mode collections the targets combine: brand × theme, and breakpoints. */
export const BUILT_MODE_COLLECTIONS = ['theme', 'brand', 'breakpoint'];

/**
 * Multi-mode collections no output builds, and why. A new Figma collection
 * must land in one of the two lists: before this, `5.icon` and `6.spot` were
 * exported and silently never built.
 */
export const UNBUILT_COLLECTIONS: Record<string, string> = {
  icon: 'The size modes of the Figma Icon component. Its values point at per-size primitives (icon-width.*, icon-height.*…) that the outputs build, and components pick a size from props. Its few component-only values (icon-multiple, payment, dot-symbol) have no Lumen consumer yet.',
  spot: 'The size modes of the Figma Spot component. Every value points at a per-size primitive (spot-width.*, icon-width.*…) or a typography token that the outputs build.',
};

/** Throws when a multi-mode collection is neither built nor listed as unbuilt. */
export const assertEveryCollectionBuilt = (model: TokenModel): TokenModel => {
  const single = new Set(coreFiles(model).map(({ collection }) => collection));
  const unknown = model.collections
    .map(({ name }) => name)
    .filter(
      (name) =>
        !single.has(name) &&
        !BUILT_MODE_COLLECTIONS.includes(name) &&
        !(name in UNBUILT_COLLECTIONS),
    );
  if (unknown.length) {
    throw new Error(
      `No output builds the collection(s) ${unknown.join(', ')}: build them in design-build, or list them in UNBUILT_COLLECTIONS with the reason.`,
    );
  }
  return model;
};

/**
 * One combination of modes a target builds: the files to resolve against, and
 * the collections whose tokens belong to it (the rest are what it references).
 */
export type Layer = { files: SourceFile[]; own: string[] };
export type ThemeLayer = Layer & { brand: string; theme: Theme };
export type BreakpointLayer = Layer & { breakpoint: string };

/** Every output maps these two: `:root` and `.dark` on the web, `light` and `dark` in React Native. */
export const THEMES = ['dark', 'light'] as const;
export type Theme = (typeof THEMES)[number];

const isThemeList = (modes: string[]): modes is Theme[] =>
  modes.join() === THEMES.join();

/**
 * Every brand × theme. Fails when Figma's themes aren't light and dark, rather
 * than leave an output without one.
 */
export const themeLayers = (model: TokenModel): ThemeLayer[] => {
  const themes = model.modesOf('theme');
  if (!isThemeList(themes)) {
    throw new Error(
      `The theme modes must be ${THEMES.join(' and ')}, Figma has ${themes.join(', ')}: every output builds a light and a dark theme`,
    );
  }
  return model.modesOf('brand').flatMap((brand) =>
    themes.map((theme) => ({
      brand,
      theme,
      files: model.select(['primitives', 'theme', 'brand'], { theme, brand }),
      own: ['theme', 'brand'],
    })),
  );
};

/** One layer per breakpoint, in the order given (base first). */
export const breakpointLayers = (
  model: TokenModel,
  breakpoints: string[],
): BreakpointLayer[] =>
  breakpoints.map((breakpoint) => ({
    breakpoint,
    files: model.select(['primitives', 'breakpoint'], { breakpoint }),
    own: ['breakpoint'],
  }));

/** The tokens a layer defines, without the ones it only references. */
export const layerTokens = (model: TokenModel, layer: Layer): Token[] =>
  model
    .tokens(layer.files)
    .filter(({ source }) => layer.own.includes(source.collection));
