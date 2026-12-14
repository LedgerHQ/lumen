import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { filesUnder } from './files.ts';

type Manifest = {
  name?: string;
  version?: string;
  exports?: Record<string, unknown>;
  peerDependencies?: Record<string, string>;
  peerDependenciesMeta?: Record<string, { optional?: boolean }>;
};

/** The parsed `package.json` of an unpacked package. */
export function readManifest(root: string): Manifest {
  return JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
}

/** The version of an unpacked package. */
export function manifestVersion(root: string): string {
  const { version } = readManifest(root);
  if (version === undefined) throw new Error(`${root} has no version`);
  return version;
}

/** Peers a consumer may leave uninstalled. */
export function optionalPeers(root: string): string[] {
  const meta = readManifest(root).peerDependenciesMeta ?? {};
  return Object.keys(meta)
    .filter((peer) => meta[peer]?.optional === true)
    .sort();
}

/** The `types` path of an `exports` target, if it has one. */
function typesPath(target: unknown): string | undefined {
  const types =
    typeof target === 'object' && target !== null
      ? (target as { types?: unknown }).types
      : undefined;
  return typeof types === 'string' ? types : undefined;
}

/** Entry point → its `.d.ts`, from `exports`. */
export function typeEntries(root: string): Record<string, string> {
  const { exports = {} } = readManifest(root);
  return Object.fromEntries(
    Object.entries(exports).flatMap(([key, target]) => {
      const path = typesPath(target);
      return path === undefined || key.includes('*')
        ? []
        : [[key, resolve(root, path)]];
    }),
  );
}

/** The subpaths one `./key/*` → `./dir/*.ext` export serves. */
function wildcardSubpaths(root: string, key: string, target: string): string[] {
  const [dir, suffix = ''] = target.split('*');
  const base = resolve(root, dir);
  if (!existsSync(base)) return [];
  return filesUnder(base)
    .filter((path) => path.endsWith(suffix))
    .map((path) =>
      key.replaceAll(
        '*',
        path.slice(base.length + 1, path.length - suffix.length),
      ),
    );
}

/** The runtime path of an `exports` target, plain or conditional. */
function runtimePath(target: unknown): string | undefined {
  if (typeof target === 'string') return target;
  if (typeof target !== 'object' || target === null) return undefined;
  const { default: fallback, import: esm } = target as Record<string, unknown>;
  const path = fallback ?? esm;
  return typeof path === 'string' ? path : undefined;
}

/** Subpaths served by wildcard exports (`./symbols/apex.svg`, `./icons/apex`). */
function wildcardFiles(
  exports: Record<string, unknown>,
  root: string,
): string[] {
  return Object.entries(exports).flatMap(([key, target]) => {
    const path = runtimePath(target);
    return key.includes('*') && path !== undefined
      ? wildcardSubpaths(root, key, path)
      : [];
  });
}

/** Plain export paths without types (`./tailwind.css`), `./package.json` excluded. */
function untypedEntries(exports: Record<string, unknown>): string[] {
  return Object.entries(exports)
    .filter(([key, target]) => !key.includes('*') && !typesPath(target))
    .map(([key]) => key)
    .filter((key) => key !== './package.json');
}

/** Subpaths consumers import as files: wildcard matches and untyped entries. */
export function servedFiles(root: string): string[] {
  const { exports = {} } = readManifest(root);
  return [...wildcardFiles(exports, root), ...untypedEntries(exports)].sort();
}
