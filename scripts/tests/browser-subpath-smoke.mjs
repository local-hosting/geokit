import { mkdtemp, rm, writeFile, mkdir, symlink } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const esbuild = resolve(repoRoot, 'node_modules/.bin/esbuild');

const cases = [
  {
    name: 'core-only',
    entry: "import { haversine } from '@local-hosting/waystone/core/distance'; console.log(haversine)",
    forbidden: ['src/ui/', 'src/service/', '@local-hosting/waystone/ui', '@local-hosting/waystone/service'],
  },
  {
    name: 'viewport-only',
    entry: "import { readViewportBounds } from '@local-hosting/waystone/core/viewport'; console.log(readViewportBounds)",
    forbidden: ['src/ui/', 'src/service/', '@local-hosting/waystone/ui', '@local-hosting/waystone/service'],
  },
];

async function run() {
  for (const testCase of cases) {
    const dir = await mkdtemp(join(tmpdir(), `waystone-${testCase.name}-`));
    const nodeModules = join(dir, 'node_modules');
    const scope = join(nodeModules, '@local-hosting');
    await mkdir(scope, { recursive: true });
    await symlink(repoRoot, join(scope, 'waystone'), 'dir');
    const entry = join(dir, 'entry.mjs');
    const outfile = join(dir, 'bundle.mjs');
    await writeFile(entry, testCase.entry);
    const result = spawnSync(
      esbuild,
      [entry, '--bundle', '--format=esm', '--platform=browser', '--log-level=error', `--outfile=${outfile}`],
      { cwd: repoRoot, encoding: 'utf8' },
    );
    if (result.status !== 0) {
      console.error(`[browser-subpath-smoke] ${testCase.name}: build failed\n${result.stderr}`);
      await rm(dir, { recursive: true, force: true });
      process.exit(1);
    }
    const bundle = await (await import('node:fs/promises')).readFile(outfile, 'utf8');
    for (const needle of testCase.forbidden) {
      if (bundle.includes(needle)) {
        console.error(`[browser-subpath-smoke] ${testCase.name}: forbidden ${needle}`);
        await rm(dir, { recursive: true, force: true });
        process.exit(1);
      }
    }
    console.log(`[browser-subpath-smoke] ${testCase.name}: ok`);
    await rm(dir, { recursive: true, force: true });
  }
}

await run();
