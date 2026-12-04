import type { IconModel, TokenModel } from '@lumen/design-sources';
import type { Target } from './core/target.js';
import { symbolComponentsTarget } from './icons/components.js';
import { symbolModulesTarget, symbolSvgsTarget } from './icons/svgs.js';
import { cnClassesTarget } from './tokens/cnClasses.js';
import { codeSyntaxTarget } from './tokens/codeSyntax.js';
import { cssThemesTarget } from './tokens/cssThemes.js';
import { cssVarNamesTarget } from './tokens/cssVarNames.js';
import { jsTarget } from './tokens/js.js';
import { tailwindTarget } from './tokens/tailwind.js';

/**
 * Every output folder, workspace-relative. This file is the only place the
 * build's coupling to `libs/*` (and to sync-figma's input) is declared.
 */
export const outputPaths = {
  /** The `CSSVarName` type `cssVar` checks names against. */
  cssVarNames: 'libs/design-core/src/lib/generated/css',
  /** The typography class steps `cn` merges. */
  cnClasses: 'libs/design-core/src/lib/generated/cn',
  js: 'libs/design-core/src/lib/generated/js',
  /** Published as `@ledgerhq/lumen-design-core/themes/css/*.css`. */
  cssThemes: 'libs/design-core/themes/css',
  /** Published as `@ledgerhq/lumen-design-core/themes/tailwind/*.css`, next to the hand-written `lumen.css`. */
  tailwind: 'libs/design-core/themes/tailwind',
  /** Read by sync-figma `code-syntax`, which uploads it to Figma. */
  codeSyntax: 'internals/design-build/generated',
  reactSymbols: 'libs/ui-react/src/lib/Components/symbols',
  reactNativeSymbols: 'libs/ui-rnative/src/lib/Components/symbols',
  /** Published as `@ledgerhq/lumen-symbols/icons/<name>.svg`. */
  symbolSvgs: 'libs/symbols/icons',
  /** Built to `@ledgerhq/lumen-symbols/icons/<name>` (an ES module exporting the SVG string). */
  symbolModules: 'libs/symbols/src/icons',
};

export const tokenTargets: Target<TokenModel>[] = [
  cssVarNamesTarget(outputPaths.cssVarNames),
  cnClassesTarget(outputPaths.cnClasses),
  cssThemesTarget(outputPaths.cssThemes),
  jsTarget(outputPaths.js, '../../tokens/types.js'),
  codeSyntaxTarget(outputPaths.codeSyntax),
  tailwindTarget(outputPaths.tailwind, '../css'),
];

export const iconTargets: Target<IconModel>[] = [
  symbolComponentsTarget({
    name: 'react-symbols',
    outDir: outputPaths.reactSymbols,
    templatePath: `${outputPaths.reactSymbols}/utils/icon-template.ts`,
    native: false,
  }),
  symbolComponentsTarget({
    name: 'react-native-symbols',
    outDir: outputPaths.reactNativeSymbols,
    templatePath: `${outputPaths.reactNativeSymbols}/utils/icon-template.ts`,
    native: true,
  }),
  symbolSvgsTarget(outputPaths.symbolSvgs),
  symbolModulesTarget(outputPaths.symbolModules),
];
