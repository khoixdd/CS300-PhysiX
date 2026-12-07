/**
 * monocart-coverage-reports options for the SYSTEM-test coverage (SCRUM-102).
 *
 * Scope: every application source file under src/, including files the tests
 * never load (`all`), so an untested module counts as 0 % instead of being
 * silently left out. Third-party code from node_modules is excluded. The
 * excluded application files are listed, with reasons, in
 * docs/test/PhysiX_Code_Coverage_Scope.md.
 */
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const platform = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

/** Application files that are not part of the measured system scope. */
export const SYSTEM_EXCLUDED = [
    /\.d\.ts$/,
    /\/index\.ts$/, // re-export barrels, no behaviour
];

/**
 * In scope only if the file really exists under physix-platform/src: third-party
 * source maps (for example lucide-react) also contain "src/" paths.
 */
const inScope = (file) => {
    const normalized = file.replaceAll('\\', '/');
    const i = normalized.lastIndexOf('src/');
    if (i < 0 || normalized.includes('node_modules')) return false;
    if (SYSTEM_EXCLUDED.some((re) => re.test(normalized))) return false;
    return existsSync(path.join(platform, normalized.slice(i)));
};

export const systemCoverageOptions = {
    name: 'PhysiX system-test coverage (Playwright E2E)',
    outputDir: path.join(platform, 'reports/system/coverage'),
    reports: [['console-summary'], ['json-summary'], ['json'], ['html'], ['v8']],
    // Application bundles only; the bundler runtime chunk maps to no application source.
    entryFilter: (entry) =>
        entry.url.includes('/assets/') && entry.url.endsWith('.js') && !entry.url.includes('rolldown-runtime'),
    sourceFilter: (sourcePath) => inScope(sourcePath),
    all: {
        dir: [path.join(platform, 'src')],
        filter: (filePath) => /\.(ts|tsx)$/.test(filePath) && inScope(filePath),
    },
    sourcePath: (filePath) => {
        const i = filePath.replaceAll('\\', '/').indexOf('src/');
        return i >= 0 ? filePath.replaceAll('\\', '/').slice(i) : filePath;
    },
};
