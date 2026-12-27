# Automated Testing Report

**PhysiX — Phy6 / Group 04**\
**Owner:** Võ Quốc Linh, SCRUM-103; Khôi reviews\
**Version 0.8 · 27 December 2026 · Internal review pending**

The [27 December evidence index](../../docs/test/evidence/SCRUM-103-2026-12-27/README.md) accompanies the Word report on the team Drive. [SCRUM-103](https://physix.atlassian.net/browse/SCRUM-103) is the review location for the DOCX and the complete evidence ZIP. This report covers PA5(c.4). The [system and defect report](PhysiX_System_Test_Report.md) and PA5(b) workbook have separate execution and review requirements.

## Review decision requested

**Keep final acceptance open.** The new [P24 negative test](../../docs/test/evidence/SCRUM-103-2026-12-27/extra/check-guards.mjs) reached Guided completion and unlocked Pendulum Open Lab when both comparison trials used 10°. Trial 6 requires 5°. The [saved session](../../docs/test/evidence/SCRUM-103-2026-12-27/extra/observations/P24.json) contains the six recorded settings, submitted answers and unlock. Huy and Bảo should review the required correction and verify both successful and rejected attempts, including reload and retention of a previously earned unlock.

The source under test was [4bc5508](https://github.com/khoixdd/CS300-PhysiX/commit/4bc5508e3cf4e35979b41ce1dcc536c81c4f57d9). Local runs used Debian 13 x64, Node 22.15.0, Playwright 1.64.1, Chromium 158.0.8127.0 and software rendering. The run used local production bundles. The [build record](../../docs/test/evidence/SCRUM-103-2026-12-27/audit/baseline.json) identifies both package trees and the original workbook digest. A later evidence commit does not change the identity of the tested build.

## Current results

| Test activity | Observed outcome | Interpretation |
| --- | --- | --- |
| Build and lint | Both passed | Vite reported configuration and bundle size warnings. |
| Unit agents and existing suites | 444 passed, no failures or skips | 281 executions in ten generated suites and 163 in nine existing suites. |
| Frontend mixed run | 461 passed | Includes 352 client units already counted above and 109 integration cases. |
| Backend package | 48 passed | Includes 41 existing server unit cases and seven HTTP checks, B01–B07. |
| Regular Playwright | 41 passed and T34 skipped on both runs | The unimplemented duplicate walkthrough is explicitly skipped. |
| Local AI provider stub | 4 passed and AI-S5 failed initially. All five passed on the full repeat. | The first sample-wiring click timed out before any provider request. Root cause remains unconfirmed. |
| Supplemental scripts | 6 passed and P24 failed | Two language checks and five workflow checks. These are separate from the coverage runs. |

The [unit export](../../docs/test/evidence/SCRUM-103-2026-12-27/unit.json) preserves every agent, component, oracle, case title, test source path and verdict. The single command is `npm run test:unit` from `physix-platform`. The original agent summary counts 278 typed data rows. Three additional literal AI-adapter tests account for 281 actual generated executions. The original model agent lacks a named error case. The proposed agent patch on Drive has a separate 445-case run and remains outside this commit.

## Functional coverage

The [scope matrix](PhysiX_PA5_Scope_and_Acceptance_Matrix.md) defines 43 features. **40/43 = 93.02%** were exercised under the proposed mapping. A failed assertion remains a failure and demonstrates that the behavior was reached. This figure measures exercise, not the pass rate. The previous 41/43 estimate included deployment checks from an older build.

- [Use-case mapping](../../docs/test/evidence/SCRUM-103-2026-12-27/audit/use-cases.json) contains 178 links between 25 UC units and 109 distinct UC-linked behavior groups. All units have at least five linked groups. P18 and O21 are retained as data variants outside these counts.
- [Scenario records](../../docs/test/evidence/SCRUM-103-2026-12-27/audit/groups.json) connect behaviors to [execution names and verdicts](../../docs/test/evidence/SCRUM-103-2026-12-27/audit/executions.json), [features](../../docs/test/evidence/SCRUM-103-2026-12-27/audit/features.json) and [129 related workbook rows](../../docs/test/evidence/SCRUM-103-2026-12-27/audit/case-crosswalk.json). The supplied PA4 workbook retains 693 Not Run rows.
- F28 and F29 need current real-provider requests and grounded responses across both labs and modes. F43 needs authenticated deployment evidence. The local provider stub and earlier hosted checks cannot close these items.
- The [F34 script](../../docs/test/evidence/SCRUM-103-2026-12-27/extra/check-f34.mjs) confirmed the language lock from Run through timing and switching after Stop before confirmation in Guided and Open Lab. The Open Lab case used a prepared unlock. T37 exercised the successful Guided route.

## Separate coverage measurements

| Test level | Statements | Lines | Functions | Branches |
| --- | --- | --- | --- | --- |
| [Unit](../../docs/test/evidence/SCRUM-103-2026-12-27/unit.json) | 2,196/2,387 · 92.00% | 2,053/2,177 · 94.30% | 310/336 · 92.26% | 1,256/1,442 · 87.10% |
| [System, complete repeat](../../docs/test/evidence/SCRUM-103-2026-12-27/system-repeat.json) | 1,638/1,937 · 84.56% | 15,141/17,091 · 88.59% | 828/961 · 86.16% | 2,322/3,104 · 74.81% |

Unit aggregates sum the Vitest V8 and c8 counts. System coverage uses the browser V8 export from `npm run coverage:system` across 114 client source files. Server-side system coverage remains unmeasured. Both observed statement figures exceed 80% within their stated scopes. The [first system run](../../docs/test/evidence/SCRUM-103-2026-12-27/system-first.json) has a nonzero exit and is retained separately.

## Review and handover

Linh reviews the agent inventory, group distinctness and measurement boundaries. Khôi reviews the consolidated report before SCRUM-32 closes. Record the P24 disposition, reconcile the executed workbook and obtain current external evidence before acceptance. No reviewer approval is recorded here.

<details>
<summary>Historical working notes through 23 December 2026 · v0.6 and earlier</summary>

**Version / status:** 0.6 draft, 20/12/2026. Linh reviews the scenario mapping and coverage scope. Khôi reviews the consolidated report.

**PA5(c) finding.** Huy mapped at least five scenario groups to each of 25 UC units. The [scenario matrix](../../docs/test/SCRUM-101_Traceability.md) covers **41/43 features (95.35%)** against an 80% target. F28 and F29 have partial Guided evidence pending review across modes. UC09 has API evidence only. Linh must verify that the groups represent distinct behaviors and that the feature inventory matches the approved scope.

All seven GitHub workflows succeeded on [10a89ee](https://github.com/khoixdd/CS300-PhysiX/commit/10a89ee), including [Cloudflare deployment](https://github.com/khoixdd/CS300-PhysiX/actions/runs/50508194785) and [Playwright](https://github.com/khoixdd/CS300-PhysiX/actions/runs/50508194717). In [SCRUM-104](https://physix.atlassian.net/browse/SCRUM-104), Phúc reported 41 browser passes, one intentional skip and a working assistant after signing in to the protected site. Linh still needs to review both labs on this release. The [local Gemini Helium checks](../../docs/test/evidence/SCRUM-104-2026-12-19/README.md) were run before the final deployment. Section 5 preserves the separate coverage baselines.

**Jira review, 15 December.** In the [Sprint 5 review](PA5_Jira_Review_2026-12-15.md), Phúc confirms 100 and 102 remain In Review pending Linh’s decisions. Huy’s 101 and Linh’s 103 are In Progress. The earlier To Do comments predate the status changes. Neither change proves a measured functional coverage percentage.

## 23 December coordination update

SCRUM-32 and SCRUM-94 now show Done. Their visible comments do not include a new closure handover. SCRUM-101 and SCRUM-103 remain In Progress. This synchronization adds no new execution results and does not close defect entries or change historical coverage. Linh links the completed reports, execution record and review decisions for Khôi’s acceptance.

## 1. Requirements, ownership and evidence gates

| Requirement | Required evidence | Owner / Jira | Current evidence |
| --- | --- | --- | --- |
| Unit-testing agents | Main components; generation → execution → reporting; assertions for normal, boundary and error cases; one documented command | Phúc, Bảo supports — [SCRUM-100](https://physix.atlassian.net/browse/SCRUM-100) | Supplied, review pending: ten agents and `npm run test:unit` (generate → execute → report); 401 cases passed on 13 December (265 generated: 81 normal, 105 boundary, 79 error). See the [SCRUM-100 report](../../docs/test/SCRUM-100_Unit_Testing_Agents_Report.md) |
| System/UI automation | At least five scenarios per implemented UC; scripts, data and results | Huy; Linh reviews — [SCRUM-101](https://physix.atlassian.net/browse/SCRUM-101) | 25/25 UC units mapped to at least five groups each. Linh reviews distinctness and exclusions. |
| Functional coverage | Complete feature inventory, scenario mapping, tested/total counts and ≥80% | Huy; Linh reviews — SCRUM-101 | 41 of 43 mapped. F28 and F29 excluded from the numerator pending real AI validation. |
| Code coverage | Separate unit/system statement/line, function/method and branch reports; statement ≥80% for each level | Phúc — [SCRUM-102](https://physix.atlassian.net/browse/SCRUM-102) | Supplied, review pending: unit 89.38% statements (1751/1959), frontend system 81.17% (1358/1673) on 13 December, measured separately. See [PhysiX_Code_Coverage_Scope.md](../../docs/test/PhysiX_Code_Coverage_Scope.md) |
| Consolidated report | Agent/component/case/script/result records, mapping and coverage screenshots or exports | Linh; Khôi reviews — [SCRUM-103](https://physix.atlassian.net/browse/SCRUM-103) | This preparation draft |

SCRUM-100/101/102 block final completion of 103; 103 blocks final completion of SCRUM-32; 32 feeds final acceptance under SCRUM-99. Preparation may proceed in parallel. These are recorded Jira links, not claims that the dependent work has finished.

## 2. Main-component and testing-agent inventory

The original inventory below describes the ten agents and existing suites at `89b2e61`. The 13 December run also maps 24 cases from [circuitDiagnosis.test.ts](../../physix-platform/tests/scientific/circuitDiagnosis.test.ts) to circuit diagnosis and wiring feedback. No suite was left unmapped. See the [complete case list and results](../../docs/test/evidence/SCRUM-100-102-rerun-2026-12-13/unit-test-report.md).

| Component / source | Existing relevant tests | Agent/script and generated-case evidence | Responsible contributors |
| --- | --- | --- | --- |
| Pendulum solver and experiment: [PendulumExperiment.ts](../../physix-platform/src/experiments/simple-pendulum/PendulumExperiment.ts), [pendulumSolver.ts](../../physix-platform/src/experiments/simple-pendulum/pendulumSolver.ts), [RK4](../../physix-platform/src/simulation-core/solvers/ode/rk4Solver.ts) | [pendulumOde.test.ts](../../physix-platform/tests/scientific/pendulumOde.test.ts), [finalScientificValidation.test.tsx](../../physix-platform/tests/integration/finalScientificValidation.test.tsx) | pendulum-model-agent (17), timestep-agent (19) + existing `pendulumOde.test.ts` (26), run by `npm run test:unit` | Phúc coordinates; Bảo supplies scientific oracles |
| Ohm solver, circuit and assessment: [ohmsLawSolver.ts](../../physix-platform/src/simulation-core/solvers/electrical/ohmsLawSolver.ts), [OhmsLawExperiment.ts](../../physix-platform/src/experiments/ohms-law/OhmsLawExperiment.ts), [ohmsLawAnalysis.ts](../../physix-platform/src/experiments/ohms-law/ohmsLawAnalysis.ts) | [ohmsLawSolver.test.ts](../../physix-platform/tests/scientific/ohmsLawSolver.test.ts), [ohmsLawGuidedFlow.test.ts](../../physix-platform/tests/scientific/ohmsLawGuidedFlow.test.ts) | ohm-solver-agent (28: I = U/R for X/Y at 2–10 V, 0 V, open switch, short circuit, empty bench; found and fixed DEF-02) + existing suites | Phúc and Bảo |
| Workflow/session state: [useWorksheetStore.ts](../../physix-platform/src/store/useWorksheetStore.ts), [useOhmsLawStore.ts](../../physix-platform/src/store/useOhmsLawStore.ts), [pendulumSession.ts](../../physix-platform/src/experiments/simple-pendulum/pendulumSession.ts), [ohmsLawSession.ts](../../physix-platform/src/experiments/ohms-law/ohmsLawSession.ts) | [pendulumSession.test.ts](../../physix-platform/tests/scientific/pendulumSession.test.ts), workflow tests | controls-agent (72, UI Design §6.3 table), locale-agent (23) + existing session and Guided-flow suites (59) | Phúc; Huy supports workflow behavior |
| Browser/backend adapter: [aiAssistantService.ts](../../physix-platform/src/services/aiAssistantService.ts) | [aiAssistantService.test.ts](../../physix-platform/tests/integration/aiAssistantService.test.ts) | ai-adapter-agent (16, `fetch` mocked: provider/built-in replies, 500-character and 16 KB boundaries, HTTP and network failures, feedback) | Phúc coordinates; Linh supplies AI contracts |
| Backend handler and supporting modules: [app.js](../../physix-server/src/app.js), [ai.js](../../physix-server/src/ai.js), [validation.js](../../physix-server/src/validation.js), [rateLimit.js](../../physix-server/src/rateLimit.js), [jsonStore.js](../../physix-server/src/jsonStore.js), [kvStore.js](../../physix-server/src/kvStore.js) | [api.test.js](../../physix-server/tests/api.test.js), [worker.test.js](../../physix-server/tests/worker.test.js) | backend-validation-agent (30), rate-limit-agent (12), pii-agent (9) as isolated unit checks; existing `api.test.js`/`worker.test.js` (16) | Phúc; Linh supports provider/error behavior |
| Other main validators/utilities used by the MVP | Existing suite inventory to be classified | bounds-agent (39) for `parameterBounds.ts`; ownership of every unit-tested component is listed in the [SCRUM-100 report](../../docs/test/SCRUM-100_Unit_Testing_Agents_Report.md), section 2 | Phúc with component owners |

The default frontend Vitest suite combines scientific and integration tests. Its total must not be labelled as a pure unit-test count without classification. The supplied [per-case result index](../../docs/test/evidence/SCRUM-100/unit-test-report.md) and [JSON](../../docs/test/evidence/SCRUM-100/unit-test-report.json) list agent, component, name, kind and verdict for all 377 cases. Preserve them as evidence/appendices in the final consolidated submission; they do not replace a current-baseline run.

### 13 December execution record

Phúc’s [13 December run](../../docs/test/evidence/SCRUM-100-102-rerun-2026-12-13/README.md) used `ff6fa00` plus a documented report-mapping edit. All 401 unit cases passed. Playwright recorded 13 passes and one intentional skip. Unit statement coverage reached 89.38% and frontend system statement coverage reached 81.17%. These figures exclude [Huy’s branch](https://github.com/khoixdd/CS300-PhysiX/compare/a293860...87f44f6). Linh’s review and a run on the integrated candidate remain open.

The [machine-readable report](../../docs/test/evidence/SCRUM-100-102-rerun-2026-12-13/unit-test-report.json) contains 334 frontend and 67 backend cases. The 265 generated cases comprise 81 normal, 105 boundary and 79 error cases. The remaining 136 hand-written cases are unclassified by kind. No unit case failed or was skipped. The [Playwright log](../../docs/test/evidence/SCRUM-100-102-rerun-2026-12-13/coverage-system-run.log) records one skipped placeholder. Neither suite establishes the number of distinct scenarios per UC.

The runner recorded a dirty tree. The [patch](../../docs/test/evidence/SCRUM-100-102-rerun-2026-12-13/working-tree-diff.patch) adds suite ownership and an unmapped-suite warning. It did not change application behavior. The later commit `e5e1b4c` includes this change. No suite was rerun during this document review.

### Separate UI branch run

Huy’s [SCRUM-95](https://physix.atlassian.net/browse/SCRUM-95) note reports 417 Vitest passes, 16 Playwright passes and one skipped duplicate walkthrough at `1171734` on Windows, headless Edge 159.0.4402.55. This is a different suite from Phúc’s 401 unit cases and 13 Playwright passes. Do not combine the totals or attribute them to `87f44f6`. For SCRUM-101, map UC03.1.2 and UC03.1.2-INC3 to manual timing, guide discovery, keyboard and VI/EN checks. Map UC03.1.3 to valid and invalid N, record preservation and restoration. A learner observation remains separate from browser automation.

## 3. Existing execution evidence and commands

### 17 December integrated run

Huy used Windows, Node 24.11.1, Playwright 1.64.1 and headless Edge 159.0.4402.55 on a local production preview. Build and lint passed. The rows overlap in scope and should be read separately.

| Check | Evidence | Interpretation |
| --- | --- | --- |
| Frontend | [461 passed](../../docs/test/evidence/SCRUM-101/integrated-dec17/frontend.txt) with one worker | The first parallel run had 460 passes and one failure. T-AI-01 took 220.86 ms against 200 ms. Retest at normal concurrency. |
| Backend | [96 passed](../../docs/test/evidence/SCRUM-101/integrated-dec17/backend.txt) | Node direct and generated tests |
| System/UI | [41 passed, 1 skipped](../../docs/test/evidence/SCRUM-101/integrated-dec17/browser.txt) | The duplicate walkthrough placeholder was skipped. A learner observation remains separate. |
| AI integration | [5 passed](../../docs/test/evidence/SCRUM-101/integrated-dec17/ai.txt) | Browser and backend used a local provider stub. Real answer quality remains open. |
| Public GET checks | [4 passed](../../docs/test/evidence/SCRUM-101/integrated-dec17/deployment.txt) | Public revision `5e7b6c2` at test time |

The [integrated run](../../docs/test/SCRUM-101_System_Testing.md) gives reproduction commands. See the [Vietnamese FAQ](../../docs/test/evidence/SCRUM-101/integrated-dec17/faq-vi.png), [English FAQ](../../docs/test/evidence/SCRUM-101/integrated-dec17/faq-en.png) and [mobile teacher guide](../../docs/test/evidence/SCRUM-101/integrated-dec17/teacher-mobile.png) for the tested UI. From `physix-platform`, run `npm run test:unit`, `npm run test:e2e`, `npm run test:e2e:ai` and `npm run coverage:system` separately. Keep the tested SHA and environment with each output.

### Earlier runs and commands

| Evidence / environment | Recorded result | Interpretation and remaining action |
| --- | --- | --- |
| [SCRUM-97 validation](../../docs/test/SCRUM-97_Final_Scientific_Validation_Report.md), Windows / Node 22.15.0 | 33 new integration checks passed; full frontend suite 174 passed | Author-recorded run, not a new run for this report and not code coverage |
| Same report, focused Edge browser run | 3 passed / 1 failed, with baseline reproduction of OBS-97-01 | Retain the failure and environment; review separately from CI |
| [Cypress classroom report](../../labs/cypress-physix/docs/UI_Test_Automation_Report.md), recorded Edge run | 15 cases across five features; 20 passing test executions including data rows and bonus checks | Reusable evidence, not proof of five distinct scenarios per UC or PA5 functional coverage |
| [Historical CI checkpoint](../../docs/test/evidence/2026-12-07-report-preparation/checkpoint.json), `cb08094` | Seven successful workflows, including scientific/integration, Playwright and deployment | Workflow-level conclusions were read; no new per-case counts or coverage inferred |

Additional supplied evidence: the unit pipeline at **89b2e61** records **377 passed / 0 failed**, including 265 generated cases and 112 hand-written cases. The same-commit system coverage run records Playwright **13 passed / 1 skipped**. See [agent report](../../docs/test/SCRUM-100_Unit_Testing_Agents_Report.md) and [coverage scope](../../docs/test/PhysiX_Code_Coverage_Scope.md).

The [8 December checkpoint](../../docs/test/evidence/2026-12-08-document-sync/checkpoint.json) records seven successful workflows and the deployed release **317e533**. This is historical workflow metadata; it does not update the 89b2e61 coverage percentages. No application tests were rerun during documentation synchronization.

Current commands, executed from the respective package directories:

| Package | Existing command | Remaining PA5 work |
| --- | --- | --- |
| `physix-platform` | `npm test`; `npm run test:unit` (new, SCRUM-100) | `test:unit` runs the unit tests of both packages (agents + scientific + backend) with coverage; `npm test` still mixes unit and integration tests |
| `physix-platform` | `npm run test:e2e`; `npm run coverage:system` (new, SCRUM-102) | System coverage is collected by `coverage:system`; per-UC scenarios still need reconciling (SCRUM-101) |
| `physix-server` | `npm test` | API/Worker suite remains available; the cross-package unit pipeline is already invoked by `physix-platform` → `npm run test:unit` |
| `labs/cypress-physix` | `npm test` / `npm run test:local` | Reuse the classroom suite with the PA5 mapping and instrumentation |

The two new commands are documented in the linked SCRUM-100 and SCRUM-102 documents. Run prerequisites, browser/tool versions, environment, commit and exit status must accompany the final results. This report preparation did not rerun application tests.

### Recorded test-case detail sample

The following names and verdicts are read from the existing [33-check result export](../../docs/test/evidence/SCRUM-97/after-fix.json). They are examples of already recorded integration evidence, not newly generated agent tests or a fresh execution. The script is [finalScientificValidation.test.tsx](../../physix-platform/tests/integration/finalScientificValidation.test.tsx); Bảo owns the package and Linh reviews it.

| Recorded case name | Script | Actual recorded result |
| --- | --- | --- |
| keeps the six prescribed configurations aligned with the independent dataset | `tests/integration/finalScientificValidation.test.tsx` | Passed — recorded SCRUM-97 after-fix run |
| trial 1: solver, stopwatch and confirmed row match references | `tests/integration/finalScientificValidation.test.tsx` | Passed — recorded SCRUM-97 after-fix run |
| passes all six trial and three pair checks and rejects an inconsistent controlled pair | `tests/integration/finalScientificValidation.test.tsx` | Passed — recorded SCRUM-97 after-fix run |
| uses unrounded values on either side of the 5% resistance assessment limit | `tests/integration/finalScientificValidation.test.tsx` | Passed — recorded SCRUM-97 after-fix run |
| handles parameter boundaries, nonfinite inputs and zero-current measurements | `tests/integration/finalScientificValidation.test.tsx` | Passed — recorded SCRUM-97 after-fix run |
| renders rounded tables and exact measured graph coordinates without mutating records | `tests/integration/finalScientificValidation.test.tsx` | Passed — recorded SCRUM-97 after-fix run |

Complete the full case/result inventory from the final reviewed unit-agent and system-test runs; keep workbook IDs and test levels explicit.

## 4. UC, feature and scenario mapping

The [scenario matrix](../../docs/test/SCRUM-101_Traceability.md) provides scenario IDs by UC. The tables below reproduce the 17 December mapping for review. A group can support several UC units. Use the matrix for the latest counts. Update TC-UC02-08 for grade, chapter, lesson search and filter reset. Linh must confirm the changed case before crediting a workbook result.

### 4.1 Scenario groups by UC unit

| Unit | Groups | Remaining to five | Scenario IDs |
|---|---:|---:|---|
| UC02 | 11 | 0 | C01, C02, C03, C05, L01, L02, L03, L04, I04, H01, H02 |
| UC02-EXT1 | 5 | 0 | G01, G02, G03, G04, G05 |
| UC02-EXT2 | 6 | 0 | C04, L01, L02, L03, L04, L05 |
| UC03.1.1 | 7 | 0 | I01, I02, I03, I04, I05, I06, I07 |
| UC03.1.2 | 10 | 0 | P03, P04, P06, P07, P11, P12, P13, P17, R01, V01 |
| UC03.1.2-INC1 | 5 | 0 | P06, P11, P12, P14, P15 |
| UC03.1.2-INC2 | 5 | 0 | P06, P13, P16, P17, P18 |
| UC03.1.2-INC3 | 6 | 0 | P01, P02, P03, P04, P06, P07 |
| UC03.1.3 | 6 | 0 | I06, P05, P08, P09, P20, P22 |
| UC03.1.4 | 5 | 0 | P08, P19, P20, P21, P23 |
| UC03.2.1 | 7 | 0 | I01, I02, I03, I04, I05, I06, I07 |
| UC03.2.2 | 13 | 0 | O06, O08, O09, O10, O11, O12, O13, O14, O15, W02, O19, O20, V01 |
| UC03.2.2-INC1 | 6 | 0 | O02, O06, O07, W01, W02, W03 |
| UC03.2.2-INC2 | 5 | 0 | O07, O09, O19, O20, O21 |
| UC03.2.2-INC3 | 7 | 0 | O04, O08, O09, O10, O11, O12, O15 |
| UC03.2.3 | 7 | 0 | I06, O01, O02, O03, O04, O05, O21 |
| UC03.2.4 | 5 | 0 | O01, O05, O16, O17, O18 |
| UC03.x.1-INC1 | 5 | 0 | I01, I05, I08, I09, I10 |
| UC03.x.1-INC2 | 6 | 0 | I02, I03, I07, I08, I09, I10 |
| UC05 | 10 | 0 | P17, A01, A03, A06, A07, A08, A09, B07, A10, A13 |
| UC05-EXT1 | 6 | 0 | A01, A03, A08, A09, A10, A14 |
| UC05-EXT2 | 5 | 0 | A02, A03, A11, A12, A14 |
| UC05-EXT3 | 5 | 0 | A04, A05, A06, A10, A13 |
| UC08 | 5 | 0 | E01, E02, E03, E04, E05 |
| UC09 | 5 | 0 | B01, B02, B03, B04, B05 |

### 4.2 Feature inventory and coverage decisions

| ID | PA5 feature | Executed groups | Counted |
|---|---|---|---|
| F01 | Catalogue availability, only two executable demos and safe planned-preview navigation | C01, C02, C03 | Yes |
| F02 | Grade 11 curriculum organization and applicable grade/chapter/lesson filtering | G01, G02, G03, G04, G05 | Yes |
| F03 | Search by supported name/apparatus/keyword, filter combination, no-match and clear/recovery | C04, C05, L01, L02, L03, L04, L05 | Yes |
| F04 | Pendulum objectives, apparatus, theory, SI/display units and supported limits | I01, I02, I07, I08, I10 | Yes |
| F05 | Pendulum Introduction Back/Start and visible/guarded Open Lab entry | I04, I05 | Yes |
| F06 | Six prescribed Pendulum setups, state progression and invalid/out-of-order parameter guards | P06, P11, P12, P14, P15, P17 | Yes |
| F07 | Valid bob drag/release, angle constraints and separation of motion from stopwatch | P03, P06, P13, P16, P18 | Yes |
| F08 | Manual N=10 timing, keyboard shortcut and no automatic theoretical stop | P02, P03, P06 | Yes |
| F09 | Pendulum provisional reading, Retry versus confirmation and immutable recorded rows | P04, P07 | Yes |
| F10 | Pendulum same-session unlock and direct-URL bypass prevention | I06, P05, P20 | Yes |
| F11 | Pendulum Open Lab supported l/m/angle/N inputs, N=5/20 and invalid-N rejection | P08, P09, P22 | Yes |
| F12 | Open Lab manual t/N recording, mode separation and no Guided assessment side effect | P05, P08 | Yes |
| F13 | Pendulum labelled table/plot and comparison of compatible snapshots | P08, P23 | Yes |
| F14 | Pendulum individual and controlled-pair calculations with exact specified tolerances | P23 | Yes |
| F15 | Four conclusion groups, incomplete/fail/pass outcomes and correct completion/unlock | P19, P20 | Yes |
| F16 | Ohm objectives, apparatus/polarity, conductor/meter model and units | I01, I02, I07, I08, I10 | Yes |
| F17 | Ohm Introduction Back/Start and visible/guarded Open Lab entry | I04, I05 | Yes |
| F18 | Valid wiring plus actionable fault diagnosis, polarity and accepted series topology | O02, O06, O07, W01, W02, W03 | Yes |
| F19 | Ohm six-step guards and safe switch/conductor transitions | O06, O14 | Yes |
| F20 | X/Y five-voltage sequence, ±0.05 V match, duplicate/out-of-order rejection | O08, O15, O20 | Yes |
| F21 | Live U/I, meter assumptions, raw-value precision, units and valid recording gate | O07, O09, O19 | Yes |
| F22 | Ohm provisional/Confirm/Measure Again and pending-row control locks | O09, O10, O11, O12, O15 | Yes |
| F23 | Ohm same-session unlock, guarded direct entry and mode separation | I06, O01, O05 | Yes |
| F24 | Ohm Open Lab supported free settings/wiring, validation and multi-point recording | O02, O03, O04, O05, O21 | Yes |
| F25 | Ohm conductor/mode-labelled table, I–U plot and compatible series comparison | O16 | Yes |
| F26 | Resistance/5% assessment, conclusions and incomplete/fail/pass outcomes | O01, O16, O17, O18 | Yes |
| F27 | AI panel context identity, open/close/focus/keyboard operation beside both benches | A01, A07, A08, A09 | Yes |
| F28 | Actual frontend–backend–provider request/reply in both demos and modes | Live Guided checks in both labs. Other modes pending. | No |
| F29 | Live context, provisional/confirmed/unmeasured distinctions and grounded explanations | A10, A11, A12 and local Guided examples. Full state review pending. | No |
| F30 | Allowed suggestion, Apply/Ignore, confirmation, state/step/lock/staleness revalidation | P17, A04, A05, A06, A10, A13 | Yes |
| F31 | AI validation/loading/timeout/offline/rate-limit/failure recovery without corrupting lab state | A02, A03, A14 | Yes |
| F32 | Existing Pendulum PDF record selection/preview from unchanged confirmed snapshots | E01, E02 | Yes |
| F33 | Existing Pendulum PDF download, empty selection, generation failure and return navigation | E02, E03, E04, E05 | Yes |
| F34 | Default VI, remembered VI/EN switch, translated UI/instructions and preserved lab state | C04, I03, P02, P21, I09, I10 | Yes, provisional. [Both-mode lock checks](PhysiX_System_Test_Report.md#f34-regression-checks) still require verification. |
| F35 | Both labs restore valid confirmed records/progress/conclusions in the same tab; reject corrupt/provisional restore | P07, P21, O05, O12 | Yes |
| F36 | Restart/Cancel/confirm and exit preserve or clear only intended mode/attempt data and earned unlocks | O13 | Yes |
| F37 | Camera default view/orbit/bounded pan/zoom and isolation from apparatus drag | V01, P16 | Yes |
| F38 | Shared instruction/control panels, phase instructions, toolbar/actions and remembered panel preference | P01 | Yes |
| F39 | Loading/render/WebGL failure recovery with readable fallback and retained valid records | R01 | Yes |
| F40 | In-app Help/navigation instructions accurately describe current controls, timing and retention | H01, H02 | Yes |
| F41 | AI backend contract, payload validation/limits, sanitization, failure/rate limiting and server-side credentials | B07 | Yes |
| F42 | Existing feedback API configured/no-store/invalid/not-found behavior, without claiming reporting UI/email | B01, B02, B03, B04, B05 | Yes |
| F43 | Public SPA/API routing, health/release metadata and intended origin/security/error responses | B06, D01, D02, D03, D04 | Yes |

[Assertions, scripts and related case IDs](../../docs/test/SCRUM-101_Traceability.md#assertions-and-related-test-cases) identify the evidence for each group.

### 4.3 Historical workbook design crosswalk, 15 December

The following planning rows predate the integrated run. Sections 4.1 and 4.2 supersede their scenario estimates.

| Draft feature / UC | Design cases in supplied workbook for this main UC | Existing browser evidence to reconcile | Required next output / owner |
| --- | --- | --- | --- |
| Library/search/filter — UC02 | 8 | [catalog.spec.ts](../../physix-platform/tests/e2e/catalog.spec.ts); [01-library.cy.js](../../labs/cypress-physix/cypress/e2e/01-library.cy.js) | ≥5 named scenarios and case mapping; Huy |
| Pendulum introduction — UC03.1.1 | 6 | Catalog/navigation flows | ≥5 mapped scenarios, including entry/availability; Huy |
| Pendulum Guided — UC03.1.2 | 14 | [pendulum-guided.spec.ts](../../physix-platform/tests/e2e/pendulum-guided.spec.ts); [03-pendulum.cy.js](../../labs/cypress-physix/cypress/e2e/03-pendulum.cy.js) | Distinct normal/negative/recovery scenarios; Huy |
| Pendulum Open Lab — UC03.1.3 | 7 | Existing unlock/entry guard | Complete selected-N behavior and scenarios, including N=5/20 and invalid N; Huy |
| Pendulum results — UC03.1.4 | 10 | Guided results flow | Named table/assessment/graph scenarios; Huy with Bảo references |
| Ohm introduction — UC03.2.1 | 6 | Navigation/entry flows | ≥5 named scenarios; Huy |
| Ohm Guided — UC03.2.2 | 16 | [ohms-law-guided.spec.ts](../../physix-platform/tests/e2e/ohms-law-guided.spec.ts); [04-ohms-law.cy.js](../../labs/cypress-physix/cypress/e2e/04-ohms-law.cy.js) | Map wiring, sequence, provisional, reload and Restart scenarios; Huy/Phúc |
| Ohm Open Lab — UC03.2.3 | 6 | Existing unlock/guard flow | Valid exploration, invalid wiring and data-preservation scenarios; Huy/Phúc |
| Ohm results — UC03.2.4 | 10 | Full Guided/results flow | Named graph/assessment/record integrity scenarios; Huy/Bảo |
| Contextual AI — UC05 (partially implemented) | 29 | Built-in assistant checks; [05-assistant.cy.js](../../labs/cypress-physix/cypress/e2e/05-assistant.cy.js) | Provider integration and context/safety tests after SCRUM-94; Linh/Huy |
| Current-session PDF — UC08 (partially implemented) | 7 | Existing scientific PDF checks; browser mapping not established | Confirm supported subset and system scenarios; Linh/Huy |
| Cross-cutting VI/EN, session, keyboard/WebGL and recovery behavior | Separate NFR/session rows, not added to the main-UC counts above | [locale.spec.ts](../../physix-platform/tests/e2e/locale.spec.ts), [accessibility-rendering.spec.ts](../../physix-platform/tests/e2e/accessibility-rendering.spec.ts) | Map these to the approved feature inventory without double-counting; Huy/Linh |

The main-UC design counts are not executed case counts. A long walkthrough is not automatically five scenarios; multiple data rows are separately identified. Record the actual scenario names, workbook IDs, script paths, feature IDs, environment and results in the final mapping.

| Functional coverage input | Current value |
| --- | --- |
| Initial feature inventory | [43 features, F01–F43](PhysiX_PA5_Scope_and_Acceptance_Matrix.md#5-functional-feature-inventory). Khôi reviews scope changes |
| Features exercised by automated system tests | 41 features provisionally covered, excluding F28 and F29 |
| Functional coverage = tested / total × 100% | 41 / 43 × 100 = 95.35%, pending review. Target ≥80%. |

No percentage is inferred from the five classroom features, the candidate rows above or a passing test count.

## 5. Separate code-coverage results

### 18 December · 3d77aef before Gemini

Phúc’s [18 December run](../../docs/test/evidence/SCRUM-104-2026-12-18/README.md) used Node 22.15.0 and Edge. Percentages use covered counts divided by eligible counts. The two statement results exceed 80% for the measured scopes only.

| Suite | Statements | Lines | Functions | Branches |
| --- | --- | --- | --- | --- |
| [Unit, both packages](../../docs/test/evidence/SCRUM-104-2026-12-18/unit-clean.txt) | 2146/2331 (92.06%) | 2003/2121 (94.44%) | 310/336 (92.26%) | 1235/1414 (87.34%) |
| [System, frontend](../../docs/test/evidence/SCRUM-104-2026-12-18/system-repeat.json) | 1643/1937 (84.82%) | 15150/17091 (88.64%) | 835/961 (86.89%) | 2320/3104 (74.74%) |

- The [441 passing cases](../../docs/test/evidence/SCRUM-104-2026-12-18/unit-test-report.txt) used a [local patch](../../docs/test/evidence/SCRUM-104-2026-12-18/unit-scope.patch) excluding HTTP system tests. The separate 45 backend passes overlap the unit run.
- The first system run timed out on Ohm assistant focus. The repeat passed 41 browser cases and five provider-stub cases with one placeholder skipped. Stub tests cannot establish live service behavior.
- On 19 December the local adapter build recorded 461/461 frontend passes. The 9.4 ms and 6.6 ms observations measure the appearance of the sending indicator only. Phúc should export both coverage runs for the selected release and Linh should review exclusions.

### 17 December · AI branch measurements

Linh’s [AI integration report](../../docs/test/SCRUM-94_AI_Integration_Report.md) records 439 unit passes and statement coverage of 89.38% for frontend units and 95.99% for backend units. These percentages use different denominators.

| Level | Statements | Lines | Functions | Branches |
| --- | --- | --- | --- | --- |
| System, [export](../../docs/test/evidence/SCRUM-94/system-coverage-summary.json) | 82.98% (1507/1816) | 87.05% (13992/16073) | 82.09% (738/899) | 70.26% (1909/2717) |

The export identifies `08d87e0` while the report describes a pre-merge branch run. Preserve that distinction until a clean release-candidate run supplies matching metadata. No combined unit percentage or current production coverage is inferred.

### 13 December · measured counts from Istanbul exports

| Level | Statements | Lines | Functions | Branches |
| --- | --- | --- | --- | --- |
| Unit, frontend logic plus backend | 89.38% (1751/1959) | 91.72% (1617/1763) | 92.21% (284/308) | 86.28% (1025/1188) |
| System, frontend source only | 81.17% (1358/1673) | 83.58% (1334/1596) | 81.14% (697/859) | 66.17% (1590/2403) |

Unit totals sum covered and eligible counts from the [frontend](../../docs/test/evidence/SCRUM-100-102-rerun-2026-12-13/unit-frontend-coverage-summary.json) and [backend](../../docs/test/evidence/SCRUM-100-102-rerun-2026-12-13/unit-backend-coverage-summary.json) exports. The [system export](../../docs/test/evidence/SCRUM-100-102-rerun-2026-12-13/system-coverage-summary.json) uses different line accounting from the [native summary](../../docs/test/evidence/SCRUM-100-102-rerun-2026-12-13/system-run.json) of 13,077/15,090 lines (86.66%). Both statement figures meet 80% in their recorded scopes. System coverage has 1.17 percentage points of headroom. Prioritize F18 wiring errors and F24 Ohm Open Lab, then remeasure after UI integration.

### 7 December · historical comparison

| Test level | Measured source scope | Statement/line | Function/method | Branch | Evidence / action |
| --- | --- | --- | --- | --- | --- |
| Unit | Frontend logic (`src/simulation-core`, `experiments`, `store`, `services`, `content`, `utils`) and `physix-server/src` | 88.77 % statements (1629/1835); lines 91.24 % (1511/1656) | 91.49 % (258/282) | 84.87 % (948/1117) | `npm run test:unit`; exports in `docs/test/evidence/SCRUM-102/unit-*`; [scope](../../docs/test/PhysiX_Code_Coverage_Scope.md) |
| System/UI | Every `.ts`/`.tsx` file under `physix-platform/src`, including unloaded files | 82.56 % statements (1221/1479); lines 85.36 % (1201/1407) | 80.87 % (630/779) | 66.53 % (1475/2217) | `npm run coverage:system` (Playwright in Edge 158); exports in `docs/test/evidence/SCRUM-102/system-*`; [scope](../../docs/test/PhysiX_Code_Coverage_Scope.md) |

**Execution/provenance:** both rows are recorded at **89b2e61**; they are not measured results for the newer **317e533** code. The system row uses Istanbul-format exported counts with ordinary two-decimal rounding. The native run summary has different line counts; see the [reconciliation record](../../docs/test/evidence/2026-12-08-document-sync/coverage-reconciliation.json). Backend system coverage is not claimed by the frontend system row. Phúc supplies a fresh final run and Linh reviews the scope/results before acceptance.

Function and branch metrics must be reported; PA5 does not impose an additional 80% threshold on those metrics. Document source files, justified exclusions, tool versions, environment and commit. Do not reuse unit coverage as system coverage or average percentages without the underlying covered/total counts.

Unit and system exports/screenshots are supplied under [SCRUM-102 evidence](../../docs/test/evidence/SCRUM-102/). Final completion still needs Linh's review, a run naming the accepted current commit and the SCRUM-101 feature/scenario mapping. An unmeasured newer baseline has no implied 0% or inherited passing percentage.

## 6. Findings and completion actions

| Finding | Action / owner | Exit evidence |
| --- | --- | --- |
| Agent pipeline supplied; integrated-candidate rerun and review open | SCRUM-100 — Phúc with Bảo | Rerun supplied 13/12 (`npm run test:unit`); Linh's review pending |
| Scenario mapping supplied, review pending | SCRUM-101 — Huy; Linh reviews | Named scenarios, accepted inventory and ≥80% calculation |
| Separate measured coverage supplied at the earlier commit; scope/reconciliation/rerun open | SCRUM-102 — Phúc | Rerun supplied 13/12: both statement thresholds met, with function/branch results and exports; Linh's scope review pending |
| Live AI acceptance outstanding. Selected N passed the integrated browser check | SCRUM-94 — Linh; SCRUM-95 — Huy | Accepted behavior and actual system-test execution |
| OBS-97-01 differs between recorded Edge and current CI environments | Huy/Phúc triage; Linh records disposition | Reproduction/fix or reviewed disposition, with both environments retained |
| Report remains a preparation draft | SCRUM-103 — Linh; Khôi reviews | Complete evidence index, reconciled totals and recorded review |

No due date is assigned here to SCRUM-100–103 because estimates have not been agreed. Khôi should obtain them at the next planning review and publish the remaining schedule through the official presentation/submission dates.

## 7. Review record and sources

| Review | Status |
| --- | --- |
| Component/agent pipeline — Linh | Outputs supplied; reproducibility/oracle review and integrated-candidate evidence still required |
| Scenario mapping/functional coverage — Linh | Mapping supplied. Review and live AI evidence pending. |
| Coverage scope/results — Linh | Exports supplied; metric reconciliation, frontend system boundary and final-run review open |
| Final report — Khôi | Preparation draft; no approval recorded |

Sources: [PA5 brief](PA5.pdf), [PA4 current register](../PA4/README.md), [8 December Jira snapshot](../../docs/test/evidence/2026-12-08-document-sync/jira-sprint5.json), [current CI/health checkpoint](../../docs/test/evidence/2026-12-08-document-sync/checkpoint.json), [System Test Report](PhysiX_System_Test_Report.md), [SCRUM-97](../../docs/test/SCRUM-97_Final_Scientific_Validation_Report.md) and [Cypress report](../../labs/cypress-physix/docs/UI_Test_Automation_Report.md).

</details>

## Revision history

| Date | Version | Change |
| --- | --- | --- |
| 07/12/2026 | 0.1 draft | Prepared PA5(c) structure, component inventory, candidate UC/scenario mapping and honest evidence/coverage gaps using current Jira and repository sources. |
| 07/12/2026 | 0.2 draft | Phúc supplied agent/component mappings and unit/system coverage evidence; review remained open. |
| 08/12/2026 | 0.3 draft | Synchronized In Review statuses, command availability, case index and 317e533 metadata; corrected function count from exports and disclosed measured-commit/source-scope/line-representation differences. |
| 15/12/2026 | 0.4 draft | Reconciled 401 cases and eight metrics with the original exports. Kept the earlier run separate. |
| 18/12/2026 | 0.5 draft | Linked the integrated run and UC mapping. Recorded the timing failure, exclusions and separate coverage provenance. |
| 20/12/2026 | 0.6 draft | Added 18 December metrics and separated the local provider checks from release CI. Linked the F34 lock checks without changing the coverage count. |
| 23/12/2026 | Coordination addendum | Recorded the Jira status discrepancy without changing test verdicts or measured results. |
| 25/12/2026 | 0.7 draft | Working draft for PA5(c.4) based on the team’s Markdown report, covering testing agents, use-case mapping and separate unit and system coverage. |
| 27/12/2026 | 0.8 review | Prepared the Word report. Updated traceability and coverage using the reruns on 4bc5508. Documented the P24 failure and pending review. |
