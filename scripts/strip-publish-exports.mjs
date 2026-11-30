#!/usr/bin/env node
/**
 * Remove monorepo-only export conditions before npm pack.
 * Consumer tarballs ship slice dist trees only (see check-publish-pack.mjs).
 */
import { existsSync } from 'node:fs';
import { join } from 'node:path';

/** Matches paths that may appear in the npm pack allowlist. */
export const PUBLISH_DIST_PREFIX =
  /^src\/(?:core|crosswalk|env|formats|h3|service|ui|providers\/[^/]+)\/dist\//;

export function isPublishDistPath(relPath) {
  if (typeof relPath !== 'string' || !relPath.startsWith('./')) return false;
  return PUBLISH_DIST_PREFIX.test(relPath.replace(/^\.\//, ''));
}

export function pathExistsInRepo(repoRoot, relPath) {
  return existsSync(join(repoRoot, relPath));
}

export function pickDistRuntime(conditions) {
  if (!conditions || typeof conditions !== 'object') return null;
  return conditions.import ?? conditions.default ?? conditions.require ?? null;
}

export function distTypesPathFromRuntime(runtimePath) {
  if (typeof runtimePath !== 'string' || !isPublishDistPath(runtimePath)) return null;
  if (runtimePath.endsWith('.js')) return runtimePath.replace(/\.js$/, '.d.ts');
  if (runtimePath.endsWith('.mjs')) return runtimePath.replace(/\.mjs$/, '.d.ts');
  if (runtimePath.endsWith('.cjs')) return runtimePath.replace(/\.cjs$/, '.d.ts');
  return null;
}

export function fixMisplacedRequirePath(relPath) {
  if (typeof relPath !== 'string' || !relPath.includes('/dist/esm/') || !relPath.endsWith('.cjs')) {
    return relPath;
  }
  return relPath.replace('/dist/esm/', '/dist/cjs/');
}

function resolveExportEntry(exportsMap, entry, depth = 0) {
  if (depth > 8 || entry == null) return entry;
  if (typeof entry === 'string' && entry.startsWith('./') && exportsMap[entry]) {
    return resolveExportEntry(exportsMap, exportsMap[entry], depth + 1);
  }
  return entry;
}

export function exportEntryShippable(exportsMap, subpath, repoRoot) {
  const entry = resolveExportEntry(exportsMap, exportsMap[subpath]);
  if (!entry || typeof entry !== 'object' || Array.isArray(entry)) return false;
  const runtime = pickDistRuntime(entry);
  return (
    typeof runtime === 'string' &&
    isPublishDistPath(runtime) &&
    pathExistsInRepo(repoRoot, runtime)
  );
}

/**
 * @param {Record<string, unknown>} exportsMap
 * @param {string} repoRoot
 * @returns {{ exports: Record<string, unknown>; changed: number }}
 */
export function stripPublishExports(exportsMap, repoRoot) {
  const exports = structuredClone(exportsMap);
  let changed = 0;

  for (const value of Object.values(exports)) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) continue;

    if ('source' in value) {
      delete value.source;
      changed += 1;
    }

    const runtime = pickDistRuntime(value);

    for (const [condition, path] of Object.entries(value)) {
      if (typeof path !== 'string' || !path.startsWith('./')) continue;
      if (condition === 'require') {
        const fixed = fixMisplacedRequirePath(path);
        if (fixed !== path) {
          value[condition] = fixed;
          changed += 1;
          continue;
        }
      }
      if (condition === 'development' || condition === 'types') {
        const shippable = isPublishDistPath(path) && pathExistsInRepo(repoRoot, path);
        if (shippable) continue;
        if (condition === 'development' && typeof runtime === 'string') {
          value.development = runtime;
          changed += 1;
        } else {
          delete value[condition];
          changed += 1;
        }
      }
    }

    const typesFromRuntime = runtime ? distTypesPathFromRuntime(runtime) : null;
    if (typesFromRuntime) {
      const had = value.types;
      value.types = typesFromRuntime;
      if (had !== typesFromRuntime) changed += 1;
    }
  }

  const removed = [];
  for (const key of Object.keys(exports)) {
    if (key === '.') continue;
    if (exportEntryShippable(exports, key, repoRoot)) continue;
    const entry = exports[key];
    if (typeof entry === 'string' && entry.startsWith('./')) continue;
    delete exports[key];
    removed.push(key);
    changed += 1;
  }
  if (removed.length > 0) {
    console.log(
      `[strip-publish-exports] dropped ${removed.length} subpath(s) with no publish dist: ${removed.join(', ')}`,
    );
  }

  return { exports, changed };
}