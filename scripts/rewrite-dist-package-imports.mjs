#!/usr/bin/env node
/**
 * Rewrite bare `@local-hosting/waystone/*` imports in built .js/.cjs to relative paths
 * so portal/yarn consumers and Vite do not depend on self-referential package resolution.
 */
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(readFileSync(join(repoRoot, 'package.json'), 'utf8'));
const SCOPE = '@local-hosting/waystone/';
const DIST_ROOTS = ['src/core/dist', 'src/ui/dist', 'src/service/dist', 'src/h3/dist'];

function pickRuntimePath(conditions) {
  if (typeof conditions === 'string') return conditions;
  return conditions?.import ?? conditions?.default ?? conditions?.require ?? null;
}

/** @param {string} exportKey e.g. ./crosswalk or ./utils/crosswalk */
function resolveExportKey(exportKey, depth = 0) {
  if (depth > 8) return null;
  const entry = pkg.exports?.[exportKey];
  if (!entry) return null;
  const runtime = pickRuntimePath(entry);
  if (typeof runtime !== 'string' || !runtime.startsWith('./')) return null;
  const abs = join(repoRoot, runtime);
  if (existsSync(abs)) return abs;
  if (pkg.exports?.[runtime]) return resolveExportKey(runtime, depth + 1);
  return null;
}

/** @param {string} subpath import after scope, e.g. core/geojson */
function resolveExportTarget(subpath) {
  return resolveExportKey(`./${subpath}`);
}

function relativeImport(fromFile, targetAbs) {
  let rel = relative(dirname(fromFile), targetAbs).replace(/\\/g, '/');
  if (!rel.startsWith('.')) rel = `./${rel}`;
  return rel;
}

function relForTarget(fromFile, targetAbs, format) {
  let rel = relativeImport(fromFile, targetAbs);
  if (format === 'cjs' && rel.endsWith('.js')) {
    const cjsCandidate = rel.slice(0, -3) + '.cjs';
    const cjsAbs = resolve(dirname(fromFile), cjsCandidate);
    if (existsSync(cjsAbs)) rel = cjsCandidate;
  }
  return rel;
}

function rewriteContent(content, fileAbs) {
  const format = fileAbs.endsWith('.cjs') ? 'cjs' : 'esm';
  let out = content;
  const patterns = [
    /from\s+["']@local-hosting\/waystone\/([^"']+)["']/g,
    /export\s+\*\s+from\s+["']@local-hosting\/waystone\/([^"']+)["']/g,
    // Skip `import(/* @vite-ignore */ '…')` — optional providers that are not in the
    // publish tarball must stay as package exports so consumer Rollup does not follow
    // missing relative paths like ../../providers/maptiler/src/index.ts.
    /import\s*\(\s*["']@local-hosting\/waystone\/([^"']+)["']\s*\)/g,
    /require\(["']@local-hosting\/waystone\/([^"']+)["']\)/g,
  ];
  for (const re of patterns) {
    out = out.replace(re, (match, subpath) => {
      const target = resolveExportTarget(subpath);
      if (!target) return match;
      // Only rewrite to relatives that land in a publishable dist tree.
      const relFromRoot = relative(repoRoot, target).replace(/\\/g, '/');
      if (!/^src\/(?:core|crosswalk|env|formats|h3|service|ui|providers\/[^/]+)\/dist\//.test(relFromRoot)) {
        return match;
      }
      let resolved = target;
      if (format === 'cjs' && target.endsWith('.js')) {
        const cjsCandidate = target.replace(/\.js$/, '.cjs');
        if (existsSync(cjsCandidate)) resolved = cjsCandidate;
      }
      const rel = relForTarget(fileAbs, resolved, format);
      return match.replace(`${SCOPE}${subpath}`, rel);
    });
  }
  return out;
}

function walkDist(dir, files = []) {
  if (!existsSync(dir)) return files;
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walkDist(full, files);
    else if (name.endsWith('.js') || name.endsWith('.cjs')) files.push(full);
  }
  return files;
}

let changed = 0;
let unresolved = 0;

for (const distRel of DIST_ROOTS) {
  const distDir = join(repoRoot, distRel);
  for (const file of walkDist(distDir)) {
    const text = readFileSync(file, 'utf8');
    if (!text.includes(SCOPE)) continue;
    const next = rewriteContent(text, file);
    if (next !== text) {
      writeFileSync(file, next, 'utf8');
      changed++;
    } else if (text.includes(SCOPE)) {
      unresolved++;
    }
  }
}

if (unresolved > 0) {
  console.warn(
    `[rewrite-dist-package-imports] ${unresolved} file(s) still contain ${SCOPE} imports (missing export target?)`,
  );
}

console.log(`[rewrite-dist-package-imports] updated ${changed} file(s)`);