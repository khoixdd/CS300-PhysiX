# Unit-testing agents (SCRUM-100)

One command generates, executes and reports the unit tests of the main PhysiX components, with no manual step:

```powershell
cd physix-platform
npm ci                 # once; installs Vitest, @vitest/coverage-v8 and c8
npm run test:unit
```

## Prerequisites

- Node.js 22.x. The repository pins 22.15.0 in `.nvmrc`.
- Dependencies installed with `npm ci` in `physix-platform/`. `physix-server/` has no dependencies; its tests run with Node's built-in `node:test`, under `c8` from `physix-platform`.
- No browser, network or API key. The AI adapter agent replaces `fetch` with a mock.

## What the command does

1. **Generate.** Each agent in [`agents.mjs`](agents.mjs) owns one main component. It generates cases from a reviewed oracle, such as a reference equation, the UI Design state table or a documented API limit. Each case is labelled `[normal]`, `[boundary]` or `[error]`. The agent writes the cases into a test file:
   - frontend: `tests/unit/generated/<agent>.generated.test.ts`;
   - backend: `physix-server/tests/generated/<agent>.generated.test.js`.

   Generation is deterministic: it uses fixed seeds and never reads the clock.
2. **Execute.** Vitest runs the frontend unit tests (`tests/scientific` and `tests/unit`) with V8 coverage. `node:test` runs the backend unit tests (`physix-server/tests/*.test.js` and `tests/generated`) under `c8`. The unit runner excludes `system-http.test.js` because it starts the HTTP server. Run `npm test` in `physix-server/` to include that suite in backend regression checks.
3. **Report.** The command writes `reports/unit/unit-test-report.md` and `.json`. They list every case with its agent, component, kind, result and source commit, plus the unit coverage of both packages. Coverage HTML is written to `reports/unit/coverage-frontend/` and `coverage-backend/`.

The command exits with status 1 when any test fails or a runner errors, and the report names the failing agent, component and case. Options:
- `--no-coverage` runs faster, without coverage;
- `--generate-only` writes the test files without running them.

## Agents

| Agent | Component | Oracle |
| --- | --- | --- |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | Pendulum parameter bounds, relative tolerance 1e-9 |
| timestep-agent | `src/simulation-core/loop/FixedTimestepAccumulator.ts` | steps = floor(t / dt), remainder carried as alpha, catch-up cap |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | PA3 UI Design §6.3 control-availability table |
| ohm-solver-agent | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | I = U / R; R_X = 20 Ω, R_Y = 100 Ω, ±1 % |
| pendulum-model-agent | `src/experiments/simple-pendulum/pendulumModel.ts` | T₀ = 2π√(l/g), large-amplitude correction, unit conversions |
| locale-agent | `src/content/localize.tsx`, `src/store/useLocaleStore.ts` | Approved VI/EN localisation contract |
| ai-adapter-agent | `src/services/aiAssistantService.ts` | SAD v2.7 §5.4 limits and the built-in fallback |
| backend-validation-agent | `physix-server/src/validation.js` | SAD v2.7 §5.4 API contract |
| rate-limit-agent | `physix-server/src/rateLimit.js` | Decision 4: per-tab and per-IP windows |
| pii-agent | `physix-server/src/pii.js` | SAD privacy rule |

The hand-written suites in `tests/scientific` and `physix-server/tests` run in the same command and appear in the report as `existing-suite`, with the components they own.

## Adding an agent

Add an object to `AGENTS` in `agents.mjs` with these fields:
- `id`, `level` (`frontend` or `backend`), `component` and `oracle`;
- `generate()`, which returns the test-file source.

Name every case `[kind] description`. Expected values must come from the oracle, never from running the code under test. Then run `npm run test:unit`.

The generated files are committed so reviewers can read them, but they are rewritten on every run: change `agents.mjs`, not the generated files.
