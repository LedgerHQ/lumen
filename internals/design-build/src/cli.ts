import {
  checkDtcgStandard,
  createIconModel,
  createLottieModel,
  createTokenModel,
  LottieValidationError,
  loadTokenSources,
} from '@lumen/design-sources';
import { iconTargets, lottieTargets, tokenTargets } from './config.js';
import { checkRendered, isClean } from './core/check.js';
import { markdownReport } from './core/diffReport.js';
import type { Target } from './core/target.js';
import { renderTarget, writeRendered } from './core/writer.js';
import { sourcesDiff } from './report.js';
import { assertEveryCollectionBuilt } from './tokens/modes.js';

/**
 * `tokens` / `icons` / `lotties`: rebuild that kind's outputs from the
 * committed sources (for lotties, the `.lottie` assets in `libs/symbols`).
 * `check`: fail if any committed output differs from what the sources build
 * (a hand edit, or a source change without a rebuild). Writes nothing.
 * `report --before <dir>`: Markdown of what changed since a copy of
 * `internals/design-sources`, for the sync PR description. It never fails:
 * `check:breaking-changes` blocks a removal without a migration.
 */

type Kind = {
  load(): { warnings: string[] };
  targets: Target<never>[];
};

const KINDS: Record<string, Kind> = {
  tokens: {
    load: () => assertEveryCollectionBuilt(createTokenModel()),
    targets: tokenTargets as Target<never>[],
  },
  icons: { load: createIconModel, targets: iconTargets as Target<never>[] },
  lotties: {
    load: () => createLottieModel(),
    targets: lottieTargets as Target<never>[],
  },
};

/**
 * Lottie errors are read by designers: list them without a stack trace, and
 * return so `check` still reports the other kinds.
 */
const load = (kind: Kind): { warnings: string[] } | null => {
  try {
    return kind.load();
  } catch (error) {
    if (!(error instanceof LottieValidationError)) throw error;
    error.errors.forEach((message) => console.error(`❌ ${message}`));
    return null;
  }
};

const build = async (kind: Kind, check: boolean): Promise<boolean> => {
  const model = load(kind);
  if (!model) return false;
  model.warnings.forEach((warning) => console.warn(`⚠️ ${warning}`));

  let clean = true;
  for (const target of kind.targets) {
    const rendered = await renderTarget(target, model as never);

    if (!check) {
      const { written, deleted } = writeRendered(target, rendered);
      console.log(
        `✅ ${target.name}: ${written.length} written, ${deleted.length} deleted, ${rendered.size - written.length} unchanged`,
      );
      continue;
    }

    const report = checkRendered(target, rendered);
    if (isClean(report)) {
      console.log(`✅ ${target.name}: ${rendered.size} files up to date`);
      continue;
    }
    clean = false;
    console.error(`❌ ${target.name} is out of date with the design sources:`);
    report.changed.forEach((file) => console.error(`  changed  ${file}`));
    report.missing.forEach((file) => console.error(`  missing  ${file}`));
    report.extra.forEach((file) => console.error(`  extra    ${file}`));
  }
  return clean;
};

const command = process.argv[2];

if (command === 'report') {
  const args = process.argv.slice(3);
  const before = args[args.indexOf('--before') + 1];
  if (!args.includes('--before') || !before) {
    console.error('Usage: cli.ts report --before <dir>');
    process.exit(1);
  }
  const sections = sourcesDiff(before);
  console.log(markdownReport(sections));
  process.exit(0);
}

if (command === 'check') {
  // Our rules run as each model loads; the DTCG standard (Terrazzo) only here.
  const standard = await checkDtcgStandard(loadTokenSources());
  standard.forEach((problem) => console.error(`❌ DTCG: ${problem}`));
  let clean = standard.length === 0;
  for (const kind of Object.values(KINDS)) {
    clean = (await build(kind, true)) && clean;
  }
  if (!clean) {
    console.error(
      '\nRun `npx nx run design-build:tokens` / `:icons` / `:lotties` and commit the result; never edit generated files by hand.',
    );
  }
  process.exit(clean ? 0 : 1);
}

const kind = KINDS[command];
if (!kind) {
  console.error('Usage: cli.ts tokens | icons | lotties | check');
  process.exit(1);
}
process.exit((await build(kind, false)) ? 0 : 1);
