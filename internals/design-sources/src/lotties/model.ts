import { readdirSync, readFileSync } from 'node:fs';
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

export type LottieModel = {
  /** Kebab-case names: the import path and the asset name. */
  animations: string[];
  warnings: string[];
};

export class LottieValidationError extends Error {
  readonly errors: string[];

  constructor(errors: string[]) {
    super(`Invalid lottie sources:\n- ${errors.join('\n- ')}`);
    this.errors = errors;
  }
}

const FILE_NAME = /^([a-z][a-z0-9]*(?:-[a-z0-9]+)*)\.(light|dark)\.lottie$/;

/**
 * The module is `<name>.ts` next to the hand-written `types.ts`, and the
 * export a camelCase identifier, so a reserved word would be invalid syntax.
 */
const RESERVED_NAMES = new Set(
  `types arguments await break case catch class const continue debugger
  default delete do else enum eval export extends false finally for function
  if implements import in instanceof interface let new null package private
  protected public return static super switch this throw true try typeof var
  void while with yield`.split(/\s+/),
);

const isNumber = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value);

/**
 * Opens a dotLottie archive (a zip with `manifest.json` and the animation
 * JSON under `animations/` in v1, `a/` in v2) and describes its first
 * animation, the one players show: `76×76, 60 fps, 48 frames`. Throws a
 * message naming what is wrong.
 */
export const describeDotLottie = (bytes: Uint8Array): string => {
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
      throw new Error(`${entry} is missing or not valid JSON`);
    }
  };

  const { animations } = json('manifest.json') as {
    animations?: { id?: unknown }[];
  };
  const id = animations?.[0]?.id;
  if (typeof id !== 'string') {
    throw new Error('manifest.json lists no animation');
  }

  const entry = entries[`a/${id}.json`]
    ? `a/${id}.json`
    : `animations/${id}.json`;
  const { w, h, fr, ip, op, layers } = json(entry);
  if (![w, h, fr, ip, op].every(isNumber) || !Array.isArray(layers)) {
    throw new Error(
      `${entry} is not a Lottie animation (w, h, fr, ip, op, layers)`,
    );
  }
  return `${w}×${h}, ${fr} fps, ${(op as number) - (ip as number)} frames`;
};

/**
 * Loads and validates every animation in `dir`, and throws with every error
 * listed. Light and dark differing in size, frame rate or duration is only a
 * warning, since design may mean it, but it shows as a jump on theme change.
 */
export const createLottieModel = (dir: string = LOTTIES_DIR): LottieModel => {
  const errors: string[] = [];
  const warnings: string[] = [];
  const themes = new Map<string, { light?: string; dark?: string }>();
  // Already reported: a broken file shouldn't also read as a missing theme.
  const broken = new Set<string>();

  for (const fileName of readdirSync(dir).sort()) {
    if (fileName.startsWith('.')) continue;
    const label = `${path.basename(dir)}/${fileName}`;
    const match = FILE_NAME.exec(fileName);
    if (!match) {
      errors.push(
        `${label}: name it <name>.light.lottie or <name>.dark.lottie, <name> in kebab-case, exported as dotLottie (not JSON)`,
      );
      continue;
    }
    const [, name, theme] = match;
    try {
      const summary = describeDotLottie(readFileSync(path.join(dir, fileName)));
      themes.set(name, { ...themes.get(name), [theme]: summary });
    } catch (error) {
      errors.push(`${label}: ${(error as Error).message}`);
      broken.add(name);
    }
  }

  for (const [name, { light, dark }] of themes) {
    if (broken.has(name)) continue;
    if (RESERVED_NAMES.has(name)) {
      errors.push(`${name}: not usable as a module name, rename the animation`);
    } else if (!light || !dark) {
      errors.push(`${name}: missing the ${light ? 'dark' : 'light'} theme`);
    } else if (light !== dark) {
      warnings.push(`${name}: light (${light}) and dark (${dark}) differ`);
    }
  }
  if (errors.length) throw new LottieValidationError(errors);

  return { animations: [...themes.keys()].sort(), warnings };
};
