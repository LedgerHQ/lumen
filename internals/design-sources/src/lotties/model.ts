import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { strFromU8, unzipSync } from 'fflate';

/**
 * The published `.lottie` assets are also the source: design's exports are
 * committed there as is, and the modules next to them are generated.
 */
export const LOTTIES_DIR = path.resolve(
  import.meta.dirname,
  '../../../../libs/symbols/src/lotties/assets',
);

export const LOTTIE_THEMES = ['light', 'dark'] as const;
export type LottieTheme = (typeof LOTTIE_THEMES)[number];

/** What has to match between the two themes of an animation. */
export type LottieMetadata = {
  width: number;
  height: number;
  frameRate: number;
  /** Duration in frames (`op - ip`). */
  frames: number;
};

export type LottieFile = {
  /** Kebab-case: the import path and the asset name. */
  name: string;
  theme: LottieTheme;
  metadata: LottieMetadata;
};

export type LottieSource = {
  name: string;
  light: LottieFile;
  dark: LottieFile;
};

export type LottieModel = {
  animations: LottieSource[];
  warnings: string[];
};

export class LottieValidationError extends Error {
  readonly errors: string[];

  constructor(errors: string[]) {
    super(`Invalid lottie sources:\n- ${errors.join('\n- ')}`);
    this.errors = errors;
  }
}

/** The file name an asset must have: `<name>.<theme>.lottie`. */
export const lottieAssetName = (name: string, theme: LottieTheme): string =>
  `${name}.${theme}.lottie`;

/** `Cloud Sync`, `cloudSync`, `cloud_sync` → `cloud-sync`. */
const toKebabCase = (value: string): string =>
  value
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase();

/**
 * Reads `<name>.light.lottie` and the spellings design tools tend to produce
 * (`Name-Dark.lottie`, `name_light.lottie`), so a misnamed file gets the name
 * to rename it to. `null` when there is no theme.
 */
export const parseLottieFileName = (
  fileName: string,
): { name: string; theme: LottieTheme } | null => {
  const match = /^(.+?)[\s._-]+(light|dark)\.lottie$/i.exec(fileName);
  if (!match) return null;
  return {
    name: toKebabCase(match[1]),
    theme: match[2].toLowerCase() as LottieTheme,
  };
};

const isNumber = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value);

/**
 * Opens a dotLottie archive (a zip with `manifest.json` and the animation
 * JSON under `animations/` in v1, `a/` in v2) and reads the first animation,
 * the one players show by default. Throws a message naming what is wrong.
 */
export const readDotLottie = (
  bytes: Uint8Array,
): { metadata: LottieMetadata; animationCount: number } => {
  let entries: Record<string, Uint8Array>;
  try {
    entries = unzipSync(bytes, {
      filter: ({ name }) =>
        /^(manifest|(animations|a)\/[^/]+)\.json$/.test(name),
    });
  } catch {
    throw new Error('not a dotLottie archive (zip)');
  }

  const json = (entry: string): Record<string, unknown> => {
    try {
      return JSON.parse(strFromU8(entries[entry])) as Record<string, unknown>;
    } catch {
      throw new Error(`${entry} is not valid JSON`);
    }
  };

  if (!entries['manifest.json']) throw new Error('no manifest.json');
  const { animations } = json('manifest.json') as {
    animations?: { id?: unknown }[];
  };
  const id = animations?.[0]?.id;
  if (typeof id !== 'string') {
    throw new Error('manifest.json lists no animation');
  }

  const entry = [`animations/${id}.json`, `a/${id}.json`].find(
    (candidate) => entries[candidate],
  );
  if (!entry) throw new Error(`animation "${id}" is missing from the archive`);
  const { w, h, fr, ip, op, layers } = json(entry);
  if (![w, h, fr, ip, op].every(isNumber) || !Array.isArray(layers)) {
    throw new Error(
      `${entry} is not a Lottie animation (w, h, fr, ip, op, layers)`,
    );
  }

  return {
    metadata: {
      width: w as number,
      height: h as number,
      frameRate: fr as number,
      frames: (op as number) - (ip as number),
    },
    animationCount: animations?.length ?? 0,
  };
};

