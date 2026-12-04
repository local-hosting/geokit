import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const packageJson = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'));
const badgesDir = resolve(root, 'docs/badges');
const statusPath = resolve(badgesDir, 'test-status.json');

mkdirSync(badgesDir, { recursive: true });

function escapeXml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function shieldsSvg(label, message, color) {
  const charWidth = 6.5;
  const padding = 10;
  const labelWidth = Math.ceil(padding * 2 + label.length * charWidth);
  const messageWidth = Math.ceil(padding * 2 + message.length * charWidth);
  const width = labelWidth + messageWidth;
  const labelText = escapeXml(label);
  const messageText = escapeXml(message);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="20" role="img" aria-label="${labelText}: ${messageText}">
  <title>${labelText}: ${messageText}</title>
  <linearGradient id="s" x2="0" y2="100%">
    <stop offset="0" stop-color="#bbb" stop-opacity=".1"/>
    <stop offset="1" stop-opacity=".1"/>
  </linearGradient>
  <clipPath id="r"><rect width="${width}" height="20" rx="3" fill="#fff"/></clipPath>
  <g clip-path="url(#r)">
    <rect width="${labelWidth}" height="20" fill="#555"/>
    <rect x="${labelWidth}" width="${messageWidth}" height="20" fill="${color}"/>
    <rect width="${width}" height="20" fill="url(#s)"/>
  </g>
  <g fill="#fff" text-anchor="middle" font-family="Verdana,Geneva,DejaVu Sans,sans-serif" text-rendering="geometricPrecision" font-size="110">
    <text x="${(labelWidth / 2) * 10}" y="140" transform="scale(.1)" fill="#010101" fill-opacity=".3">${labelText}</text>
    <text x="${(labelWidth / 2) * 10}" y="150" transform="scale(.1)">${labelText}</text>
    <text x="${(labelWidth + messageWidth / 2) * 10}" y="140" transform="scale(.1)" fill="#010101" fill-opacity=".3">${messageText}</text>
    <text x="${(labelWidth + messageWidth / 2) * 10}" y="150" transform="scale(.1)">${messageText}</text>
  </g>
</svg>
`;
}

function writeBadge(name, label, message, color) {
  writeFileSync(resolve(badgesDir, `${name}.svg`), shieldsSvg(label, message, color));
}

const status = existsSync(statusPath)
  ? JSON.parse(readFileSync(statusPath, 'utf8')).status
  : 'unknown';

writeBadge('version', 'version', packageJson.version || '0.0.0', '#007ec6');
writeBadge(
  'tests',
  'tests',
  status === 'passed' ? 'passing' : status === 'failed' ? 'failed' : 'unknown',
  status === 'passed' ? '#4c1' : '#e05d44',
);
