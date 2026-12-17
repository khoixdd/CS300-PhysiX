# PhysiX code coverage — scope, exclusions and results (SCRUM-102)

| | |
| --- | --- |
| Jira | [SCRUM-102](https://physix.atlassian.net/browse/SCRUM-102) · owner Trần Thiên Phúc · collaborators Trần Đặng Lê Huy, Nguyễn Văn Lê Bảo, Võ Quốc Linh · reviewer Võ Quốc Linh |
| Measured commit | `89b2e61` on branch `phuc/scrum-100-102-testing`, clean working tree. Both levels were measured twice, before and after the commit, with identical results |
| Environment | Windows 11 Pro, Node.js 22.15.0, Microsoft Edge 158.0.4370.61, Playwright 1.64.1, Vitest 5.0.5 with @vitest/coverage-v8, c8, monocart-coverage-reports 2.13.2 |
| Date | 2026-12-07 |
| Status | Measured; both levels meet the 80 % statement threshold. **Scope and results review by Linh pending** |

## Documentation reconciliation — 8 December 2026

The execution below remains at **89b2e61**, not the newer inspected main **317e533**. Later code changes include `circuitDiagnosis.ts` and the shared workspace/camera update; rerun both commands for final acceptance. Linh's review remains pending. Raw exports and screenshots have not been rewritten.

- The system function row is corrected to **630/779 = 80.87%**, as recorded in both JSON exports; the earlier document value 631/779 (81.00%) did not match them.
- The displayed system statement/line percentages use the covered/total counts from the Istanbul-format `system-coverage-summary.json`, rounded to two decimals. That export stores 82.55% and 85.35%; those same counts round to 82.56% and 85.36%. This is a presentation reconciliation, not a new measurement.
- `system-run.json` records native-summary line counts of 11851/13628 (86.96%), while the Istanbul-format export records 1201/1407 (85.36% after rounding). Keep the two representations distinct; Phúc/Linh should confirm the final exported representation.
- System code coverage here measures **frontend `physix-platform/src`**. Backend unit/API checks are separate evidence; backend system code coverage is not established by this frontend percentage. Linh must review and accept the documented boundary or require further instrumentation.

[Reconciliation record](evidence/2026-12-08-document-sync/coverage-reconciliation.json) preserves the values and source hashes. It does not grant reviewer approval.

## Re-run on current main — 13 December 2026

Both commands were run again on `main` at **ff6fa00** in Edge 158.0.4370.61 with Playwright 1.64.1. Playwright passed 13 specs, with 1 placeholder skipped. Raw logs and exports are in [evidence/SCRUM-100-102-rerun-2026-12-13/](evidence/SCRUM-100-102-rerun-2026-12-13/README.md).

| Level | Statements | Branches | Functions | Lines (Istanbul) |
| --- | --- | --- | --- | --- |
| Unit | **89.38 % (1751/1959)** | 86.28 % (1025/1188) | 92.21 % (284/308) | 91.72 % (1617/1763) |
| System (frontend `src/`) | **81.17 % (1358/1673)** | 66.17 % (1590/2403) | 81.14 % (697/859) | 83.58 % (1334/1596) |

- **Thresholds:** both levels still meet the 80 % statement threshold.
- **System coverage is lower:** it fell from 82.56 % at 89b2e61, because the 7 December UX update added frontend code that the E2E suite does not reach. The largest gaps are:
  - `OhmsLawExperiment.ts` (Open Lab);
  - the wiring-fault messages in `ohmsLawCopy.ts`;
  - `GuidedLabScene.tsx`;
  - `ohmsLawGuidedSteps.ts`.
- **Native line counts:** `system-run.json` records 13077/15090 (86.66 %), kept separate from the Istanbul figure as in the 8 December reconciliation.
- **Scope:** unchanged; backend system coverage is still not part of this frontend measure.

Linh's review is still pending.

## 1. Results

Unit and system coverage are collected by different runs and reported separately; neither reuses the other's data.

| Level | Statements | Branches | Functions | Lines | Threshold (statements) |
| --- | --- | --- | --- | --- | --- |
| **Unit**, frontend logic (Vitest, V8) | 88.48 % (1083/1224) | 84.21 % (752/893) | 90.87 % (219/241) | 92.34 % (965/1045) | |
| **Unit**, backend (node:test, c8) | 89.36 % (546/611) | 87.50 % (196/224) | 95.12 % (39/41) | 89.36 % (546/611) | |
| **Unit, combined** | **88.77 % (1629/1835)** | 84.87 % (948/1117) | 91.49 % (258/282) | 91.24 % (1511/1656) | ≥ 80 %: **met** |
| **System** (Playwright E2E in Edge, whole frontend application) | **82.56 % (1221/1479)** | 66.53 % (1475/2217) | 80.87 % (630/779) | 85.36 % (1201/1407) | ≥ 80 %: **met** |

- **Combined unit row:** calculated by adding the covered and total counts of the two packages, never by averaging percentages.
- **Branch and function metrics:** reported, but PA5 sets no threshold for them.
- **System branch coverage (66.53 %):** low mainly because the Ohm's Law Open Lab and many wiring-fault branches are not exercised by the E2E suite. `OhmsLawExperiment.ts` reaches only 28 % in the system run.
- **Different tools per level:** the system run uses monocart-coverage-reports, which maps browser V8 coverage through source maps; the unit run uses Vitest's V8 provider. The two count statements slightly differently, which is one more reason never to add the two levels together.

Evidence in [`evidence/SCRUM-102/`](evidence/SCRUM-102/):
- `unit-frontend-coverage-summary.json`, `unit-backend-coverage-summary.json`, and screenshots `unit-frontend-coverage.png`, `unit-backend-coverage.png`;
- `system-coverage-summary.json` (per file), `system-run.json` (commit, browser, Playwright exit status), `system-coverage-run.log`, and the screenshot `system-coverage.png`.

The per-case unit results are in [`evidence/SCRUM-100/`](evidence/SCRUM-100/).

## 2. Commands

```powershell
cd physix-platform
npm ci

# Unit level: generate, run and report all unit tests with coverage (SCRUM-100 pipeline)
npm run test:unit
#   → reports/unit/coverage-frontend/, reports/unit/coverage-backend/, reports/unit/unit-test-report.md

# System level: build with source maps, serve, run the Playwright system tests with
# browser coverage, map back to src/. Choose the installed Chromium browser:
$env:PHYSIX_E2E_CHANNEL = 'msedge'   # or chrome (default) / chromium
npm run coverage:system
#   → reports/system/coverage/index.html and coverage-summary.json
```

**System-level mechanics:**
- `scripts/system-coverage/system.mjs` builds into `dist-coverage/`, so the deployment bundle in `dist/` is untouched, and serves it on `127.0.0.1:4174`.
- The fixture in `tests/e2e/support/coverage.ts` records `page.coverage` with `resetOnNavigation: false`, so reloads inside a test keep their counts.
- Without `PHYSIX_SYSTEM_COVERAGE=1` the fixture does nothing, so ordinary E2E runs are unchanged.

## 3. Measured source scope

| Level | Included | How |
| --- | --- | --- |
| Unit, frontend | `src/simulation-core`, `src/experiments`, `src/store`, `src/services`, `src/content`, `src/utils` (`*.ts`, `*.tsx`) | `coverage.include` in `vitest.config.ts` |
| Unit, backend | `physix-server/src/**` | `c8 --include=src/**` |
| System | **Every** `.ts`/`.tsx` file under `physix-platform/src`, including files no test loads (counted as 0 %) | `all` option in `scripts/system-coverage/system-coverage-options.mjs`; only files that exist in `src/` count, so third-party code is excluded |

## 4. Exclusion register

| Excluded | Level | Reason | Effect |
| --- | --- | --- | --- |
| `src/features/**`, `src/rendering/**`, `src/components/**`, `src/app/**`, `src/App.tsx`, `src/main.tsx`, `src/physics-rapier/**` | Unit only | React views and Three.js rendering need a real browser and WebGL, not jsdom, so they belong to system testing. **They are included in the system scope**, so these excluded frontend views remain in the frontend system scope | Unit percentage covers application logic; system percentage covers the whole frontend application |
| `**/*.d.ts` | Both | Type declarations, no executable code | None |
| `**/index.ts` | Both | Re-export barrels, no behaviour | Negligible |
| Third-party code (`node_modules`, e.g. the lucide-react icon sources inside the bundle) and the bundler runtime chunk | System | Not PhysiX application source | Removes code the team does not own |
| `physix-server/tests/**`, `physix-platform/tests/**`, `scripts/**` | Both | Test and tooling code, not application code | None |

**Not excluded:**
- **Empty scaffolds** (for example `src/services/supabaseClient.ts`, `src/store/useTelemetryStore.ts`, `src/experiments/free-fall/*`) stay in the system scope with 0 statements. They neither raise nor lower the percentage.
- **Untested application code:** none was removed or excluded to raise a percentage.

## 5. Follow-up

1. Linh reviews this scope, the exclusion register and the results (acceptance criterion).
2. Optional, to raise system branch coverage: E2E scenarios for the Ohm's Law Open Lab and the remaining wiring faults. Huy's functional-coverage inventory ([SCRUM-101](https://physix.atlassian.net/browse/SCRUM-101)) can point to them.
3. Rerun both commands after any later source change, and replace the evidence so it names the new commit.

## Revision history

| Date | Version | Change |
| --- | --- | --- |
| 07/12/2026 | 1.0 | Phúc supplied measured scope, exports and results at 89b2e61; review pending. |
| 08/12/2026 | 1.1 documentation update | AI-assisted reconciliation for Khôi: corrected function count from raw exports, distinguished line representations/frontend system boundary, and retained the measured commit and rerun/review gates. |
| 13/12/2026 | 1.2 | Phúc: re-ran unit and system coverage on main ff6fa00 (unit 89.38 %, system 81.17 % statements; raw logs and exports saved). Review pending. |
