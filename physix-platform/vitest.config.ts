import { defineConfig, mergeConfig } from 'vitest/config';

import viteConfig from './vite.config';

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      globals: true,
      environment: 'jsdom',
      exclude: ['**/node_modules/**', '**/tests/e2e/**', '**/dist/**'],
      // Keep full generated case names ($name) in reports instead of "…".
      chaiConfig: { truncateThreshold: 0 },
      // Unit coverage (SCRUM-102). Enabled by `npm run test:unit` or
      // `--coverage.enabled`. The measured scope is the application logic that
      // unit tests own; React views and Three.js rendering are measured by the
      // system-test coverage instead. See docs/test/PhysiX_Code_Coverage_Scope.md.
      coverage: {
        provider: 'v8',
        include: [
          'src/simulation-core/**/*.{ts,tsx}',
          'src/experiments/**/*.{ts,tsx}',
          'src/store/**/*.{ts,tsx}',
          'src/services/**/*.{ts,tsx}',
          'src/content/**/*.{ts,tsx}',
          'src/utils/**/*.{ts,tsx}',
        ],
        exclude: ['**/*.d.ts', '**/index.ts'],
        reporter: ['text-summary', 'json-summary', 'json', 'html'],
      },
    },
  }),
);
