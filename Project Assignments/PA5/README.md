# PA5 document set (Build 3 / MVP 1.1)

The [official PA5 brief](PA5.pdf), supplied on 4 December 2026, sets the presentation at **13:00 on 29 December 2026** and the submission deadline at **31 December 2026**, for **170 points**. It supersedes the earlier assumed course deadline. SDP v2.5 still records Sprint 5 as 30 November–13 December and an internal code freeze on 11 December; those historical planning dates have not been silently changed. Khôi should publish a revised plan covering the remaining period through presentation and submission.

The PA0–PA4 directories retain earlier coursework. The following register combines the official requirements with the existing internal commitments; a guide or sign-off required by the SDP is not presented as a separate scored section of the PA5 brief.

## PA5 execution scope — 10 December 2026

The [Scope and Acceptance Matrix v1.0](PhysiX_PA5_Scope_and_Acceptance_Matrix.md) defines the two-lab guest MVP, main/supporting UC test boundaries, existing Pendulum PDF and feedback-API regression slices, the initial 43-feature denominator, owners and remaining decision gates. User/account and cloud History remain deferred under Khôi's instruction. Functional/system mapping can start now; this is not an executed-case inventory or final acceptance. The dated register below retains its 8 December checkpoint rather than implying a fresh run.

The [Submission Checklist v1.0](PhysiX_PA5_Submission_Checklist.md) records available artifacts, remaining work and owners against the 10 December live Jira read (**3 Done, 4 In Review, 6 In Progress, 2 To Do**). The [Individual Interview Preparation v1.0](PhysiX_PA5_Individual_Interview_Preparation.md) separates assigned roles from evidenced contributions and prepares every member to explain their own work and all four teammates' work. These Vietnamese internal coordination documents do not replace the final English template-based reports or record a completed rehearsal/acceptance.

## Current documentation register — 8 December 2026

The inspected code and deployment are **317e533**. Current [Jira evidence](../../docs/test/evidence/2026-12-08-document-sync/jira-sprint5.json) records **3 Done, 6 In Review, 4 In Progress and 2 To Do**; SCRUM-100/102 are In Review and 101/103 remain To Do. [CI/health metadata](../../docs/test/evidence/2026-12-08-document-sync/checkpoint.json) records seven successful workflows and built-in AI. No local application test or coverage run was performed during this document synchronization.

| Working artifact | Current version | Available / remaining acceptance |
| --- | --- | --- |
| [SAD](04_Rup_Sad/PhysiX_SAD_v2.7.md) | 2.7.1 | Source architecture updated for shared workspace/camera and common circuit diagnosis; filename retained |
| [UI implementation update](PhysiX_UI_Design_v1.5.md) | 1.5 draft | Source-derived update to PA4 UI v1.4; Huy review, current screenshots, guides and usability retests remain open |
| [Week 9](Week09_Report.md), 30/11–06/12 | 0.5 draft | Prior-week closing draft; not rewritten to include later code/Jira activity |
| [Week 10](Week10_Report.md), 07/12–13/12 | 0.2 draft | Partial-week owner outputs, risks and next evidence; hours/percentages and PM review outstanding |
| [Execution and Tracking](Project_Execution_and_Tracking.md) | 0.6 draft | Live 15-issue register, dependencies, PR #17 and later changes |
| [System Test Report](PhysiX_System_Test_Report.md) | 0.7 draft | Template structure, historical results and seven defect/observation entries; final functional-case totals unresolved |
| [Automated Testing Report](PhysiX_Automated_Testing_Report.md) | 0.3 draft | Supplied agents/coverage reconciled; scenario/feature mapping, accepted-baseline rerun and final review open |

**Measured evidence and current code are separate:** the ten-agent pipeline records **377 passes** at **89b2e61**. At that commit unit statement coverage is **88.77%**, frontend system statement coverage **82.56%**. Later source changes require a fresh accepted-baseline run. [Coverage reconciliation](../../docs/test/evidence/2026-12-08-document-sync/coverage-reconciliation.json) corrects the documented system function count to 630/779 = 80.87%, distinguishes native/exported line metrics and preserves raw evidence. Linh must review the measurement scope, including the frontend-only system boundary.

The supplied workbook remains **693 Not Run**; published suite results do not automatically fill its execution cells. Missing worklogs/estimates are unconfirmed effort, not zero effort. The team still prepares formatted Word/Excel submissions separately; these synchronized Markdown copies do not claim customer approval, new participant sessions or blue revision formatting.

