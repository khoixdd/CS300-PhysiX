# System Test Report

## Test summary report

**Tester:** AI-assisted checkpoint reviewer, requested by Khôi; existing browser/release runs attributed to their original evidence\
**Date:** 03/12/2026

**Project:** PhysiX, Phy6 (Group 04)\
**Report owner:** Võ Quốc Linh, SCRUM-32\
**Version / status:** 0.5 draft; original rerun through 03/12/2026, official-brief addendum 04/12/2026, repository-evidence addendum 06/12/2026, testing-document synchronization 07/12/2026; final owner review and acceptance open

### Testing-document update — 7 December

The current [Master Test Plan](../PA4/PA4-Group04/PhysiX_Test_Plan.docx) is v1.1, and the [case workbook](../PA4/PA4-Group04/PhysiX_Test_Cases.xlsx) contains **693 unique cases**, replacing the 668-case design inventory. The additional 25 cases cover AI context/safety, session integrity, provisional Ohm readings and related NFRs. All 693 are marked **Not Run**; Actual Result, Tester and Tested Date are empty. This is newly supplied test design, not a test execution. It includes future-release scope; Linh must identify the implemented-UC PA5 execution set and record its results separately. No historical command results below have been changed.

### Additional evidence reviewed on 6 December

Main at `d4ea71a` includes PRs #15 and #16. The original rerun and defect snapshot below remain dated 3 December; they are not presented as a current full run on this newer build.

| Source | Recorded result | Limits / follow-up |
| --- | --- | --- |
| [Cypress classroom report](../../labs/cypress-physix/docs/UI_Test_Automation_Report.md) | 15 cases over five features; 20 passing tests including data rows and bonus accessibility checks. DEF-01 contrast was fixed and locally retested. | Classroom scope; not proof of PA5 per-UC scenario minima or measured code coverage. Production deployment/retest of the merged fix was not checked for this publication. |
| [SCRUM-97 scientific report](../../docs/test/SCRUM-97_Final_Scientific_Validation_Report.md) | 33 new checks passed after Ohm precision/ideal-mode fixes; recorded full frontend suite: 174 passed. Focused browser run: **3 passed / 1 failed**. | OBS-97-01: direct 3D bob dragging fails against both baseline and patched solver. Root cause/assignment and human scientific approval remain open. |

These runs are attributed to the linked reports and were not repeated for this publication. Do not add them to the 3 December totals, translate them into workbook execution counts or close SCRUM-32 on their basis. The linked reports document DEF-01, SCI-97-01/02 and OBS-97-01; the one-entry Bug report below is the historical checkpoint, not the cumulative current defect register. Linh must consolidate their case IDs, defects and retests into the final report.

### Tested build and environments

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

### Test results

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
| Number of use cases tested | Not yet reconciled from executed PA5 case IDs. |
| Number of test cases | Not yet reconciled for the implemented-UC execution set. The current 693-case PA4 design inventory (previously 668) is not a completed PA5 run. |
| Number of passed test cases | Not yet reconciled from Actual Result / Status / Tester / Date Tested. |
| Number of failed test cases | Not yet reconciled; no zero-failure claim for the functional case record. |
| Number of defects found | **1 observation entered in this checkpoint's Bug report (W9-01)**; cumulative product defect count not yet reconciled. |

Section (b) requires at least **3 cases per implemented UC** and execution of all cases written for this activity. Preserve PA4 future/deferred cases with their scope clearly stated, and reconcile the PA5 execution set. Do not mark unimplemented or unexecuted cases Passed or turn automated suite totals into these counts.

### PA5 Section (c) separate automation evidence

Existing Vitest/node:test and Playwright runs do not yet establish the new requirements. No testing-agent generate/run/report pipeline, feature/scenario coverage matrix or separate unit/system code-coverage outputs were found in the inspected setup. This is a gap in the reviewed evidence, not a claim about uninspected external work.

The dedicated automated-testing report required by (c.4) must contain: the agents and main components tested; case names, scripts and Passed/Failed results; at least **5 automated system/UI scenarios per UC**; an application feature inventory and scenario mapping showing **functional coverage ≥80%**; and **separate unit and system** statement/line, function and branch coverage reports. **Statement coverage must reach ≥80% for each test level.** System coverage must be collected from an instrumented application during the system test run. No function/branch percentage threshold is specified in the brief, but both metrics must be measured and reported.

Linh should coordinate those outputs with component developers and document the one-command unit test execution. This interim template-based defect report covers (b); it does not by itself fulfill the additional automated-testing document in (c.4).

### Functions covered and work still open

