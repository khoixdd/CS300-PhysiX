# System Test Report

**28 December 2026 · v0.12** — [SCRUM-32 results and findings](../../docs/test/SCRUM-32_Execution_v0.12.md) · [Separate P24 production retests](../../docs/test/SCRUM-32_Execution_2026-12-28.md). Release acceptance remains open.

## Current scope and outstanding checks

Khôi’s [scope decision](https://physix.atlassian.net/browse/SCRUM-32?focusedCommentId=10413) covers 183 original cases, 14 additions and 67 shared checks. See [Section (b)](#pa5-section-b-required-summary-totals) for the results. QA still needs to identify the operators and review 40 blocked cases and repeat 59 of the 224 local verdicts on Windows 10 22H2 with Chrome 120+ (ENV-01). Recheck the 51st Open Lab reading after refresh on the candidate.

On `c185b8e`, two signed-in P24 checks passed. The repeated angle kept Open Lab locked and the correct angle change unlocked it. Both sessions retained six rows on refresh. These outcomes supplement the original failure on `4bc5508`.

## Historical coordination update, 23 December

SCRUM-32 and SCRUM-94 now show Done. Their visible comments do not include a new closure handover. SCRUM-101 and SCRUM-103 remain In Progress. This synchronization adds no new execution results and does not close defect entries or change historical coverage. Linh links the completed reports, execution record and review decisions for Khôi’s acceptance.

## Test summary report

**Tester:** AI-assisted checkpoint reviewer, requested by Khôi; existing browser/release runs attributed to their original evidence\
**Date:** 20/12/2026 (evidence review, original execution dates retained)

**Project:** PhysiX, Phy6 (Group 04)\
**Report owner:** Võ Quốc Linh, SCRUM-32\
**Earlier version** · v0.10, reviewed on 20 December. See Section (b) below for v0.12 results.

### 20 December release review

All seven GitHub workflows succeeded on [10a89ee](https://github.com/khoixdd/CS300-PhysiX/commit/10a89ee), including [Cloudflare deployment](https://github.com/khoixdd/CS300-PhysiX/actions/runs/50508194785) and [Playwright](https://github.com/khoixdd/CS300-PhysiX/actions/runs/50508194717). In [SCRUM-104](https://physix.atlassian.net/browse/SCRUM-104), Phúc reported 41 browser passes, one intentional skip and a working assistant after signing in to the protected site. Linh still needs to review both labs on this release.

| Evidence | Result | Remaining check |
| --- | --- | --- |
| [18 December run](../../docs/test/evidence/SCRUM-104-2026-12-18/README.md) on 3d77aef | All six hosted requests used built-in guidance. Edge direct drag passed at 1600 × 1000. | Bảo and Linh compare OBS-97-01 with the original environment. |
| [Language check](../../docs/test/evidence/SCRUM-104-2026-12-18/locale-live.json) | VI → EN → VI worked at setup. The selector locked while timing. Switching after confirmation retained the row. | Khôi approved the lock on 20 December. Huy checks Help and Linh verifies the remaining F34 states. |
| 19 December [local Gemini Helium checks](../../docs/test/evidence/SCRUM-104-2026-12-19/README.md) on 3d77aef plus adapter changes | Both Guided requests returned HTTP 200, provider source, matching revision and no degradation. Pendulum stayed at 0.80 m until Apply changed it to 0.50 m. Ohm identified X, incomplete wiring, an open switch and 0 V. | Blocking the endpoint triggered fallback in both labs and controls stayed available. Repeat on the selected deployment with approved adult access. |

The production result above is Phúc’s account. No independent authenticated run was performed for this update. Record test IDs, actual answers, verdicts, tester and date before counting cases in PA5(b).

#### F34 regression checks

Run the following checks in both Pendulum modes on the selected release. Record SHA, browser, tester, date, actual results and verdict for each mode. These are expected results. The earlier Guided observation covers only part of the sequence.

1. Set a valid length and mass. Switch VI → EN → VI and verify the same values and existing records.
2. Select **Chuẩn bị / Run**. Check that the selector is disabled and the reason is available before release, after release and while timing. Attempting a change must leave the locale and measurement unchanged.
3. Stop the timer. Before recording, switch languages and compare elapsed time, cycle count and period. Confirm the trial, switch back and verify the same row and values without duplication.
4. Check that the new Pendulum exception has not changed language selection in Ohm’s Law.

### 18 December system checkpoint

Main and [public health](https://physix.physix.workers.dev/api/health) identified [3d77aef](https://github.com/khoixdd/CS300-PhysiX/commit/3d77aef). The service returned `status: ok`, `storage: none` and `ai: built-in`. Both labs reached the local backend. Live provider acceptance remains open.

| Check | Observed result | Scope and next decision |
| --- | --- | --- |
| Local browser, Linux / Chromium, 18 December | The library showed 17 cards. Both help pages opened. | Verify final screenshots and record the [first-use observation](../../docs/guides/Walkthrough.md). |
| Local Guided Pendulum and Ohm, 18 December | Each assistant received “Bước này em cần làm gì?” and returned HTTP 200 with built-in guidance via `/api/ai/assist`. | Fallback worked. Linh captures real responses from both experiments and checks context and language. |
| [Integrated browser run](../../docs/test/evidence/SCRUM-101/integrated-dec17/browser.txt), 17 December | 41 passed, one duplicate placeholder skipped on `ac8b093`. Tests 40 and 42 cover selected N and direct drag. | Huy and Bảo reconcile the original Edge observation with the retest. |
| [Frontend rerun](../../docs/test/evidence/SCRUM-101/integrated-dec17/frontend.txt) | 461 passed with one worker. The first parallel run exceeded the T-AI-01 loading threshold by 20.86 ms. | Linh repeats the timing check under normal load before deciding whether to file a defect. |

**Workbook action.** For TC-UC02-08, Huy proposed Grade 11 → Chapter IV → search Lesson 23 → switch grade → clear filters. Expected results are two cards, one matching card, a reset chapter and all 17 cards after clearing. Linh should record the accepted steps, actual outcome, tester and date in the case workbook. The [automation report](PhysiX_Automated_Testing_Report.md) records scenario counts separately from the five required functional totals below.

### 15 December review of main and branch evidence

Phúc’s [13 December run](../../docs/test/evidence/SCRUM-100-102-rerun-2026-12-13/README.md) used `ff6fa00` plus a documented report-mapping edit. All 401 unit cases passed. Playwright recorded 13 passes and one intentional skip. Unit statement coverage reached 89.38% and frontend system statement coverage reached 81.17%. These figures exclude [Huy’s branch](https://github.com/khoixdd/CS300-PhysiX/compare/a293860...87f44f6). Linh’s review and a run on the integrated candidate remain open.

The [12 December branch report](https://github.com/khoixdd/CS300-PhysiX/blob/297604f/docs/test/SCRUM-95_Pendulum_Workflow_Validation.md) records 417 Vitest passes and five Edge passes, including direct bob drag and restored N=5/20. It predates the layout and video changes in `1171734` and `87f44f6`. OBS-97-01 stays open until the original environment is compared. The larger Vitest suite and the unit pipeline have different scopes.

**Owner follow-up on 13 December.** Huy reported in [SCRUM-95](https://physix.atlassian.net/browse/SCRUM-95) that build and lint succeeded on `1171734` with 417 Vitest passes. Playwright on Windows, headless Edge 159.0.4402.55, recorded 16 passes and one skipped duplicate walkthrough. At 1024 × 768, Open Lab retained N=5 and 20 and showed the expected period and graph. At 1600 × 1000, dragging a 0.50 m pendulum reached Start timer and Retry retained the confirmed reading. The later counter change at `87f44f6` needs separate verification. The [discussion review](PA5_Jira_Review_2026-12-15.md) distinguishes Jira closure from defect disposition.

| Regression target | Expected result on the integrated build | Evidence needed |
| --- | --- | --- |
| UC03.1.2, F07–08 | Drag starts motion. The learner starts at zero and counts only same-direction returns. The video counter never stops the real trial. | Huy and Bảo record Edge version, viewport and unprompted learner outcome. |
| UC03.1.3, F11–12 | Restore both 5 and 20 after refresh. Reject zero, negatives and fractions without losing confirmed rows. | Huy records inputs, t, N and T=t/N before and after reload. |
| F18, F24 | Invalid wiring prevents an accepted reading. Correcting it permits a valid Open Lab measurement. | Huy links fault and recovery scenarios. Bảo checks units. |
| UC05, F28–31 | Both labs use actual step context. Stale or unavailable replies leave measurements unchanged. | Linh records provider and recovery runs separately. |

These are planned checks. The reviewer must enter actual results, tester, date and revision before counting them in section (b).

### Historical synchronization checkpoint — 8 December

Inspected/deployed code is **317e533**; [8 December metadata](../../docs/test/evidence/2026-12-08-document-sync/checkpoint.json) records seven successful workflows and built-in AI. [Live Jira](../../docs/test/evidence/2026-12-08-document-sync/jira-sprint5.json) records **3 Done, 6 In Review, 4 In Progress and 2 To Do**: SCRUM-100/102 are In Review, 101/103 remain To Do. No application tests, coverage measurements or workbook execution statuses were changed by this documentation task.

PR #17 supplies ten agents, `npm run test:unit`, 377 recorded passes and separate measured unit/system coverage at **89b2e61**. Statement counts meet 80% in the documented measured scopes; Linh's review and a run on the accepted newer code remain open. [Agent report](../../docs/test/SCRUM-100_Unit_Testing_Agents_Report.md), [coverage scope](../../docs/test/PhysiX_Code_Coverage_Scope.md), [metric reconciliation](../../docs/test/evidence/2026-12-08-document-sync/coverage-reconciliation.json). Function coverage is reconciled to 630/779 (80.87%); raw exports remain unchanged.

Later code introduces shared workspace/camera controls and a common circuit-diagnosis module. Retest workflows, fault messages, current scientific references, keyboard/panel geometry and the original Edge drag reproduction on the accepted build. These changes are documented in the [UI v1.5 working update](PhysiX_UI_Design_v1.5.md) and SAD v2.7.1. They do not establish new user-study results or resolve OBS-97-01 by assertion. The public AI mode and source-selected N gap remain open at this checkpoint.

### Historical reporting checkpoint — 7 December

The inspected main and live service both identify `cb08094df391a1443663b09550e05341434e6524`. All seven push workflows are successful, including Playwright and deployment. These are workflow-level metadata checks, not a fresh application-test execution by this reporting task. [CI/health checkpoint](../../docs/test/evidence/2026-12-07-report-preparation/checkpoint.json).

The [live Jira snapshot](../../docs/test/evidence/2026-12-07-report-preparation/jira-sprint5.json) records 3 Done, 4 In Review, 4 In Progress and 4 To Do. SCRUM-32 remains In Progress; SCRUM-100–103 remain To Do. Existing Done statuses do not supply missing scientific/customer approval, cross-browser evidence or code coverage.

Production health still reports `ai: built-in`. Source inspection identified the unconnected UI/provider flow and the fixed N=10 Pendulum workspace; the approved Open Lab selected-N cases remain relevant. OBS-97-01 is a recorded Edge failure while current CI Playwright is successful in a different environment; its root cause/acceptance disposition is unresolved. The dedicated PA5(c) [Automated Testing Report](PhysiX_Automated_Testing_Report.md) is now prepared as a separate draft.

### Testing-document update — 7 December

The current [Master Test Plan](../PA4/PA4-Group04/PhysiX_Test_Plan.docx) is v1.1, and the [case workbook](../PA4/PA4-Group04/PhysiX_Test_Cases.xlsx) contains **693 unique cases**, replacing the 668-case design inventory. The additional 25 cases cover AI context/safety, session integrity, provisional Ohm readings and related NFRs. All 693 are marked **Not Run**; Actual Result, Tester and Tested Date are empty. This is newly supplied test design, not a test execution. It includes future-release scope; Linh must identify the implemented-UC PA5 execution set and record its results separately. No historical command results below have been changed.

### Additional evidence reviewed on 6 December

Main at `d4ea71a` includes PRs #15 and #16. The original rerun and defect snapshot below remain dated 3 December; they are not presented as a current full run on this newer build.

| Source | Recorded result | Limits / follow-up |
| --- | --- | --- |
| [Cypress classroom report](../../labs/cypress-physix/docs/UI_Test_Automation_Report.md) | 15 cases over five features; 20 passing tests including data rows and bonus accessibility checks. DEF-01 contrast was fixed and locally retested. | Classroom scope; not proof of PA5 per-UC scenario minima or measured code coverage. Production deployment/retest of the merged fix was not checked for this publication. |
| [SCRUM-97 scientific report](../../docs/test/SCRUM-97_Final_Scientific_Validation_Report.md) | 33 new checks passed after Ohm precision/ideal-mode fixes; recorded full frontend suite: 174 passed. Focused browser run: **3 passed / 1 failed**. | OBS-97-01: direct 3D bob dragging fails against both baseline and patched solver. Root cause/assignment and human scientific approval remain open. |

These runs are attributed to the linked reports and were not repeated for this publication. Do not add them to the 3 December totals, translate them into workbook execution counts or close SCRUM-32 on their basis. The linked reports document DEF-01, SCI-97-01/02 and OBS-97-01; The Bug report below now indexes these alongside the earlier W9-01 and later W10-01/DEF-02. Linh must reconcile their case IDs, defects and retests into the final execution report.

### Historical build and environments, 3 December

| Field | Recorded value |
| --- | --- |
| Inspected / repeated-check commit | `90d5ad130e0c2f456d2d30b98026cae862c5a27e` |
| MVP 1.1 tagged code | `50fc9777183a833f6b8780bd30d7193326566e11` |
| Code relationship | `50fc977..90d5ad1` changes release-note/evidence files only; application code is unchanged. |
| Application | <https://physix.physix.workers.dev> |
| Fresh rerun environment | Linux x86_64, Node 24.22.3; isolated git-archive source snapshot using installed frontend dependencies. Backend checks run outside the restricted sandbox to permit local HTTP sockets. |
| Required project runtime | Node 22.15.0 in `.nvmrc`. The Node 24 rerun is additional evidence, not a substitute for the pinned-runtime run. |
| Existing deployed E2E evidence | MVP 1.1 release notes, Microsoft Edge 158 / Playwright 1.64.1; not rerun for this report. |
| Existing performance evidence | SCRUM-33, Windows 11, i7-10610U, 16 GB RAM, CPU/network throttling, Chromium/Edge. The reference i3 computer is not yet measured. |

### Historical test results

| Execution source | Test / check | Passed | Failed | Skipped | Actual result and evidence |
| --- | --- | --- | --- | --- | --- |
| Repeated 03/12 checkpoint | Frontend scientific/integration tests | 141 | 0 | 0 | 10 test files passed; checkpoint `frontend-tests`. |
| Repeated 03/12 checkpoint | Backend API/Worker tests | 16 | 0 | 0 | Checkpoint `backend-tests`. |
| Repeated 03/12 checkpoint | ESLint | — | — | — | Passed, exit code 0; not a functional-case count. |
| Repeated 03/12 checkpoint | TypeScript | — | — | — | Passed, exit code 0; not a functional-case count. |
| Repeated 03/12 checkpoint | Production build | — | — | — | Passed, exit code 0. Large 3D-chunk and future config-loader warnings remain. |
| Existing MVP 1.1 record | Public-site Playwright E2E | 13 | 0 | 1 | Reported in release notes; the skipped case is an intentional placeholder. |
| Existing MVP 1.1 record | Deployment smoke checks | 20 | 0 | 2 | Reported in release evidence; provider mode was not asserted and same-origin CORS was skipped. |
| Repeated 03/12 checkpoint | Public health GET | — | — | — | curl returned `status: ok`, release `90d5ad1…`, `ai: built-in`, `storage: none`. The first Python-client attempt returned 403; both attempts are retained. |

The fresh automated test total is **157 passed (141 frontend + 16 backend), 0 failed**. Static/build/health checks and the earlier E2E/smoke runs are listed separately; these numbers must not be reported as executed manual workbook cases. No new manual test-case statuses were entered or screenshots captured by this checkpoint.

### PA5 Section (b) required summary totals

The official [brief](PA5.pdf), received on 4 December, requires the following summary. These counts concern the PA5 functional case execution record, not the automated suite totals above.

| Required metric | Current report value |
| --- | --- |
| Number of use cases tested | 25. Of these, 20 have complete results and five have partial results. |
| Number of test cases | 264 selected, 224 executed locally (84.85%), 40 blocked and 0 marked Not Run. |
| Number of passed test cases | 186 (83.04% of the 224 with verdicts). |
| Number of failed test cases | 38 on `4bc5508`. |
| Number of defects found | [20 findings](../../docs/test/SCRUM-32_Execution_v0.12.md) linked to 38 failures. Review the requirement conflicts and observations before counting confirmed defects. |

Section (b) requires at least **3 cases per implemented UC** and execution of all cases written for this activity. Preserve PA4 future/deferred cases with their scope clearly stated, and reconcile the PA5 execution set. Do not mark unimplemented or unexecuted cases Passed or turn automated suite totals into these counts.

### PA5 Section (c) separate automation evidence

The [automated report](PhysiX_Automated_Testing_Report.md) covers 40 of 43 features on 27 December (93.02%), including failures. The 28 December rerun reached 92.02% unit statement coverage and 84.56% browser statement coverage. Keep the workbook verdicts separate from these runs.

The dedicated automated-testing report required by (c.4) must contain: the agents and main components tested; case names, scripts and Passed/Failed results; at least **5 automated system/UI scenarios per UC**; an application feature inventory and scenario mapping showing **functional coverage ≥80%**; and **separate unit and system** statement/line, function and branch coverage reports. **Statement coverage must reach ≥80% for each test level.** System coverage must be collected from an instrumented application during the system test run. No function/branch percentage threshold is specified in the brief, but both metrics must be measured and reported.

Linh should coordinate those outputs with component developers and document the one-command unit test execution. This interim template-based defect report covers (b); it does not by itself fulfill the additional automated-testing document in (c.4).

### Historical functions and open items before 28 December

| Function ID / area | Evidence available | Remaining work |
| --- | --- | --- |
| UC02 | Existing catalog/navigation E2E. | Complete the planned browser/OS combinations. |
| UC03.1.2, UC03.1.4 | Pendulum scientific/workflow tests, session tests and recorded browser flow. | Consolidate actual manual case IDs, usability and final physics review. |
| UC03.2.2, UC03.2.4 | SCRUM-96 provisional/Confirm/Measure again, data-retention, restoration and assessment evidence. | Record reviewer acceptance and final case mapping/retests. |
| UC03.1.3, UC03.2.3 | Open Lab guards and session/data-isolation checks. | Complete system/browser coverage; individual Ohm terminal wiring is still pointer-only. |
| UC05 | Both panels, backend validation/rate limits and built-in guidance. | Resolve W9-01 below and test real provider context, permitted changes and outage fallback for both labs. |
| Performance / compatibility / usability | SCRUM-33 and deployment evidence. | Actual reference hardware, Firefox/Safari and customer-representative usability sign-off. |

### Earlier execution evidence and conclusion

- [Fresh command outputs](../../docs/test/evidence/2026-12-03-checkpoint/verification.txt) and [environment / exit-code record](../../docs/test/evidence/2026-12-03-checkpoint/verification.json)
- [Observed public health response](../../docs/test/evidence/2026-12-03-checkpoint/health.json)
- [MVP 1.1 release results](../../docs/release/mvp-1.1-release-notes.md), [SCRUM-33](../../docs/test/SCRUM-33_Performance_Accessibility_Report.md), [SCRUM-96](../../docs/test/SCRUM-96_Ohms_Law_Validation_Report.md)

**Interim conclusion:** the repeated automated checks pass, but final system acceptance remains open. Live provider validation is incomplete, and the missing environments and usability acceptance have not been established. Linh must consolidate the actual manual case execution record and defect retests before closing SCRUM-32.

Add current-session screenshots before final review: (1) Ohm provisional reading and Confirm/Measure again; (2) confirmed-data/progress restoration after reload; (3) assistant behavior clearly distinguishing fallback from a real provider answer after integration. Record date, environment and SHA for each image. Historical Build 1 screenshots are not current execution evidence.

## Bug report

The following entries are historical. The [v0.11 report](../../docs/test/SCRUM-32_Execution_2026-12-28.md) covers the first eight findings. The [v0.12 supplement](../../docs/test/SCRUM-32_Execution_v0.12.md) includes 12 more.

This section preserves all nine columns of the supplied Excel template. Its comments restrict **Severity** to High / Medium / Low and **Status** to Open / Closed. W9-01 and W10-01 are local report identifiers, not newly created Jira issues. Severities are proposed for Linh's triage; Open/Closed records source findings and fixes, not a Jira transition or final scientific approval. This is a provisional cross-report index; reconcile duplicates and the final execution-set count before submission.

| Defect ID | Defect Title | Defect Description | Function ID | Severity | Reported By | Date Reported | Status | Comment |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| W9-01 | Live provider response unavailable | Six built-in responses on 18 December. Local live checks passed on 19 December. Phúc subsequently reported production success. | UC05 | High | AI-assisted checkpoint reviewer | 03/12/2026 | Open | Linh and Phúc verify real answers, confirmation and recovery on the same release. |
| DEF-01 | Secondary text contrast | Classroom axe checks identified low contrast; PR #15 changes the colors and the author records passing local regression checks. | UC02 / UC03.1.2 / NFR-U8 | Medium | Cypress classroom report (Phúc/team) | 04/12/2026 | Closed | Source: [Cypress report](../../labs/cypress-physix/docs/UI_Test_Automation_Report.md). Closure reflects its recorded fix/local retest; no new cross-browser or current live contrast scan performed here. |
| SCI-97-01 | Ohm readings rounded before recording | Solver rounded U/I/mA/power before immutable storage. | UC03.2.2 / UC03.2.4 | Medium | SCRUM-97 report (Bảo owns) | 06/12/2026 | Closed | PR #16 retains raw numeric outputs; recorded before-fix 11 failed/22 passed, after-fix 33 passed. Independent scientific approval remains separate. |
| SCI-97-02 | Ideal voltmeter approximation loads the circuit | Ideal mode used finite 1e12 ohm voltage-meter resistance rather than an unloaded ideal branch. | UC03.2.2 / UC03.2.4 | Medium | SCRUM-97 report (Bảo owns) | 06/12/2026 | Closed | PR #16 uses the ideal parallel resistance directly; all ideal reference rows covered in the recorded checks. |
| OBS-97-01 | Edge direct bob drag does not reach Start timer | Recorded Edge direct-drag case leaves the bob at zero release angle; it also reproduces on the baseline solver. | UC03.1.2 | Medium | SCRUM-97 report (Bảo owns) | 06/12/2026 | Open | Edge passed on ac8b093 and again on 3d77aef. Bảo and Linh compare the original environment before closure. |
| W10-01 | Pendulum Open Lab does not expose selected N | UC03.1.3 and TC-UC03.1.3-02 require chosen positive integer N, including 5/20; the original workspace used N=10 for display/calculation. | UC03.1.3 | High | AI-assisted source reviewer | 07/12/2026 | Open | SCRUM-95 is Done in Jira. Selected N passed locally according to Huy on 1171734. Merged. Edge test 40 passed on ac8b093. Linh should reconcile TC-UC03.1.3-02 and record the closure decision. No workbook result inferred. |
| DEF-02 | Empty unwired bench reported as a working circuit with K closed | Solver previously returned no fault and U/R current with no wires; the UI already blocked this state. | UC03.2.2 / circuit solver | Medium | SCRUM-100 report (Phúc owns) | 07/12/2026 | Closed | PR #17 fixes the validation. Two generated cases fail when the old condition is restored and pass after the fix, according to the supplied report. Later circuit-diagnosis changes require final regression evidence. |

Missing hardware/browser tests, missing customer sign-off and the skipped placeholder are **test/acceptance gaps**, listed in the summary, rather than invented software defects. Optional KV storage is a documented release limitation: `storage: none` does not by itself establish a core-demo defect. No claim of zero total product defects is made.

## Revision history and template source

| Date | Version | Change |
| --- | --- | --- |
| 03/12/2026 | 0.1 draft | Initial interim system/regression evidence summary. |
| 03/12/2026 | 0.2 draft | Reorganized to the actual `test-report template-v1.1.xlsx`: `Test summary report` with Tester/Date, and `Bug report` with its nine original column names and permitted severity/status values. |
| 04/12/2026 | 0.3 draft | Added the official PA5 (b) summary fields, functional/automated case minima and separate coverage/reporting requirements. No unmeasured coverage or unexecuted case results supplied. |
| 06/12/2026 | 0.4 draft | Linked merged Cypress and scientific evidence; disclosed the failed baseline browser interaction and kept historical test/defect totals separate. |
| 07/12/2026 | 0.5 draft | Synchronized references to supplied Master Test Plan v1.1 and 693 designed cases; all remain Not Run. No new execution, approval or coverage result recorded. |
| 07/12/2026 | 0.6 draft | Added live Jira/CI/health provenance, linked the automated-testing draft and indexed six sourced defect/observation entries without inventing workbook execution or coverage. |
| 08/12/2026 | 0.7 draft | Recorded merged agents/coverage, current Jira/CI baseline, DEF-02 and UI/circuit changes; retained historical results and final rerun/review requirements. |
| 15/12/2026 | 0.8 draft | Added dated rerun, branch observations and integration checks without closing defects. |
| 18/12/2026 | 0.9 draft | Recorded release health, local fallback and the integrated Edge retests. Preserved the open defect decisions. |
| 20/12/2026 | 0.10 draft | Added the local provider walkthrough, protected deployment report and Edge follow-up. Added F34 regression criteria for the approved NFR-U7 exception. |
| 23/12/2026 | Coordination addendum | Recorded the Jira status discrepancy without changing test verdicts or measured results. |
| 28/12/2026 | 0.11 | Added approved scope, execution totals and the two P24 retests. Release review remains open. |
| 28/12/2026 | 0.12 | Added 69 local verdicts, the 20 finding groups and ENV-01 rechecks. |

Template source: `APCS/template/test-report template-v1.1.xlsx`. This template is **Excel, not Word**. Its sample people, 2018 dates and example login defects are not PhysiX evidence and have been replaced. Supplementary summary tables supply the build, environment and execution details absent from the otherwise minimal template. This Markdown file is the repository representation; it is not an Excel export.

Requirements: [Official PA5 brief](PA5.pdf), [Master Test Plan](../PA4/PA4-Group04/PhysiX_Test_Plan.docx), [functional case workbook](../PA4/PA4-Group04/PhysiX_Test_Cases.xlsx), [SAD v2.7.1](04_Rup_Sad/PhysiX_SAD_v2.7.md). See the [PA5 register](README.md) and [Week 9 report](Week09_Report.md). The SDP's **11/12 freeze and 13/12 handover** are earlier internal targets; the official **presentation is 29/12/2026 at 13:00 and submission is 31/12/2026**. Testers must record all defects, but the brief does not require every defect to be fixed before presentation. No final approval is recorded by this draft.