## PA4 testing-document synchronization — 7 December 2026

Khôi supplied a newer PA4 package. The [PA4 register](../PA4/README.md) now points to **Master Test Plan v1.1** and the **693-case workbook** at the existing canonical paths. They replace Plan v1.0 and the 668-case inventory; 25 unique cases were added for AI context/safety, Ohm provisional rows, session integrity and related NFRs. All 693 cases remain **Not Run**, with no Actual Result, Tester or Tested Date supplied. Linh should use this version for SCRUM-32 case selection, traceability and execution. The workbook also contains future-release cases; its total is not the PA5 executed-case count or a requirement to implement those future features.

The supplied UI Design v1.4 is identical to the existing PA4 copy, including its selected designs and Sections 8.2–8.3. This synchronization does not establish new participant sessions, retests or customer approval. The system report was v0.5 at document synchronization; the current register above lists newer working revisions. The earlier SAD v2.7 reference to Plan v1.0 belongs to its publication history; the current v2.7.1 reference/metadata now identify Plan v1.1, while the 7 December architecture content is retained.

## Repository update — 6 December 2026

The publication baseline is `d4ea71a` (PRs [#15](https://github.com/khoixdd/CS300-PhysiX/pull/15) and [#16](https://github.com/khoixdd/CS300-PhysiX/pull/16) merged). The 3 December command logs and the 4 December requirements review below retain their original dates; they are not test results for this newer build.

- [Cypress classroom package](../../labs/cypress-physix/README.md) and [UI automation report](../../labs/cypress-physix/docs/UI_Test_Automation_Report.md): 15 cases over five features, recorded as 20 passing Cypress tests including data rows and bonus checks. The merged changes also fix DEF-01 text contrast. These classroom results are reusable evidence, but do not establish PA5's five scenarios per UC, functional coverage or separate unit/system code coverage.
- [SCRUM-97 scientific validation](../../docs/test/SCRUM-97_Final_Scientific_Validation_Report.md): independent reference datasets, a raw-precision/ideal-mode correction in the Ohm solver, 33 new integration checks and a recorded full frontend result of 174 passed. Its focused browser run records **3 passed / 1 failed**; direct 3D bob dragging fails on the baseline too (OBS-97-01). Human scientific approval and integration into the final test report remain pending.
- These are results recorded by the respective authors; they were not rerun for this documentation publication. No new production-deployment verification or Jira transition is claimed. At that 6 December checkpoint, the reports were **v0.4 drafts**, with a dated addendum; owner estimates, final case totals and acceptance still require review.

## Official requirements and current gaps

| Requirement | Official minimum | Evidence / gap (updated 8 December; executions retain their commits) | Coordination |
| --- | --- | --- | --- |
| (a) Implementation | Implement the application features before the required testing; working software is graded in the presentation. | Two lab workspaces and a release exist. Live AI acceptance remains incomplete at the inspected code checkpoint. The brief does not by itself make every future experiment a committed implementation requirement. | Existing feature owners; Khôi confirms the implemented scope. |
| (b) Cases, execution and test report — 15 points | Cover all implemented UCs with at least **3 cases each**; reuse PA4 cases where appropriate. Execute all cases written for this activity and record Actual Result, Passed/Failed, Tester and Date Tested. The summary needs UC count, case count, passed count, failed count and defect count. | Template-aligned interim draft and command logs exist, but the completed PA5 case execution record and aggregate functional-case totals have not been established. Keep deferred PA4 cases explicitly separate rather than claiming them executed. | Linh coordinates; all testers provide actual results. |
| (c.1) Unit-testing agents | Agents must **generate, run and report** unit tests for main components without manual intervention. Assertions must cover normal, boundary and error/exception cases; isolate dependencies with mocks where needed. All unit tests run with one documented command. | Ten agents, cross-package generate/run/report command and 377-case evidence supplied under SCRUM-100 at 89b2e61; Linh's review and final-baseline rerun remain open. | Linh coordinates QA; component developers implement the relevant agents and tests. |
| (c.2) System/UI automation | At least **5 scenarios per UC**; inventory the application's functions/features, map scenarios to them and reach **80% functional coverage**. | Playwright flows exist. Per-UC scenario counts, the feature denominator/mapping and the resulting percentage have not been demonstrated. A passing long flow is not automatically five distinct scenarios. | Linh coordinates; Huy and domain owners support scenarios. |
| (c.3) Coverage | Report statement/line, function/method and branch coverage **separately for unit and system tests**. Statement coverage must be **at least 80% for each**. Collect system coverage while the instrumented application runs under system tests. | Separate measured exports supplied under SCRUM-102 at 89b2e61: unit statements 88.77%, frontend system statements 82.56%. Scope/reconciliation review and newer-baseline rerun remain open; function/branch metrics are reported without an additional mandated 80% threshold. | QA and developers choose the instrumentation and meaningful source scope. |
| (c.4) Automated-testing report — 30 points for all of (c) | One document listing agents/components, case names/scripts/results, feature/scenario mapping and coverage, plus screenshots or exported unit/system coverage reports. | [Preparation draft](PhysiX_Automated_Testing_Report.md) now available; agent outputs and measured coverage are supplied; review/rerun, scenario reconciliation and final consolidation remain open. This document is additional to the template-based test/defect report in (b). | Linh coordinates; developers supply code and generated reports. |
| (d) Execution and tracking — 20 points | Evidence of collaboration, progress, reporting and teamwork. | [Tracking draft](Project_Execution_and_Tracking.md) contains the live 15-issue snapshot and dependencies; actual effort and reviewer decisions still need owner evidence. | Khôi and all owners. |
| (e) Weekly reports — 5 points | Use the template, report the last project weeks leading to the presentation, and divide tasks finely with responsibilities. | Week 9 closing and Week 10 opening drafts exist. Continue reporting after 13 December through the presentation period; do not stop at the old Week 10 assumption. | Khôi, with member updates. |
| (f) Presentation and individual oral exam — 100 points | **15-minute** presentation, up to **10-minute Q&A**; each member speaks **at least 2 minutes** unless permitted otherwise. About **15–20 slides** advised. Each student answers independently about the whole project. | Final slides, timed roles, rehearsal and individual preparation are not verified in the repository. Individual answers account for **40/100**; content, delivery, teamwork and demo are 15 each. Absence receives zero for this section. | Khôi coordinates; all members prepare. |

The brief explicitly says testers are **not required to fix every discovered defect** before presentation and the team is not judged by the number left open. Record defects and their status accurately; do not invent passes or conceal known failures. This does not waive the implementation or runnable-demo requirements.

## Submission requirements

- Put only the latest document versions in **`PA5-Group04/`** and compress it as **`PA5-Group04.zip`**.
- Include a source-code README describing the features and how to install and run the application, including the required test commands.
- If the file exceeds **10 MB**, prepare a text document with the Google Drive folder link and verify instructor access, as the brief directs.
- Reconcile the report/templates and the final inventory before submission on **31 December**. Presentation is earlier, on **29 December at 13:00**.

## Deliverables

| Deliverable | Owner (Jira) | Current file | State in the repository |
| --- | --- | --- | --- |
| Software Architecture Document v2.7.1 | Phúc ([SCRUM-34](https://physix.atlassian.net/browse/SCRUM-34)) | [04_Rup_Sad/PhysiX_SAD_v2.7.md](04_Rup_Sad/PhysiX_SAD_v2.7.md) | Revised from SAD v2.6 through the release/deployment decisions of 3 December and the shared workspace/camera and circuit diagnosis update of 7 December; metadata and Test Plan reference synchronized on 8 December. This Markdown file is the repository copy; the formatted Word submission is kept on the team’s Google Drive |
| MVP release and deployment | Phúc ([SCRUM-34](https://physix.atlassian.net/browse/SCRUM-34)) | [Release mvp-1.1](https://github.com/khoixdd/CS300-PhysiX/releases/tag/mvp-1.1) · [release notes](../../docs/release/mvp-1.1-release-notes.md) · [deployment guide](../../docs/release/PhysiX_Deployment_Guide.md) · [evidence](../../docs/test/evidence/SCRUM-34/README.md) | Published and deployed. Recorded MVP 1.1 smoke results: 20 passed, 2 skipped; recorded live E2E: 13 passed, 1 skipped. The 3 December checkpoint observed deployed release `90d5ad1`; live AI remains built-in until SCRUM-94 is complete |
| Performance and accessibility report | Phúc ([SCRUM-33](https://physix.atlassian.net/browse/SCRUM-33)) | [docs/test/SCRUM-33_Performance_Accessibility_Report.md](../../docs/test/SCRUM-33_Performance_Accessibility_Report.md) | Jira Done; report available. Measurement on the reference computer and Firefox/Safari checks remain disclosed as open |
| Ohm's Law workflow and data-integrity validation | Phúc ([SCRUM-96](https://physix.atlassian.net/browse/SCRUM-96)) | [docs/test/SCRUM-96_Ohms_Law_Validation_Report.md](../../docs/test/SCRUM-96_Ohms_Law_Validation_Report.md) | Jira Done; validation report available. Keep reviewer acceptance separate from the status |
| Final system and regression test report | Linh ([SCRUM-32](https://physix.atlassian.net/browse/SCRUM-32)) | [Interim test report](PhysiX_System_Test_Report.md) | Version 0.7 draft, aligned to the two sheets and bug-report columns of `test-report template-v1.1.xlsx`; original rerun baseline `90d5ad1`, historical executions and current 8 December metadata/observation index. Manual case mapping, screenshots, missing test environments and final owner acceptance remain open |
| Unit-testing agents | Phúc; Bảo supports, Linh reviews ([SCRUM-100](https://physix.atlassian.net/browse/SCRUM-100)) | [Agent report](../../docs/test/SCRUM-100_Unit_Testing_Agents_Report.md) | In Review; recorded 377 passes at 89b2e61, no accepted current-baseline rerun claimed |
| Unit/system code coverage | Phúc; Linh reviews ([SCRUM-102](https://physix.atlassian.net/browse/SCRUM-102)) | [Scope/results](../../docs/test/PhysiX_Code_Coverage_Scope.md) | In Review; separate old-commit measurements, raw-metric reconciliation and source-boundary review documented |
| Consolidated automated-testing report | Linh ([SCRUM-103](https://physix.atlassian.net/browse/SCRUM-103)) | [Preparation draft](PhysiX_Automated_Testing_Report.md) | Version 0.3 draft; agents/coverage supplied at 89b2e61, pending review/rerun; scenario/functional mapping still open |
| Final scientific validation | Bảo ([SCRUM-97](https://physix.atlassian.net/browse/SCRUM-97)); Linh reviews | [Scientific validation report](../../docs/test/SCRUM-97_Final_Scientific_Validation_Report.md) | Merged in PR #16. Recorded numeric checks pass after precision fixes; OBS-97-01 and human scientific approval remain open |
| UI Design implementation update | Huy; Khôi reviews | [UI v1.5 draft](PhysiX_UI_Design_v1.5.md) | New shared shell, instructions, camera and diagnosis documented; original PA4 v1.4 retained; screenshots, guides and acceptance still open |
| GPT-4o mini integration and contextual assistant | Linh ([SCRUM-94](https://physix.atlassian.net/browse/SCRUM-94)) | — | Not merged. The backend proxy is deployed. Both labs now have an assistant panel (`AssistantPanel.tsx`), which shows built-in guidance until SCRUM-94 connects it to the proxy |
| User guide, teacher guide and final documentation | Huy ([SCRUM-35](https://physix.atlassian.net/browse/SCRUM-35)) | — | Not in the repository yet |
| Final presentation and live demonstration | Khôi ([SCRUM-36](https://physix.atlassian.net/browse/SCRUM-36)) | — | Not in the repository yet |
| Usability/customer checklist (SDP and Vision NFR-U1–U8) | Team | — | Not in the repository yet. Never record a signature that was not given |
| Weekly reports and Sprint 5 execution/tracking | Khôi | [Week 9](Week09_Report.md) · [Week 10](Week10_Report.md) · [Tracking](Project_Execution_and_Tracking.md) | Versions listed in the current documentation register. Weekly reports follow the course Word template content; Tracking follows the team's PA4 structure. Current Jira is verified, but owner hours/estimates and final review remain open; continue weekly reports through presentation |

Vision v2.6, Use-Case Specification v3.0, SDP v2.5, Master Test Plan v1.1 and the 693-case workbook remain the [PA4 requirements/test-design baseline](../PA4/README.md). The PA5 UI v1.5 draft documents implementation changes and unresolved gaps; it does not silently replace approved requirements.

## Decisions of 3 December 2026

These close the points raised in the Sprint 5 document review. SAD v2.7 records them; the owners of the Vision, use-case specification and SDP should carry them into their documents.

| # | Decision | Where |
| --- | --- | --- |
| 1 | Restore-after-refresh (Use-Case Specification v3.0 §5 point 6) applies to **every** experiment. The Simple Pendulum now keeps confirmed Guided and Open Lab trials and the conclusion answers in `sessionStorage` (`physix_pendulum_session`), validated as a whole, never storing a provisional reading. Ohm's Law already did | SAD §4.5.2, §1.4.1; `pendulumSession.ts`, `useWorksheetStore.ts` |
| 2 | Assistant questions hold at most **500 characters**, and the live experiment context at most **16 KB** (UTF-8 JSON), as SAD v2.6 specified: browser input, adapter and server | SAD §5.4; `validation.js`, `aiAssistantService.ts` |
| 3 | The minimum hardware profile **is** the Vision v2.6 reference environment (Core i3 8th gen, 8 GB, WebGL 2.0 integrated graphics, 20 Mbps). The unmeasured 6th-gen/4 GB/2 Mbps minimum is withdrawn | SAD §5.5 |
| 4 | Rate limits: **20 requests/min per browser tab** (anonymous `X-PhysiX-Client` id, no personal data) and **120/min per IP**, so a class behind one school IP is not throttled as one user while the total stays bounded | SAD §5.4; `app.js`, `worker.js`, `wrangler.jsonc` |
| 5 | Build tags: keep `v0.2.0` and `mvp-1.0`, and add the SDP aliases `build-1` → `f29ac91` (tip of `Huy/ui-guided-pendulum` at the PA3 deadline, 15 Nov 2026; Build 1 reached `main` only on 22 Nov in `7ea5064`) and `build-2` → `30527c2` (= `v0.2.0`). Both tags were pushed on 03/Dec/2026 (annotated) | [Tags](https://github.com/khoixdd/CS300-PhysiX/tags) |
| 6 | Ohm's Law gets its own assistant panel, beside the bench and keyboard-operable (NFR-U8), advisory only: it never wires, switches, records or unlocks | SAD §1.4.1, §6.2; `OhmsLawAssistant.tsx` |
| 7 | Repository course documents are **Markdown only**. The formatted Word submissions are prepared on the team’s Google Drive and submitted separately | This file |

**Released on 3 December 2026.** Decisions 1, 2, 4 and 6 are included in `mvp-1.1` (tagged code `50fc977`). At the 3 December checkpoint, main `90d5ad1` differed from that tag only in release notes and deployment evidence; the checkpoint health response reports that deployed SHA. Main was `d4ea71a` at the 6 December checkpoint and is now inspected at `317e533`, including the later agents, diagnosis and UI/camera changes described in the current register. See the [MVP 1.1 release notes](../../docs/release/mvp-1.1-release-notes.md) and the [interim test report](PhysiX_System_Test_Report.md). Publication does not close the remaining acceptance work in the table above.

## Where PA5 documents live

- **Versioned course artifacts that replace a PA4 artifact** (SAD, and later any Vision, Use-Case, SDP or test-plan revision) go in this directory as Markdown, in the same numbered folders as PA1–PA4, with their revision history. The formatted Word copies for grading (revisions in blue) live on the team’s Google Drive.
- **Task-level test reports, release notes and the deployment guide** stay in [`docs/`](../../docs/README.md). The code, the GitHub release and `AGENTS.md` link to them, so moving them would break those links. They are listed above as part of the PA5 set.
- Place the remaining deliverables (test report, guides, weekly reports, presentation) here when they are ready, and update the table.

## Software references

- Current release [mvp-1.1](https://github.com/khoixdd/CS300-PhysiX/releases/tag/mvp-1.1), tagged code `50fc9777183a833f6b8780bd30d7193326566e11`. The 3 December report checkpoint is at deployed main `90d5ad130e0c2f456d2d30b98026cae862c5a27e`.
- Earlier Build 3 release [mvp-1.0](https://github.com/khoixdd/CS300-PhysiX/releases/tag/mvp-1.0), commit `53337f7b9aafe04031f3e5b1259b97de3cb1c996`.
- Production: <https://physix.physix.workers.dev> (health: <https://physix.physix.workers.dev/api/health>). Every merge to `main` deploys automatically through `.github/workflows/deploy-cloudflare.yml`.
- Previous release: [v0.2.0](https://github.com/khoixdd/CS300-PhysiX/releases/tag/v0.2.0) (Build 2, PA4).
- [Repository documentation index](../../docs/README.md)
