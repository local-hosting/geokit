import { copyFile, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { transformSync } from 'esbuild';

/** Dual ESM/CJS build via tsup; declarations via tsc (tsup dts OOMs at ~290 entries). */

const geokitRoot = join(fileURLToPath(new URL('.', import.meta.url)), '..');

const ASSET_EXTENSIONS = ['.js', '.json', '.css', '.cjs'];

function hasAssetExtension(importPath) {
  return ASSET_EXTENSIONS.some((ext) => importPath.endsWith(ext));
}

/** Prefer a sibling `.js` file when both `name.js` and `name/` exist (e.g. elements-lite). */
function relativeEsmImportSuffix(fileDir, importPath) {
  const siblingModule = `${importPath}.js`;
  const siblingFile = join(fileDir, siblingModule);
  if (existsSync(siblingFile) && statSync(siblingFile).isFile()) {
    return siblingModule;
  }
  const resolvedPath = join(fileDir, importPath);
  if (existsSync(resolvedPath) && statSync(resolvedPath).isDirectory()) {
    return `${importPath}/index.js`;
  }
  return siblingModule;
}

/** @param {Set<string>} ignore relative paths under src/ */
function srcEntries(ignore = new Set()) {
  /** @param {string} dir @returns {string[]} */
  function walk(dir) {
    /** @type {string[]} */
    const entries = [];
    for (const name of readdirSync(dir)) {
      const full = join(dir, name);
      const rel = relative(geokitRoot, full).replace(/\\/g, '/');
      if (ignore.has(rel)) continue;
      if (statSync(full).isDirectory()) {
        entries.push(...walk(full));
      } else if (name.endsWith('.ts') && !name.endsWith('.d.ts')) {
        entries.push(rel);
      }
    }
    return entries;
  }
  const ignoreDirs = new Set(['config', 'tests', 'dist', 'node_modules']);
  /** @param {string} dir @returns {string[]} */
  function walkSlice(dir, isSliceRoot = dir === geokitRoot) {
    /** @type {string[]} */
    const entries = [];
    for (const name of readdirSync(dir)) {
      if (isSliceRoot && ignoreDirs.has(name)) continue;
      const full = join(dir, name);
      const rel = relative(geokitRoot, full).replace(/\\/g, '/');
      if (ignore.has(rel)) continue;
      if (statSync(full).isDirectory()) {
        entries.push(...walkSlice(full, false));
      } else if (name.endsWith('.ts') && !name.endsWith('.d.ts')) {
        entries.push(rel);
      }
    }
    return entries;
  }
  return walkSlice(geokitRoot);
}

const cjsIgnore = new Set(['src/utils/performance/worker-pool.ts']);

async function copyDirCss(srcDir, destDir) {
  await mkdir(destDir, { recursive: true });
  for (const name of readdirSync(srcDir)) {
    const from = join(srcDir, name);
    const to = join(destDir, name);
    if (statSync(from).isDirectory()) {
      await copyDirCss(from, to);
    } else if (name.endsWith('.css')) {
      await copyFile(from, to);
    }
  }
}

async function copyThemeCss() {
  const themeSrc = join(geokitRoot, 'tokens/theme.css');
  for (const dest of [
    join(geokitRoot, 'dist/ui/theme.css'),
    join(geokitRoot, 'dist/esm/ui/theme.css'),
    join(geokitRoot, 'dist/esm/theme.css'),
  ]) {
    await mkdir(dirname(dest), { recursive: true });
    await copyFile(themeSrc, dest);
    console.log(`[geokit build] copied theme.css → ${dest.replace(`${geokitRoot}/`, '')}`);
  }
  for (const destRoot of [
    join(geokitRoot, 'dist/ui/ions'),
    join(geokitRoot, 'dist/esm/ui/ions'),
  ]) {
    await copyDirCss(join(geokitRoot, 'tokens/ions'), destRoot);
    console.log(`[geokit build] copied ions → ${destRoot.replace(`${geokitRoot}/`, '')}`);
  }
}

async function fixEsmImports(dir) {
  const entries = await readdir(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = join(dir, entry.name);

    if (entry.isDirectory()) {
      await fixEsmImports(fullPath);
      continue;
    }

    if (!entry.isFile() || !entry.name.endsWith('.js')) continue;

    let content = await readFile(fullPath, 'utf8');
    const fileDir = dirname(fullPath);

    content = content.replace(
      /from\s+['"](\.\.?\/[^'"]+)(?<!\.js)(?<!\/index)['"]/g,
      (match, importPath) => {
        if (hasAssetExtension(importPath)) return match;
        return `from '${relativeEsmImportSuffix(fileDir, importPath)}'`;
      }
    );

    content = content.replace(
      /import\s*\(\s*['"](\.\.?\/[^'"]+)\.ts['"]\s*\)/g,
      (_match, importPath) => `import('${relativeEsmImportSuffix(fileDir, importPath)}')`
    );

    content = content.replace(
      /import\s*\(\s*['"](\.\.?\/[^'"]+)(?<!\.js)(?<!\.json)(?<!\/index)['"]\s*\)/g,
      (match, importPath) => {
        if (hasAssetExtension(importPath)) return match;
        return `import('${relativeEsmImportSuffix(fileDir, importPath)}')`;
      }
    );

    await writeFile(fullPath, content, 'utf8');
  }
}

async function fixCjsRequires(dir) {
  const entries = await readdir(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = join(dir, entry.name);

    if (entry.isDirectory()) {
      await fixCjsRequires(fullPath);
      continue;
    }

    if (!entry.isFile() || !entry.name.endsWith('.cjs')) continue;

    let content = await readFile(fullPath, 'utf8');
    const fileDir = dirname(fullPath);

    content = content.replace(
      /require\(['"](\.\.?\/[^'"]+)\.js['"]\)/g,
      (_match, requirePath) => `require('${requirePath}.cjs')`
    );

    content = content.replace(
      /require\(['"](\.\.?\/[^'"]+)(?<!\.cjs)(?<!\.js)['"]\)/g,
      (match, requirePath) => {
        if (requirePath.endsWith('.cjs') || requirePath.endsWith('.json')) return match;

        const resolvedPathCjs = join(fileDir, `${requirePath}.cjs`);
        const resolvedPath = join(fileDir, requirePath);

        if (existsSync(resolvedPathCjs)) {
          return `require('${requirePath}.cjs')`;
        }
        if (existsSync(resolvedPath) && statSync(resolvedPath).isDirectory()) {
          return `require('${requirePath}/index.cjs')`;
        }

        return `require('${requirePath}.cjs')`;
      }
    );

    await writeFile(fullPath, content, 'utf8');
  }
}

/** Fail the build when dist/esm .js still contains TypeScript syntax (stale hand-edited artifacts). */
function validateDistEsmJs(dir) {
  /** @type {string[]} */
  const failures = [];

  /** @param {string} current */
  function walk(current) {
    for (const name of readdirSync(current)) {
      const full = join(current, name);
      if (statSync(full).isDirectory()) {
        walk(full);
        continue;
      }
      if (!name.endsWith('.js')) continue;
      const code = readFileSync(full, 'utf8');
      try {
        transformSync(code, { loader: 'js', format: 'esm' });
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        failures.push(`${full.replace(`${geokitRoot}/`, '')}: ${message}`);
      }
    }
  }

  walk(dir);
  if (failures.length > 0) {
    console.error('[geokit build] dist/esm contains invalid JavaScript:');
    for (const line of failures) console.error(`  ${line}`);
    throw new Error(`[geokit build] ${failures.length} invalid dist/esm .js file(s)`);
  }
}

async function finalizeBuild() {
  await copyThemeCss();
  await fixEsmImports(join(geokitRoot, 'dist/esm'));
  await fixCjsRequires(join(geokitRoot, 'dist/cjs'));
  validateDistEsmJs(join(geokitRoot, 'dist/esm'));
  console.log('[geokit build] fixed ESM import and CJS require extensions');
}

/** @type {import('tsup').Options[]} */
export default [
  {
    name: 'esm',
    entry: srcEntries(),
    format: ['esm'],
    outDir: 'dist/esm',
    dts: false,
    bundle: false,
    splitting: false,
    sourcemap: false,
    clean: true,
    platform: 'node',
    tsconfig: 'config/tsconfig.build.json',
  },
  {
    name: 'cjs',
    entry: srcEntries(cjsIgnore),
    format: ['cjs'],
    outDir: 'dist/cjs',
    outExtension: () => ({ js: '.cjs' }),
    bundle: false,
    splitting: false,
    sourcemap: false,
    clean: false,
    platform: 'node',
    tsconfig: 'config/tsconfig.build.json',
    onSuccess: finalizeBuild,
  },
];
