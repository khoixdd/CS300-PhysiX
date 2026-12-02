#!/usr/bin/env node
// Build step for `wrangler deploy` / `wrangler dev` (wrangler.jsonc → build.command).
// 1. Builds physix-platform in the `cloudflare` Vite mode (VITE_PHYSIX_API_URL=same-origin).
// 2. Copies the static-asset header rules into dist/_headers.
// 3. Refuses to continue if the bundle contains anything that looks like a credential.
// Node built-ins only; run from any directory.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const platform = path.join(root, 'physix-platform');
const dist = path.join(platform, 'dist');

function run(command, args) {
    const result = spawnSync(command, args, { cwd: platform, stdio: 'inherit', shell: process.platform === 'win32' });
    if (result.status !== 0) {
        console.error(`\n${command} ${args.join(' ')} failed (exit ${result.status}).`);
        process.exit(result.status ?? 1);
    }
}

if (!fs.existsSync(path.join(platform, 'node_modules'))) run('npm', ['ci']);
run('npm', ['run', 'build:cloudflare']);

fs.copyFileSync(path.join(root, 'physix-server', 'cloudflare', '_headers'), path.join(dist, '_headers'));

const SECRET = /sk-(proj-)?[A-Za-z0-9_-]{20,}|PHYSIX_AI_API_KEY|api\.openai\.com/;
const leaks = [];
for (const entry of fs.readdirSync(path.join(dist, 'assets'))) {
    if (!entry.endsWith('.js')) continue;
    if (SECRET.test(fs.readFileSync(path.join(dist, 'assets', entry), 'utf8'))) leaks.push(entry);
}
if (leaks.length) {
    console.error(`Refusing to deploy: possible credential or direct provider call in ${leaks.join(', ')}`);
    process.exit(1);
}
console.log('Cloudflare assets ready: physix-platform/dist (same-origin API, _headers, no credentials found)');
