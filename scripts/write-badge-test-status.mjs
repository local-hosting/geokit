import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const status = process.argv[2] === 'passed' ? 'passed' : 'failed';

mkdirSync(resolve(root, 'docs/badges'), { recursive: true });
writeFileSync(
  resolve(root, 'docs/badges/test-status.json'),
  `${JSON.stringify({ status }, null, 2)}\n`,
);