| Function ID / area | Evidence available | Remaining work |
| --- | --- | --- |
| UC02 | Existing catalog/navigation E2E. | Complete the planned browser/OS combinations. |
| UC03.1.2, UC03.1.4 | Pendulum scientific/workflow tests, session tests and recorded browser flow. | Consolidate actual manual case IDs, usability and final physics review. |
| UC03.2.2, UC03.2.4 | SCRUM-96 provisional/Confirm/Measure again, data-retention, restoration and assessment evidence. | Record reviewer acceptance and final case mapping/retests. |
| UC03.1.3, UC03.2.3 | Open Lab guards and session/data-isolation checks. | Complete system/browser coverage; individual Ohm terminal wiring is still pointer-only. |
| UC05 | Both panels, backend validation/rate limits and built-in guidance. | Resolve W9-01 below and test real provider context, permitted changes and outage fallback for both labs. |
| Performance / compatibility / usability | SCRUM-33 and deployment evidence. | Actual reference hardware, Firefox/Safari and customer-representative usability sign-off. |

### Execution evidence and conclusion

- [Fresh command outputs](../../docs/test/evidence/2026-12-03-checkpoint/verification.txt) and [environment / exit-code record](../../docs/test/evidence/2026-12-03-checkpoint/verification.json)
- [Observed public health response](../../docs/test/evidence/2026-12-03-checkpoint/health.json)
- [MVP 1.1 release results](../../docs/release/mvp-1.1-release-notes.md), [SCRUM-33](../../docs/test/SCRUM-33_Performance_Accessibility_Report.md), [SCRUM-96](../../docs/test/SCRUM-96_Ohms_Law_Validation_Report.md)

**Interim conclusion:** the repeated automated checks pass, but final system acceptance remains open. Live AI is incomplete, and the missing environments and usability acceptance have not been established. Linh must consolidate the actual manual case execution record and defect retests before closing SCRUM-32.

Add current-session screenshots before final review: (1) Ohm provisional reading and Confirm/Measure again; (2) confirmed-data/progress restoration after reload; (3) assistant behavior clearly distinguishing fallback from a real provider answer after integration. Record date, environment and SHA for each image. Historical Build 1 screenshots are not current execution evidence.

## Bug report

This section preserves all nine columns of the supplied Excel template. Its comments restrict **Severity** to High / Medium / Low and **Status** to Open / Closed. W9-01 is a local report identifier, not a newly created Jira issue; severity is proposed for report-owner review. Status describes this report's finding, not a Jira transition.

| Defect ID | Defect Title | Defect Description | Function ID | Severity | Reported By | Date Reported | Status | Comment |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| W9-01 | Live AI is not connected to the lab panels | At the inspected release, the shared panel displays “Live AI is not connected” and uses built-in answers; the observed public health response reports `ai: built-in`. The mandatory provider-backed contextual conversation is not available through the UI. | UC05 | High | AI-assisted checkpoint reviewer | 03/12/2026 | Open | Existing task SCRUM-94; owner Linh with UI/deployment support. Complete UI-to-proxy integration and configuration; retest both labs, context, permitted confirmations and fallback. No live provider request was made in this reporting task. |

Missing hardware/browser tests, missing customer sign-off and the skipped placeholder are **test/acceptance gaps**, listed in the summary, rather than invented software defects. Optional KV storage is a documented release limitation: `storage: none` does not by itself establish a core-demo defect. No claim of zero total product defects is made.

## Revision history and template source

| Date | Version | Change |
| --- | --- | --- |
| 03/12/2026 | 0.1 draft | Initial interim system/regression evidence summary. |
| 03/12/2026 | 0.2 draft | Reorganized to the actual `test-report template-v1.1.xlsx`: `Test summary report` with Tester/Date, and `Bug report` with its nine original column names and permitted severity/status values. |
| 04/12/2026 | 0.3 draft | Added the official PA5 (b) summary fields, functional/automated case minima and separate coverage/reporting requirements. No unmeasured coverage or unexecuted case results supplied. |
| 06/12/2026 | 0.4 draft | Linked merged Cypress and scientific evidence; disclosed the failed baseline browser interaction and kept historical test/defect totals separate. |
| 07/12/2026 | 0.5 draft | Synchronized references to supplied Master Test Plan v1.1 and 693 designed cases; all remain Not Run. No new execution, approval or coverage result recorded. |

Template source: `APCS/template/test-report template-v1.1.xlsx`. This template is **Excel, not Word**. Its sample people, 2018 dates and example login defects are not PhysiX evidence and have been replaced. Supplementary summary tables supply the build, environment and execution details absent from the otherwise minimal template. This Markdown file is the repository representation; it is not an Excel export.

Requirements: [Official PA5 brief](PA5.pdf), [Master Test Plan](../PA4/PA4-Group04/PhysiX_Test_Plan.docx), [functional case workbook](../PA4/PA4-Group04/PhysiX_Test_Cases.xlsx), [SAD v2.7](04_Rup_Sad/PhysiX_SAD_v2.7.md). See the [PA5 register](README.md) and [Week 9 report](Week09_Report.md). The SDP's **11/12 freeze and 13/12 handover** are earlier internal targets; the official **presentation is 29/12/2026 at 13:00 and submission is 31/12/2026**. Testers must record all defects, but the brief does not require every defect to be fixed before presentation. No final approval is recorded by this draft.
