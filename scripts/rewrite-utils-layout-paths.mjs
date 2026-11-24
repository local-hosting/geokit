#!/usr/bin/env node
/**
 * After moving slices into src/utils/*, rewrite path literals repo-wide (idempotent).
 */
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const SKIP = new Set(['node_modules', '.git', 'dist', '.yarn']);
const REPL = [
  ['src/utils/geo/core/', 'src/utils/geo/'], // fix double if re-run
  ['src/core/', 'src/utils/geo/'],
  ['src/h3/', 'src/utils/h3/'],
  ['src/env/', 'src/utils/env/'],
  ['src/crosswalk/', 'src/utils/crosswalk/'],
  ['src/formats/', 'src/utils/formats/'],
];

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue;
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) walk(p, out);
    else if (/\.(json|mjs|js|ts|tsx|md|sh|yml|yaml)$/.test(name)) out.push(p);
  }
  return out;
}

let files = 0;
let touched = 0;
for (const file of walk(ROOT)) {
  if (file.includes('rewrite-utils-layout-paths.mjs')) continue;
  let text = readFileSync(file, 'utf8');
  const orig = text;
  for (const [from, to] of REPL) {
    text = text.split(from).join(to);
  }
  files++;
  if (text !== orig) {
    writeFileSync(file, text, 'utf8');
    touched++;
  }
}

console.log(`[rewrite-utils-layout-paths] scanned ${files}, updated ${touched}`);