const loadFolder = (
  dir: string,
): { files: LottieFile[]; errors: string[]; warnings: string[] } => {
  const files: LottieFile[] = [];
  const errors: string[] = [];
  const warnings: string[] = [];
  if (!existsSync(dir)) return { files, errors, warnings };

  const entries = readdirSync(dir, { withFileTypes: true })
    .filter((entry) => !entry.name.startsWith('.'))
    .sort((a, b) => a.name.localeCompare(b.name));

  for (const entry of entries) {
    const fileName = entry.name;
    const label = path.posix.join(path.basename(dir), fileName);
    if (entry.isDirectory()) {
      errors.push(`${label}: folders are not read, put the files directly`);
      continue;
    }
    if (!fileName.toLowerCase().endsWith('.lottie')) {
      errors.push(
        `${label}: not a .lottie file. Export the animation as dotLottie, not JSON`,
      );
      continue;
    }
    const parsed = parseLottieFileName(fileName);
    if (!parsed?.name) {
      errors.push(
        `${label}: name the file <name>.light.lottie or <name>.dark.lottie`,
      );
      continue;
    }
    const expected = lottieAssetName(parsed.name, parsed.theme);
    if (fileName !== expected) {
      errors.push(`${label}: rename it ${expected}`);
      continue;
    }

    try {
      const { metadata, animationCount } = readDotLottie(
        new Uint8Array(readFileSync(path.join(dir, fileName))),
      );
      if (animationCount > 1) {
        warnings.push(
          `${label}: holds ${animationCount} animations, only the first is shown`,
        );
      }
      files.push({ ...parsed, metadata });
    } catch (error) {
      errors.push(`${label}: ${(error as Error).message}`);
    }
  }
  return { files, errors, warnings };
};

/**
 * The module is `<name>.ts` next to the first three, and the export a camelCase
 * identifier, so a reserved word would generate invalid syntax.
 */
const RESERVED_NAMES = new Set(
  `assets index types arguments await break case catch class const continue
  debugger default delete do else enum eval export extends false finally for
  function if implements import in instanceof interface let new null package
  private protected public return static super switch this throw true try
  typeof var void while with yield`.split(/\s+/),
);

const describeMetadata = ({
  width,
  height,
  frameRate,
  frames,
}: LottieMetadata): string =>
  `${width}×${height}, ${frameRate} fps, ${frames} frames`;

/**
 * Checks what the generated modules and the `LottieView` theme switch rely on.
 * Errors fail the build; a light/dark metadata mismatch is a warning, since
 * design may mean it, but it usually shows as a jump when the theme changes.
 */
const validateLottieSources = (
  files: LottieFile[],
): { animations: LottieSource[]; errors: string[]; warnings: string[] } => {
  const errors: string[] = [];
  const warnings: string[] = [];
  const byName = new Map<string, Partial<Record<LottieTheme, LottieFile>>>();
  for (const file of files) {
    byName.set(file.name, { ...byName.get(file.name), [file.theme]: file });
  }

  const animations: LottieSource[] = [];
  for (const [name, { light, dark }] of [...byName].sort(([a], [b]) =>
    a.localeCompare(b),
  )) {
    if (!/^[a-z]/.test(name) || RESERVED_NAMES.has(name)) {
      errors.push(`${name}: not usable as a module name, rename the animation`);
      continue;
    }
    if (!light || !dark) {
      errors.push(
        `${name}: missing the ${light ? 'dark' : 'light'} variant. Both themes are required`,
      );
      continue;
    }
    const mismatched = (
      Object.keys(light.metadata) as (keyof LottieMetadata)[]
    ).some((key) => light.metadata[key] !== dark.metadata[key]);
    if (mismatched) {
      warnings.push(
        `${name}: light (${describeMetadata(light.metadata)}) and dark (${describeMetadata(dark.metadata)}) differ`,
      );
    }
    animations.push({ name, light, dark });
  }
  return { animations, errors, warnings };
};

/** Loads and validates every animation in `dir`. Throws with every error listed. */
export const createLottieModel = (dir: string = LOTTIES_DIR): LottieModel => {
  const loaded = loadFolder(dir);
  const validated = validateLottieSources(loaded.files);
  const errors = [...loaded.errors, ...validated.errors];
  if (errors.length) throw new LottieValidationError(errors);

  return {
    animations: validated.animations,
    warnings: [...loaded.warnings, ...validated.warnings],
  };
};
