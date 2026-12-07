# Automated Testing Report

**PhysiX — Phy6 / Group 04**\
**Owner:** Võ Quốc Linh, SCRUM-103; Khôi reviews\
**Version / status:** 0.1 preparation draft, 07/12/2026\
**Inspected baseline:** `cb08094df391a1443663b09550e05341434e6524`

This document prepares the single report required by [PA5 Section (c)](PA5.pdf). It contains the current evidence, a component inventory and the tables the assigned owners must complete. It is not a completed automation submission: SCRUM-100–103 are To Do, agent outputs and coverage measurements have not been supplied, and final review has not occurred.

## 1. Requirements, ownership and evidence gates

| Requirement | Required evidence | Owner / Jira | Current evidence |
| --- | --- | --- | --- |
| Unit-testing agents | Main components; generation → execution → reporting; assertions for normal, boundary and error cases; one documented command | Phúc, Bảo supports — [SCRUM-100](https://physix.atlassian.net/browse/SCRUM-100) | Existing fixed tests are available; the required agent pipeline has not been demonstrated |
| System/UI automation | At least five scenarios per implemented UC; scripts, data and results | Huy; Linh reviews — [SCRUM-101](https://physix.atlassian.net/browse/SCRUM-101) | Playwright flows and the Cypress classroom suite are reusable; per-UC scenario counts are not reconciled |
| Functional coverage | Complete feature inventory, scenario mapping, tested/total counts and ≥80% | Huy; Linh reviews — SCRUM-101 | No approved denominator or resulting percentage supplied |
| Code coverage | Separate unit/system statement/line, function/method and branch reports; statement ≥80% for each level | Phúc — [SCRUM-102](https://physix.atlassian.net/browse/SCRUM-102) | Instrumentation and measured exports not supplied |
| Consolidated report | Agent/component/case/script/result records, mapping and coverage screenshots or exports | Linh; Khôi reviews — [SCRUM-103](https://physix.atlassian.net/browse/SCRUM-103) | This preparation draft |

SCRUM-100/101/102 block final completion of 103; 103 blocks final completion of SCRUM-32; 32 feeds final acceptance under SCRUM-99. Preparation may proceed in parallel. These are recorded Jira links, not claims that the dependent work has finished.

## 2. Main-component and testing-agent inventory

The rows identify source groups, not implemented agents. Developers choose the technical agent design and may split the groups while preserving coverage of the main components.

| Component / source | Existing relevant tests | Agent/script and generated-case evidence | Responsible contributors |
| --- | --- | --- | --- |
| Pendulum solver and experiment: [PendulumExperiment.ts](../../physix-platform/src/experiments/simple-pendulum/PendulumExperiment.ts), [pendulumSolver.ts](../../physix-platform/src/experiments/simple-pendulum/pendulumSolver.ts), [RK4](../../physix-platform/src/simulation-core/solvers/ode/rk4Solver.ts) | [pendulumOde.test.ts](../../physix-platform/tests/scientific/pendulumOde.test.ts), [finalScientificValidation.test.tsx](../../physix-platform/tests/integration/finalScientificValidation.test.tsx) | Not supplied; SCRUM-100 must identify the generation/run/report entry point and cases | Phúc coordinates; Bảo supplies scientific oracles |
| Ohm solver, circuit and assessment: [ohmsLawSolver.ts](../../physix-platform/src/simulation-core/solvers/electrical/ohmsLawSolver.ts), [OhmsLawExperiment.ts](../../physix-platform/src/experiments/ohms-law/OhmsLawExperiment.ts), [ohmsLawAnalysis.ts](../../physix-platform/src/experiments/ohms-law/ohmsLawAnalysis.ts) | [ohmsLawSolver.test.ts](../../physix-platform/tests/scientific/ohmsLawSolver.test.ts), [ohmsLawGuidedFlow.test.ts](../../physix-platform/tests/scientific/ohmsLawGuidedFlow.test.ts) | Not supplied; normal, voltage/resistance boundaries, invalid wiring and zero-current behavior need an explicit mapping | Phúc and Bảo |
| Workflow/session state: [useWorksheetStore.ts](../../physix-platform/src/store/useWorksheetStore.ts), [useOhmsLawStore.ts](../../physix-platform/src/store/useOhmsLawStore.ts), [pendulumSession.ts](../../physix-platform/src/experiments/simple-pendulum/pendulumSession.ts), [ohmsLawSession.ts](../../physix-platform/src/experiments/ohms-law/ohmsLawSession.ts) | [pendulumSession.test.ts](../../physix-platform/tests/scientific/pendulumSession.test.ts), workflow tests | Not supplied; include reset/data preservation, corrupt sessions and provisional/confirmed separation | Phúc; Huy supports workflow behavior |
| Browser/backend adapter: [aiAssistantService.ts](../../physix-platform/src/services/aiAssistantService.ts) | [aiAssistantService.test.ts](../../physix-platform/tests/integration/aiAssistantService.test.ts) | Not supplied; mock external requests and cover valid responses, contract boundaries, timeout/failure and stale-state handling where implemented | Phúc coordinates; Linh supplies AI contracts |
| Backend handler and supporting modules: [app.js](../../physix-server/src/app.js), [ai.js](../../physix-server/src/ai.js), [validation.js](../../physix-server/src/validation.js), [rateLimit.js](../../physix-server/src/rateLimit.js), [jsonStore.js](../../physix-server/src/jsonStore.js), [kvStore.js](../../physix-server/src/kvStore.js) | [api.test.js](../../physix-server/tests/api.test.js), [worker.test.js](../../physix-server/tests/worker.test.js) | Not supplied; distinguish isolated unit checks from API/Worker integration checks | Phúc; Linh supports provider/error behavior |
| Other main validators/utilities used by the MVP | Existing suite inventory to be classified | SCRUM-100 must reconcile remaining executable modules; a filename or an empty scaffold alone is not an implemented component | Phúc with component owners |

The default frontend Vitest suite combines scientific and integration tests. Its total must not be labelled as a pure unit-test count without classification. Agent names, generated test names, scripts and actual results must be attached when available.

## 3. Existing execution evidence and commands

| Evidence / environment | Recorded result | Interpretation and remaining action |
| --- | --- | --- |
| [SCRUM-97 validation](../../docs/test/SCRUM-97_Final_Scientific_Validation_Report.md), Windows / Node 22.15.0 | 33 new integration checks passed; full frontend suite 174 passed | Author-recorded run, not a new run for this report and not code coverage |
| Same report, focused Edge browser run | 3 passed / 1 failed, with baseline reproduction of OBS-97-01 | Retain the failure and environment; review separately from CI |
| [Cypress classroom report](../../labs/cypress-physix/docs/UI_Test_Automation_Report.md), recorded Edge run | 15 cases across five features; 20 passing test executions including data rows and bonus checks | Reusable evidence, not proof of five distinct scenarios per UC or PA5 functional coverage |
| [Current CI checkpoint](../../docs/test/evidence/2026-12-07-report-preparation/checkpoint.json), `cb08094` | Seven successful workflows, including scientific/integration, Playwright and deployment | Workflow-level conclusions were read; no new per-case counts or coverage inferred |

Current commands, executed from the respective package directories:

| Package | Existing command | Remaining PA5 work |
| --- | --- | --- |
| `physix-platform` | `npm test` | Classify unit versus integration tests; provide the agent pipeline and one-command unit activity |
| `physix-platform` | `npm run test:e2e` | Reconcile per-UC scenarios and collect system coverage from the instrumented app |
| `physix-server` | `npm test` | Integrate the appropriate isolated unit activity into the documented shared command |
| `labs/cypress-physix` | `npm test` / `npm run test:local` | Reuse the classroom suite with the PA5 mapping and instrumentation |

No new command is claimed to exist. Run prerequisites, browser/tool versions, environment, commit and exit status must accompany the final results. This report preparation did not rerun application tests.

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

## 4. Draft UC / feature / scenario mapping

This is an initial list from the current-cycle Test Plan. It is not an approved functional-coverage denominator. Linh and Khôi must confirm the inventory granularity, including implemented included/extending use cases, and keep future-release requirements explicitly separate. Feature splitting must remain consistent before and after execution.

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
| Total application features in agreed inventory | Not yet approved |
| Features exercised by automated system tests | Not yet reconciled to that inventory |
| Functional coverage = tested / total × 100% | Not calculated; threshold ≥80% |

No percentage is inferred from the five classroom features, the candidate rows above or a passing test count.

## 5. Separate code-coverage results

| Test level | Measured source scope | Statement/line | Function/method | Branch | Evidence / action |
| --- | --- | --- | --- | --- | --- |
| Unit | To be documented under SCRUM-102 | Not measured; statement target ≥80% | Not measured | Not measured | Phúc supplies instrumented run, raw covered/total counts and export |
| System/UI | To be documented under SCRUM-102 | Not measured; statement target ≥80% | Not measured | Not measured | Instrument application during the actual system run and export separately |

Function and branch metrics must be reported; PA5 does not impose an additional 80% threshold on those metrics. Document source files, justified exclusions, tool versions, environment and commit. Do not reuse unit coverage as system coverage or average percentages without the underlying covered/total counts.

Required final evidence: unit coverage export/screenshot, system coverage export/screenshot, measurement commands/configuration and the feature/scenario mapping. Their absence is an evidence gap, not a measured value of 0%.

## 6. Findings and completion actions

| Finding | Action / owner | Exit evidence |
| --- | --- | --- |
| Existing runners do not establish automatic test generation | SCRUM-100 — Phúc with Bảo | Demonstrated generate/run/report pipeline and one documented command |
| Per-UC counts and functional denominator not reconciled | SCRUM-101 — Huy; Linh reviews | Named scenarios, accepted inventory and ≥80% calculation |
| No separate measured coverage supplied | SCRUM-102 — Phúc | Both statement thresholds met with function/branch results and exports |
| Live provider AI and Open Lab selected N incomplete at source checkpoint | SCRUM-94 — Linh; SCRUM-95 — Huy | Accepted behavior and actual system-test execution |
| OBS-97-01 differs between recorded Edge and current CI environments | Huy/Phúc triage; Linh records disposition | Reproduction/fix or reviewed disposition, with both environments retained |
| Report remains a preparation draft | SCRUM-103 — Linh; Khôi reviews | Complete evidence index, reconciled totals and recorded review |

No due date is assigned here to SCRUM-100–103 because estimates have not been agreed. Khôi should obtain them at the next planning review and publish the remaining schedule through the official presentation/submission dates.

## 7. Review record and sources

| Review | Status |
| --- | --- |
| Component/agent pipeline — Linh | Awaiting actual outputs |
| Scenario mapping/functional coverage — Linh | Awaiting complete mapping and executions |
| Coverage scope/results — Linh | Awaiting measured exports |
| Final report — Khôi | Preparation draft; no approval recorded |

Sources: [PA5 brief](PA5.pdf), [PA4 current register](../PA4/README.md), [current Jira snapshot](../../docs/test/evidence/2026-12-07-report-preparation/jira-sprint5.json), [current CI/health checkpoint](../../docs/test/evidence/2026-12-07-report-preparation/checkpoint.json), [System Test Report](PhysiX_System_Test_Report.md), [SCRUM-97](../../docs/test/SCRUM-97_Final_Scientific_Validation_Report.md) and [Cypress report](../../labs/cypress-physix/docs/UI_Test_Automation_Report.md).

| Date | Version | Change |
| --- | --- | --- |
| 07/12/2026 | 0.1 draft | Prepared PA5(c) structure, component inventory, candidate UC/scenario mapping and honest evidence/coverage gaps using current Jira and repository sources. |
