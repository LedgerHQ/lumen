import { readFileSync } from 'node:fs';
import {
  CONSUMERS_DATA_PATH,
  LUMEN_PACKAGES,
  type LumenPackage,
} from '../../config.js';

export const CONSUMER_STATUSES = ['production', 'internal-tool'] as const;
export type ConsumerStatus = (typeof CONSUMER_STATUSES)[number];

export const CONSUMER_PRIORITIES = ['P1', 'P2', 'P3'] as const;
export type ConsumerPriority = (typeof CONSUMER_PRIORITIES)[number];

export type UpstreamPackage = {
  package: string;
  /** Repo that publishes the package; it is upgraded before this one. */
  repo: string;
};

export type PrConventions = {
  /** Prepended verbatim to the default title, e.g. a ticket key and separator. */
  titlePrefix?: string;
  labels?: string[];
};

export type ConsumerEntry = {
  /** Human-readable name of the consumer. */
  name?: string;
  repo: string;
  status: ConsumerStatus;
  priority?: ConsumerPriority;
  /** Default package.json to read a dependency from. */
  packageJsonPath: string;
  /** Per-package override, for monorepos where a Lumen package is declared by
   * one or several workspace package.json files (the worst status wins). */
  packageJsonPaths?: Partial<Record<LumenPackage, string[]>>;
  notes?: string;
  /** Opt-in to the automated upgrade pipeline (ADR 027). */
  eligible?: boolean;
  /** The branch Koda upgrades and targets, sent to Cairn as `ref`. Required when eligible. */
  baseBranch?: string;
  upstreamPackages?: UpstreamPackage[];
  pr?: PrConventions;
  /** The repo's CI requires a changeset file. */
  changeset?: boolean;
  /** Slack channels (name or ID) told when the upgrade PR opens. Koda must be a member. */
  slackChannels?: string[];
};

const ENTRY_KEYS = [
  'name',
  'repo',
  'status',
  'priority',
  'packageJsonPath',
  'packageJsonPaths',
  'notes',
  'eligible',
  'baseBranch',
  'upstreamPackages',
  'pr',
  'changeset',
  'slackChannels',
];
const PR_KEYS = ['titlePrefix', 'labels'];
const UPSTREAM_KEYS = ['package', 'repo'];
export const REPO_PATTERN = /^[\w.-]+\/[\w.-]+$/;

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isFilePath(value: unknown): value is string {
  return (
    typeof value === 'string' && value.length > 0 && !value.startsWith('/')
  );
}

function validatePackageJsonPaths(value: unknown): string[] {
  if (!isRecord(value)) return ['"packageJsonPaths" must be an object'];

  return Object.entries(value).flatMap(([pkg, paths]) => {
    if (!(LUMEN_PACKAGES as readonly string[]).includes(pkg)) {
      return [`"packageJsonPaths" has unknown package "${pkg}"`];
    }
    if (
      !Array.isArray(paths) ||
      paths.length === 0 ||
      !paths.every(isFilePath)
    ) {
      return [
        `"packageJsonPaths.${pkg}" must be a non-empty array of relative file paths`,
      ];
    }
    return [];
  });
}

function validateUpstreamPackages(value: unknown): string[] {
  if (!Array.isArray(value) || value.length === 0) {
    return ['"upstreamPackages" must be a non-empty array'];
  }
  return value.flatMap((item: unknown, index) => {
    const label = `"upstreamPackages[${index}]"`;
    if (!isRecord(item)) return [`${label} must be an object`];
    const errors = Object.keys(item)
      .filter((key) => !UPSTREAM_KEYS.includes(key))
      .map((key) => `${label} has unknown key "${key}"`);
    if (typeof item.package !== 'string' || item.package.length === 0) {
      errors.push(`${label}.package must be a non-empty string`);
    }
    if (typeof item.repo !== 'string' || !REPO_PATTERN.test(item.repo)) {
      errors.push(`${label}.repo must look like "Org/name"`);
    }
    return errors;
  });
}

function validatePr(value: unknown): string[] {
  if (!isRecord(value)) return ['"pr" must be an object'];
  const errors = Object.keys(value)
    .filter((key) => !PR_KEYS.includes(key))
    .map((key) => `"pr" has unknown key "${key}"`);
  if (
    value.titlePrefix !== undefined &&
    typeof value.titlePrefix !== 'string'
  ) {
    errors.push('"pr.titlePrefix" must be a string');
  }
  if (
    value.labels !== undefined &&
    !(Array.isArray(value.labels) && value.labels.every(isNonEmptyString))
  ) {
    errors.push('"pr.labels" must be an array of non-empty strings');
  }
  return errors;
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.length > 0;
}

/** Joined with commas in the run matrix, so a channel cannot contain one. */
function isSlackChannel(value: unknown): value is string {
  return typeof value === 'string' && /^[^\s,]+$/.test(value);
}

