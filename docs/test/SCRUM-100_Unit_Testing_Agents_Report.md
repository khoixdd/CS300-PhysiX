# SCRUM-100 — Unit-testing agents for the main components

| | |
| --- | --- |
| Jira | [SCRUM-100](https://physix.atlassian.net/browse/SCRUM-100) · owner Trần Thiên Phúc · collaborator Nguyễn Văn Lê Bảo · reviewer Võ Quốc Linh |
| Related | [SCRUM-102](https://physix.atlassian.net/browse/SCRUM-102) (coverage, see [PhysiX_Code_Coverage_Scope.md](PhysiX_Code_Coverage_Scope.md)), [SCRUM-103](https://physix.atlassian.net/browse/SCRUM-103) (consolidated report), [SCRUM-32](https://physix.atlassian.net/browse/SCRUM-32) |
| Measured commit | `89b2e61` on branch `phuc/scrum-100-102-testing`, clean working tree (`workingTreeDirty: false` in the report). Regenerating the tests at that commit changed no file, so generation is reproducible |
| Environment | Windows 11 Pro, Node.js 22.15.0, Vitest 5.0.5 with @vitest/coverage-v8, node:test with c8 |
| Command | `cd physix-platform; npm run test:unit` |
| Result (2026-12-07) | **377 cases, 377 passed, 0 failed.** Generated cases: 265 (normal 81, boundary 105, error 79). Hand-written suites: 112 |
| Status | Implemented and run by the owner; **review by Linh pending** |

## Synchronization note — 8 December 2026

PR #17 was merged at `961fc5c`. Jira SCRUM-100 and SCRUM-102 are now **In Review**, awaiting Linh. The 377-case results below belong to the clean **89b2e61** execution. Main has since advanced to **317e533**, including circuit diagnosis and UI/camera changes; no 377-case rerun at that newer commit is claimed by this synchronization. The default Vitest suite and this unit pipeline have different scopes and must retain separate totals. See the [current checkpoint](evidence/2026-12-08-document-sync/checkpoint.json) and [coverage reconciliation](evidence/2026-12-08-document-sync/coverage-reconciliation.json).

## Re-run on current main — 13 December 2026

Requested in Khôi's 10–11 December review. `npm run test:unit` was run again on `main` at **ff6fa00**, which includes the circuit diagnosis and the UI/camera changes. The only uncommitted change was the report's owner map in `scripts/test-agents/run.mjs`; the diff is saved with the evidence.

- **Result: 401 cases, 401 passed, 0 failed, 0 skipped.** Kinds: 265 generated (normal 81, boundary 105, error 79) and 136 hand-written. Vitest ran 13 files with 334 tests; `node:test` ran 67 backend tests. Unit coverage: 89.38 % statements (1751/1959).
- **`circuitDiagnosis.ts` now has an explicit owner:** the existing suite `circuitDiagnosis.test.ts`, with 24 cases, all passed (section 2). The orchestrator now warns about any hand-written suite without an owner mapping; this run had none.
- **Reproducibility:** regenerating the agent tests changed no file content.
- **Raw evidence:** [evidence/SCRUM-100-102-rerun-2026-12-13/](evidence/SCRUM-100-102-rerun-2026-12-13/README.md) holds the console log, the per-case report, the coverage exports, the environment and the working-tree diff.

The 377-case results below remain the record of 89b2e61. Linh's review is still pending.

## 1. What was built

- **[`scripts/test-agents/agents.mjs`](../../physix-platform/scripts/test-agents/agents.mjs):** ten agents. Each one owns a component, generates cases from a reviewed oracle and renders them into a test file.
- **[`scripts/test-agents/run.mjs`](../../physix-platform/scripts/test-agents/run.mjs):** the orchestrator. It runs **generate → execute → report** without manual steps, and its exit status is 1 when any case fails.
- **[`scripts/test-agents/README.md`](../../physix-platform/scripts/test-agents/README.md):** prerequisites, the command, how the agents work and how to add one.
- **Generated tests (committed, rewritten on every run):**
  - `physix-platform/tests/unit/generated/*.generated.test.ts` (7 files);
  - `physix-server/tests/generated/*.generated.test.js` (3 files).
- **Evidence:** [`evidence/SCRUM-100/`](evidence/SCRUM-100/) holds the generated report (`unit-test-report.md` and `.json`, with agent, component, case, kind, result and commit for every case) and the console log of the run.

"Agent" here means a deterministic generator with an explicit oracle, not a language model. The expected values come from equations, specification tables and documented limits; they are never taken from running the code under test. Seeded data makes every run reproducible.

## 2. Component inventory and coverage ownership

| Group (acceptance criterion) | Component | Owner in the pipeline | Cases |
| --- | --- | --- | --- |
| Main simulation | `simulation-core/solvers/electrical/ohmsLawSolver.ts` | ohm-solver-agent + existing `ohmsLawSolver.test.ts` | 28 + 11 |
| Main simulation | `experiments/simple-pendulum/pendulumModel.ts` | pendulum-model-agent | 17 |
| Main simulation | `simulation-core/solvers/ode/rk4Solver.ts`, pendulum solver, analysis and experiment | existing `pendulumOde.test.ts` | 26 |
| Main simulation | `simulation-core/loop/FixedTimestepAccumulator.ts` | timestep-agent | 19 |
| Workflow/state | `experiments/simple-pendulum/pendulumControls.ts` | controls-agent | 72 |
| Workflow/state | pendulum Guided steps, `store/useWorksheetStore.ts` | existing `pendulumGuidedFlow.test.ts` | 10 |
| Workflow/state | `experiments/simple-pendulum/pendulumSession.ts` | existing `pendulumSession.test.ts` | 17 |
| Workflow/state | `experiments/ohms-law/*`, `store/useOhmsLawStore.ts` | existing `ohmsLawGuidedFlow.test.ts` | 32 |
| Workflow/state | `content/localize.tsx`, `store/useLocaleStore.ts` | locale-agent | 23 |
| Adapter | `services/aiAssistantService.ts` (network mocked) | ai-adapter-agent | 16 |
| Adapter | `services/pdfReportService.ts` | existing `pendulumGuidedFlow.test.ts` | (in the 10 above) |
| Validation | `simulation-core/validation/parameterBounds.ts` | bounds-agent | 39 |
| Backend + validation | `physix-server/src/validation.js` | backend-validation-agent | 30 |
| Backend | `physix-server/src/rateLimit.js` | rate-limit-agent | 12 |
| Backend | `physix-server/src/pii.js` | pii-agent | 9 |
| Backend | `physix-server/src/app.js`, `config.js`, `ai.js`, `jsonStore.js`, `worker.js` | existing `api.test.js`, `worker.test.js` | 11 + 5 |
| Main simulation + validation (added 13/12/2026) | `simulation-core/solvers/electrical/circuitDiagnosis.ts` and its student-facing wiring feedback in `features/ohms-law-workspace/ohmsLawCopy.ts` | existing `circuitDiagnosis.test.ts` (rules-based oracle: one series loop, current enters the ammeter at red +, voltmeter across the conductor) | 24 |

**Not unit-tested:** React views and Three.js rendering under `src/features`, `src/rendering` and `src/components`. They need a real browser, so they are measured by the system tests (see the coverage document). Empty scaffolds have no executable code and are not counted as components.

## 3. Acceptance criteria

| Criterion | Evidence |
| --- | --- |
| Main simulation, workflow/state, adapter, backend and validation components have explicit coverage ownership | Section 2 |
| Agents show generation → execution → reporting without manual intervention | `npm run test:unit`; console log in `evidence/SCRUM-100/test-unit-run.log` |
| Expected results use reviewed oracles or reference data | Each agent's `oracle` field, printed in the header of every generated file; **Linh's review pending** |
| Meaningful assertions for normal, boundary and error cases | 81 normal, 105 boundary, 79 error cases. The 112 hand-written cases are marked `unclassified` because their names carry no kind label |
| External dependencies isolated | `fetch` is mocked in ai-adapter-agent. No backend test calls the network; the existing API tests use a temporary local server and a temporary folder |
| One documented command | `npm run test:unit` ([README](../../physix-platform/scripts/test-agents/README.md)) |
| Failures produce a failing exit status and identifiable results | Checked by restoring the solver defect in section 4: exit status 1, and the report named `ohm-solver-agent`, the component and the two failing cases |
| Report identifies agent, component, case, result and source commit | `evidence/SCRUM-100/unit-test-report.json` and `.md` |
| Linh reviews the pipeline and its reproducibility | **Pending** |

## 4. Defect found by the agents

| Field | DEF-02: The Ohm's Law solver reports a working circuit for an empty bench with K closed |
| --- | --- |
| Found by | ohm-solver-agent, cases `[error] conductor X/Y with no wires is not a working circuit` |
| Actual | With no wires and switch K closed, `solveOhmsLawCircuit` returned `faultCode: 'NONE'` and a current of U/R, because the incomplete-wiring check ran only when `wires.length > 0` |
| Impact | Not reachable from the UI today, because the store refuses to close K on an unwired bench (Cypress TC-OHM-01). But the solver is the authoritative physics source and must not report a current for an open circuit |
| Fix | `ohmsLawSolver.ts`: the check now also runs when K is closed. An empty bench with K open still returns `SWITCH_OPEN`, the normal starting state |
| Verification | Both agent cases pass; all 388 Vitest tests pass; the Playwright suite passes inside the system-coverage run. With the old condition restored, `npm run test:unit` exits with 1 and reports the two cases |

## 5. Limitations

- Generated cases cover the components in section 2. Other logic modules are covered by the existing suites (see the unit coverage report).
- The 112 hand-written cases are not labelled by kind; relabelling them is optional.
- The pipeline is not yet a CI step. CI still runs `npm test`, which includes the frontend generated tests.

## Revision history

| Date | Version | Change |
| --- | --- | --- |
| 07/12/2026 | 1.0 | Phúc supplied the agent pipeline, 377-case clean-commit evidence and DEF-02 fix. |
| 08/12/2026 | 1.1 documentation update | Recorded merged/live-review status and separated the measured commit from subsequent source changes; no new test or approval asserted. |
| 13/12/2026 | 1.2 | Phúc: re-ran `npm run test:unit` on main ff6fa00 (401/401, raw evidence saved), added the explicit `circuitDiagnosis` owner mapping and the unmapped-suite warning. No reviewer approval asserted. |
