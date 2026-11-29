import { execSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

export function isUsableGithubPackagesToken(token) {
  const t = token?.trim();
  if (!t || t.includes('${')) {
    return false;
  }
  if (t.length < 24) {
    return false;
  }
  return true;
}

export function readTokenFromNpmrc(path) {
  if (!existsSync(path)) {
    return undefined;
  }
  const lines = readFileSync(path, 'utf8').split('\n');
  for (let i = lines.length - 1; i >= 0; i -= 1) {
    const line = lines[i].trim();
    const prefix = '//npm.pkg.github.com/:_authToken=';
    if (line.startsWith(prefix)) {
      const token = line.slice(prefix.length).trim();
      if (isUsableGithubPackagesToken(token)) {
        return token;
      }
    }
  }
  return undefined;
}

function readTokenFromEnvAuthFile(envAuthPath) {
  if (!existsSync(envAuthPath)) {
    return undefined;
  }
  const match = readFileSync(envAuthPath, 'utf8').match(/^NPM_TOKEN=(.+)$/m);
  const token = match?.[1]?.trim();
  return isUsableGithubPackagesToken(token) ? token : undefined;
}

function readGhAuthToken() {
  try {
    const gh = execSync('gh auth token', {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    return isUsableGithubPackagesToken(gh) ? gh : undefined;
  } catch {
    return undefined;
  }
}

export function resolveGithubPackagesToken(repoRoot) {
  const candidates = [
    readGhAuthToken(),
    process.env.NPM_TOKEN?.trim(),
    process.env.NODE_AUTH_TOKEN?.trim(),
    readTokenFromNpmrc(join(homedir(), '.npmrc')),
    readTokenFromEnvAuthFile(join(repoRoot, '.env.yarn-auth')),
    process.env.GITHUB_ACTIONS === 'true'
      ? process.env.GITHUB_TOKEN?.trim()
      : undefined,
  ];
  for (const token of candidates) {
    if (isUsableGithubPackagesToken(token)) {
      return token.trim();
    }
  }
  return undefined;
}