function validateEntry(entry: unknown): string[] {
  if (!isRecord(entry)) return ['must be an object'];

  const errors = Object.keys(entry)
    .filter((key) => !ENTRY_KEYS.includes(key))
    .map((key) => `unknown key "${key}"`);

  if (entry.name !== undefined && !isNonEmptyString(entry.name)) {
    errors.push('"name" must be a non-empty string');
  }
  if (typeof entry.repo !== 'string' || !REPO_PATTERN.test(entry.repo)) {
    errors.push('"repo" must look like "Org/name"');
  }
  if (!(CONSUMER_STATUSES as readonly unknown[]).includes(entry.status)) {
    errors.push(`"status" must be one of: ${CONSUMER_STATUSES.join(', ')}`);
  }
  if (
    entry.priority !== undefined &&
    !(CONSUMER_PRIORITIES as readonly unknown[]).includes(entry.priority)
  ) {
    errors.push(`"priority" must be one of: ${CONSUMER_PRIORITIES.join(', ')}`);
  }
  if (!isFilePath(entry.packageJsonPath)) {
    errors.push('"packageJsonPath" must be a non-empty relative file path');
  }
  if (entry.packageJsonPaths !== undefined) {
    errors.push(...validatePackageJsonPaths(entry.packageJsonPaths));
  }
  if (entry.notes !== undefined && typeof entry.notes !== 'string') {
    errors.push('"notes" must be a string');
  }
  for (const key of ['eligible', 'changeset'] as const) {
    if (entry[key] !== undefined && typeof entry[key] !== 'boolean') {
      errors.push(`"${key}" must be a boolean`);
    }
  }
  if (entry.baseBranch !== undefined && !isNonEmptyString(entry.baseBranch)) {
    errors.push('"baseBranch" must be a non-empty string');
  }
  if (entry.eligible === true && entry.baseBranch === undefined) {
    errors.push('"baseBranch" is required when "eligible" is true');
  }
  if (
    entry.slackChannels !== undefined &&
    !(
      Array.isArray(entry.slackChannels) &&
      entry.slackChannels.length > 0 &&
      entry.slackChannels.every(isSlackChannel)
    )
  ) {
    errors.push(
      '"slackChannels" must be a non-empty array of channel names or IDs, without spaces or commas',
    );
  }
  if (entry.upstreamPackages !== undefined) {
    errors.push(...validateUpstreamPackages(entry.upstreamPackages));
  }
  if (entry.pr !== undefined) {
    errors.push(...validatePr(entry.pr));
  }
  return errors;
}

/**
 * Upstream repos must be registered, distinct from the repo, and have no
 * upstream of their own: the pipeline runs a single upstream tier, so a chain
 * (or a cycle) would run in parallel instead of in order.
 */
function validateUpstreamRepos(entries: ConsumerEntry[]): string[] {
  const byRepo = new Map(entries.map((entry) => [entry.repo, entry]));
  return entries.flatMap((entry) =>
    (entry.upstreamPackages ?? []).flatMap(({ repo }) => {
      if (repo === entry.repo) {
        return [`${entry.repo}: "upstreamPackages" cannot reference itself`];
      }
      const upstream = byRepo.get(repo);
      if (!upstream) {
        return [
          `${entry.repo}: upstream repo "${repo}" is not in the registry`,
        ];
      }
      return upstream.upstreamPackages?.length
        ? [
            `${entry.repo}: upstream repo "${repo}" has its own "upstreamPackages"; only one upstream level is supported`,
          ]
        : [];
    }),
  );
}

/**
 * Validates instead of casting: a typo in the hand-edited registry (a
 * misspelled package key, `packageJsonPth`) would otherwise silently make a
 * package read as `not-used`. Reports every problem at once.
 */
export function parseConsumers(raw: unknown): ConsumerEntry[] {
  if (!Array.isArray(raw)) {
    throw new Error('consumers registry must be a JSON array');
  }

  const errors: string[] = [];
  const seenRepos = new Set<string>();
  raw.forEach((entry: unknown, index) => {
    const label = isRecord(entry) ? String(entry.repo) : `#${index}`;
    errors.push(
      ...validateEntry(entry).map((message) => `${label}: ${message}`),
    );
    if (isRecord(entry) && typeof entry.repo === 'string') {
      if (seenRepos.has(entry.repo)) errors.push(`${label}: duplicate repo`);
      seenRepos.add(entry.repo);
    }
  });

  if (errors.length === 0) {
    errors.push(...validateUpstreamRepos(raw as ConsumerEntry[]));
  }

  if (errors.length > 0) {
    throw new Error(
      `Invalid consumers registry:\n${errors.map((error) => `  - ${error}`).join('\n')}`,
    );
  }
  return raw as ConsumerEntry[];
}

export function loadConsumers(path = CONSUMERS_DATA_PATH): ConsumerEntry[] {
  return parseConsumers(JSON.parse(readFileSync(path, 'utf-8')));
}

export function packageJsonPathsFor(
  entry: ConsumerEntry,
  packageName: LumenPackage,
): string[] {
  return entry.packageJsonPaths?.[packageName] ?? [entry.packageJsonPath];
}

export function registryPaths(entry: ConsumerEntry): string[] {
  return [
    ...new Set([
      entry.packageJsonPath,
      ...Object.values(entry.packageJsonPaths ?? {}).flatMap((paths) => paths),
    ]),
  ];
}
