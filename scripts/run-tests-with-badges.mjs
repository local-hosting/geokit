import { spawnSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

function run(script, argument) {
  const args = [resolve(root, 'scripts', script)];
  if (argument) args.push(argument);
  return spawnSync('node', args, {
    cwd: root,
    stdio: 'inherit',
  }).status ?? 1;
}

run('write-badge-test-status.mjs', 'failed');

const test = spawnSync('yarn', ['test:suites'], {
  cwd: root,
  stdio: 'inherit',
  shell: false,
});
const status = test.status ?? 1;

if (status === 0) {
  run('write-badge-test-status.mjs', 'passed');
}

run('update-readme-badges.mjs');
process.exit(status);
