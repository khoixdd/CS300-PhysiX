# SCRUM-100 / SCRUM-102 re-run — 13 December 2026

This is a fresh execution of both measurement commands on the current `main`, as requested in Khôi's Jira review of 10–11 December. It supersedes nothing: the 89b2e61 evidence in [`../SCRUM-100/`](../SCRUM-100/) and [`../SCRUM-102/`](../SCRUM-102/) remains the record of that commit. This run is not a reviewer approval; Linh's review is still pending.

## Provenance

| | |
| --- | --- |
| Commit | `ff6fa00f0cf28f28ce0d9c6c4e4d785dc13f98f1` (`main`, equal to `origin/main` at run time) |
| Uncommitted change | One file, `physix-platform/scripts/test-agents/run.mjs`: the report's owner map gains `circuitDiagnosis.test.ts`, and a warning is printed for any hand-written suite without an owner. It changes report labels only; no application or test code. The exact diff is in [`working-tree-diff.patch`](working-tree-diff.patch), and the tree state in [`working-tree-status.txt`](working-tree-status.txt). The unit report therefore records `workingTreeDirty: true` |
| Environment | [`environment.json`](environment.json): Windows 11 Pro 10.0.26200, Node.js 22.15.0, npm 11.6.4, Vitest 5.0.5, Playwright 1.64.1, Microsoft Edge 158.0.4370.61 |
| Started | 2026-12-13 15:22 (UTC+7) |

## Commands and raw output

| Command (in `physix-platform/`) | Raw output | Exports |
| --- | --- | --- |
| `npm run test:unit` (run as `node scripts/test-agents/run.mjs`) | [`test-unit-run.log`](test-unit-run.log), exit 0 | [`unit-test-report.json`](unit-test-report.json) / [`.md`](unit-test-report.md) (every case: agent, component, kind, result, commit), [`unit-frontend-coverage-summary.json`](unit-frontend-coverage-summary.json), [`unit-backend-coverage-summary.json`](unit-backend-coverage-summary.json) |
| `PHYSIX_E2E_CHANNEL=msedge npm run coverage:system` (run as `node scripts/system-coverage/system.mjs --reporter=line`) | [`coverage-system-run.log`](coverage-system-run.log), exit 0 | [`system-coverage-summary.json`](system-coverage-summary.json) (Istanbul format, per file), [`system-run.json`](system-run.json) (commit, browser, Playwright exit status, native-summary metrics) |

## Results

**Unit (SCRUM-100 pipeline):** 401 cases, 401 passed, 0 failed, 0 skipped.

- Kinds: normal 81, boundary 105, error 79, unclassified 136 (hand-written suites).
- Vitest ran 13 files with 334 tests, all passed; `node:test` ran 67 backend tests, all passed.
- The 24 `circuitDiagnosis.test.ts` cases all passed and are reported under `circuitDiagnosis.ts + ohmsLawCopy.ts`. No suite is unmapped.
- Regenerating the agent tests changed no file content: the only working-tree difference afterwards was line endings, which were restored.

**System:** Playwright ran 13 passed, 1 skipped (the intentional placeholder).

| Level | Statements | Branches | Functions | Lines |
| --- | --- | --- | --- | --- |
| Unit (frontend logic + backend), from the two Istanbul summaries | **89.38 % (1751/1959)** | 86.28 % (1025/1188) | 92.21 % (284/308) | 91.72 % (1617/1763) |
| System (frontend `src/`, Istanbul `system-coverage-summary.json`) | **81.17 % (1358/1673)** | 66.17 % (1590/2403) | 81.14 % (697/859) | 83.58 % (1334/1596) |

- **Native line counts:** `system-run.json` and the console summary record native-summary lines of 13077/15090 (86.66 %). As in the 8 December reconciliation, the Istanbul figure above is the one reported, and the two representations are kept apart.
- **Threshold:** both levels still meet the PA5 threshold of 80 % statements.
- **Lower system coverage:** system statement coverage fell from 82.56 % at 89b2e61 to 81.17 %. The 7 December UX update added code that the E2E suite does not exercise. The largest uncovered parts are:
  - `OhmsLawExperiment.ts`: 74 statements, mostly Open Lab;
  - `ohmsLawCopy.ts`: 35, the wiring-fault messages other than the ones the Guided flow triggers;
  - `GuidedLabScene.tsx`: 23;
  - `ohmsLawGuidedSteps.ts`: 21.

  SCRUM-101 scenarios for Ohm's Law Open Lab and wrong wiring would raise it.
- **Backend:** system code coverage covers the frontend only. The backend is measured at unit level, as recorded in the coverage scope document.
