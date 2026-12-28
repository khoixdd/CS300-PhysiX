# PA5 document set (Build 3 / MVP 1.1)

**28 December 2026** — [SCRUM-32 v0.12](../../docs/test/SCRUM-32_Execution_v0.12.md) · [P24 and coverage](../../docs/test/SCRUM-32_Execution_2026-12-28.md) · [Help deployment](https://github.com/khoixdd/CS300-PhysiX/actions/runs/52286613926). PM acceptance remains pending.

The [official PA5 brief](PA5.pdf), supplied on 4 December 2026, sets the presentation at **13:00 on 29 December 2026** and the submission deadline at **31 December 2026**, for **170 points**. It supersedes the earlier assumed course deadline. SDP v2.5 still records Sprint 5 as 30 November–13 December and an internal code freeze on 11 December; those historical planning dates have not been silently changed. The [continuation plan](PA5_Presentation_Plan.md) proposes checkpoints through submission.

The PA0–PA4 directories retain earlier coursework. The following register combines the official requirements with the existing internal commitments; a guide or sign-off required by the SDP is not presented as a separate scored section of the PA5 brief.

<a id="current-documentation-register--8-december-2026"></a>

## Rehearsal and submission status, 28 December

Use the [20-slide PDF](presentation/PhysiX_PA5_Presentation.pdf), [five scripts](presentation/talk-scripts/README.md) and [runbook](presentation/presentation-runbook.md). The 15-minute plan covers slides 1–18. Slides 19–20 support Q&A. Actual speaking times and backup playback still need a rehearsal.

The [tracking report](Project_Execution_and_Tracking.md) records eight Done, four Testing, three In Review and one In Progress. The approved test scope covers 264 cases. The [system report](PhysiX_System_Test_Report.md) records 186 passes, 38 failures, 40 blocked cases and 0 marked Not Run on `4bc5508`. See [v0.12 evidence](../../docs/test/SCRUM-32_Execution_v0.12.md) for 20 findings and 59 Windows rechecks. P24 retests on `c185b8e` and the Help deployment on `d741c5d` are separate.

## Historical PA5 report summary — 23 December 2026

The board now has **11 Done, four In Progress and one In Review**. SCRUM-32 and SCRUM-94 show Done, but new closure evidence is not visible in their comment threads. Refer to [Tracking](Project_Execution_and_Tracking.md) for the remaining review.

[Presentation PDF, source and speaking scripts](presentation/README.md) are published for rehearsal. Each person has at least two minutes in the 15-minute plan.

**Release candidate in review.** All seven GitHub workflows succeeded on [10a89ee](https://github.com/khoixdd/CS300-PhysiX/commit/10a89ee), including [Cloudflare deployment](https://github.com/khoixdd/CS300-PhysiX/actions/runs/50508194785) and [Playwright](https://github.com/khoixdd/CS300-PhysiX/actions/runs/50508194717). In [SCRUM-104](https://physix.atlassian.net/browse/SCRUM-104), Phúc reported 41 browser passes, one intentional skip and a working assistant after signing in to the protected site. Linh still needs to review both labs on this release.

**Language selection · 20 December.** Khôi approved the [NFR-U7 exception](PhysiX_PA5_Scope_and_Acceptance_Matrix.md) for both Pendulum modes. VI/EN locks from Run until Stop. Huy and Linh verify Help and [F34](PhysiX_System_Test_Report.md#f34-regression-checks) on the candidate.

The [demo](https://physix.physix.workers.dev) uses Cloudflare Access for approved adults. The [local Gemini Helium checks](../../docs/test/evidence/SCRUM-104-2026-12-19/README.md) support the demo. On 20 December Khôi approved the switch from GPT-4o mini to Gemini Helium for PA5 in the [scope matrix v1.2](PhysiX_PA5_Scope_and_Acceptance_Matrix.md). Confirm reviewer access before rehearsal. The protected deployment does not establish approval for Grade 11 use.

| Report | Latest finding | Next owner action |
| --- | --- | --- |
| [Week 11](Week11_Report.md) v0.4 | Closing draft for 14–20 December. | Confirm member estimates and effort. |
| [Week 12](Week12_Report.md) v0.2 | Plan for 21–27 December. | Verify access and rehearse the backup. |
| [Execution and tracking](Project_Execution_and_Tracking.md) v0.11 | 16 tasks · 11 Done, 4 In Progress, 1 In Review. | Khôi records readiness under SCRUM-99. |
| [System test report](PhysiX_System_Test_Report.md) v0.10 | Live Guided checks on a local build. Production success reported by Phúc. | Linh reconciles cases and defects on the candidate. |
| [Automated testing](PhysiX_Automated_Testing_Report.md) v0.6 | [18 December run](../../docs/test/evidence/SCRUM-104-2026-12-18/README.md) on 3d77aef. Unit statements 92.06%, frontend system statements 84.82%. | Phúc and Linh verify scope and repeat on the chosen build. |

**Evidence for review.** See the [integrated run](../../docs/test/SCRUM-101_System_Testing.md), [scenario matrix](../../docs/test/SCRUM-101_Traceability.md), [AI integration report](../../docs/test/SCRUM-94_AI_Integration_Report.md), [Student](../../docs/guides/Student.md) and [Teacher](../../docs/guides/Teacher.md) guides and [first-use observation](../../docs/guides/Walkthrough.md). The first parallel frontend run missed the AI loading threshold. A single-worker rerun passed. The team still needs the final workbook, UI evidence, rehearsal and sign-off before packaging.

## Historical documentation register — 15 December 2026

Main is `f50d5ea`. The [15 December Jira review](PA5_Jira_Review_2026-12-15.md) covers all 15 issues and 29 comments. **4 Done, 4 In Review, 7 In Progress, 0 To Do.** SCRUM-95 is Done in Jira on unmerged branch work. SCRUM-101 and 103 are In Progress. No deployment or reviewer approval is inferred.

Phúc’s [13 December run](../../docs/test/evidence/SCRUM-100-102-rerun-2026-12-13/README.md) used `ff6fa00` plus a documented report-mapping edit. All 401 unit cases passed. Playwright recorded 13 passes and one intentional skip. Unit statement coverage reached 89.38% and frontend system statement coverage reached 81.17%. These figures exclude [Huy’s branch](https://github.com/khoixdd/CS300-PhysiX/compare/a293860...87f44f6). Linh’s review and a run on the integrated candidate remain open.

Huy reported 417 Vitest and 16 Playwright passes with one Playwright skip on `1171734` in [SCRUM-95](https://physix.atlassian.net/browse/SCRUM-95). These results predate the 14 December video counter. Bảo’s scientific review of the guidance, a learner observation and the Edge disposition remain outstanding.

| Working document | Version | Next decision or evidence |
| --- | --- | --- |
| [Scope matrix](PhysiX_PA5_Scope_and_Acceptance_Matrix.md) | 1.1 | Two labs, guest mode, 43 initial features. Review mapping and integrated N behavior. |
| [Submission checklist](PhysiX_PA5_Submission_Checklist.md) and [team interview preparation](PhysiX_PA5_Individual_Interview_Preparation.md) | 1.1 each | Confirm document owners, contribution evidence and actual rehearsal. |
| [SAD](04_Rup_Sad/PhysiX_SAD_v2.7.md) | 2.7.1 | Source-tree correction on 13 December. |
| [UI update](PhysiX_UI_Design_v1.5.md) | 1.5.1 draft | Huy and Bảo verify timing, wiring and Edge behavior after integration. |
| [Week 9](Week09_Report.md) · [Week 10](Week10_Report.md) · [Week 11](Week11_Report.md) | 0.6 · 0.3 · 0.1 drafts | Verify owner estimates, close Week 11 on 20 December and continue through presentation. |
| [Tracking](Project_Execution_and_Tracking.md) | 0.7 draft | Obtain Linh’s decisions on 97, 100 and 102 and confirm estimates. |
| [System report](PhysiX_System_Test_Report.md) | 0.8 draft | Reconcile PA5 executed case IDs and defects independently of automated totals. |
| [Automated report](PhysiX_Automated_Testing_Report.md) | 0.4 draft | Review scope and scenario mapping, then measure the integrated build. |
| [Presentation plan](PA5_Presentation_Plan.md) | 0.1 proposal | Agree speaking order, run the demo and record individual practice. |

## Historical documentation register — 8 December 2026

The inspected code and deployment are **317e533**. Archived [Jira evidence](../../docs/test/evidence/2026-12-08-document-sync/jira-sprint5.json) records **3 Done, 6 In Review, 4 In Progress and 2 To Do**; SCRUM-100/102 are In Review and 101/103 remain To Do. [CI/health metadata](../../docs/test/evidence/2026-12-08-document-sync/checkpoint.json) records seven successful workflows and built-in AI. No local application test or coverage run was performed during this document synchronization.

| Working artifact | Version on 8 December | Available / remaining acceptance |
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

The supplied UI Design v1.4 is identical to the existing PA4 copy, including its selected designs and Sections 8.2–8.3. This synchronization does not establish new participant sessions, retests or customer approval. The system report was v0.5 at document synchronization; the historical 8 December register lists newer working revisions. The earlier SAD v2.7 reference to Plan v1.0 belongs to its publication history; the current v2.7.1 reference/metadata now identify Plan v1.1, while the 7 December architecture content is retained.

## Repository update — 6 December 2026

The publication baseline is `d4ea71a` (PRs [#15](https://github.com/khoixdd/CS300-PhysiX/pull/15) and [#16](https://github.com/khoixdd/CS300-PhysiX/pull/16) merged). The 3 December command logs and the 4 December requirements review below retain their original dates; they are not test results for this newer build.

- [Cypress classroom package](../../labs/cypress-physix/README.md) and [UI automation report](../../labs/cypress-physix/docs/UI_Test_Automation_Report.md): 15 cases over five features, recorded as 20 passing Cypress tests including data rows and bonus checks. The merged changes also fix DEF-01 text contrast. These classroom results are reusable evidence, but do not establish PA5's five scenarios per UC, functional coverage or separate unit/system code coverage.
- [SCRUM-97 scientific validation](../../docs/test/SCRUM-97_Final_Scientific_Validation_Report.md): independent reference datasets, a raw-precision/ideal-mode correction in the Ohm solver, 33 new integration checks and a recorded full frontend result of 174 passed. Its focused browser run records **3 passed / 1 failed**; direct 3D bob dragging fails on the baseline too (OBS-97-01). Human scientific approval and integration into the final test report remain pending.
- These are results recorded by the respective authors; they were not rerun for this documentation publication. No new production-deployment verification or Jira transition is claimed. At that 6 December checkpoint, the reports were **v0.4 drafts**, with a dated addendum; owner estimates, final case totals and acceptance still require review.

## Official requirements and current gaps

| Requirement | Official minimum | Evidence / gap (updated 28 December; executions retain their commits) | Coordination |
| --- | --- | --- | --- |
| (a) Implementation | Implement the application features before the required testing; working software is graded in the presentation. | Two lab workspaces and a release exist. Live AI acceptance remains incomplete at the inspected code checkpoint. The brief does not by itself make every future experiment a committed implementation requirement. | Existing feature owners; Khôi confirms the implemented scope. |
| (b) Cases, execution and test report — 15 points | Cover all implemented UCs with at least **3 cases each**; reuse PA4 cases where appropriate. Execute all cases written for this activity and record Actual Result, Passed/Failed, Tester and Date Tested. The summary needs UC count, case count, passed count, failed count and defect count. | [Register v0.12](../../docs/test/SCRUM-32_Execution_v0.12.md) covers 25 use cases and 264 cases. Of these, 224 have local verdicts and 40 remain blocked. Confirm operators and retest 59 under ENV-01. | Linh coordinates; all testers provide actual results. |
| (c.1) Unit-testing agents | Agents must **generate, run and report** unit tests for main components without manual intervention. Assertions must cover normal, boundary and error/exception cases; isolate dependencies with mocks where needed. All unit tests run with one documented command. | Ten agents. 444 unit passes on 4bc5508 and 455 on c185b8e. | Linh coordinates QA; component developers implement the relevant agents and tests. |
| (c.2) System/UI automation | At least **5 scenarios per UC**; inventory the application's functions/features, map scenarios to them and reach **80% functional coverage**. | The proposed mapping covers 25 UC units and 40/43 features. P24 failed. Real-provider checks and current deployment evidence remain open. | Linh coordinates; Huy and domain owners support scenarios. |
| (c.3) Coverage | Report statement/line, function/method and branch coverage **separately for unit and system tests**. Statement coverage must be **at least 80% for each**. Collect system coverage while the instrumented application runs under system tests. | On c185b8e, unit statement coverage reached 92.02% and browser statement coverage reached 84.56%. The [automated report](PhysiX_Automated_Testing_Report.md) retains its 27 December baseline. | QA and developers choose the instrumentation and meaningful source scope. |
| (c.4) Automated-testing report — 30 points for all of (c) | One document listing agents/components, case names/scripts/results, feature/scenario mapping and coverage, plus screenshots or exported unit/system coverage reports. | [Review copy v0.8](PhysiX_Automated_Testing_Report.md) and [dated evidence](../../docs/test/evidence/SCRUM-103-2026-12-27/README.md). Khôi’s review and reconciliation with PA5(b) remain open. | Linh coordinates; developers supply code and generated reports. |
| (d) Execution and tracking — 20 points | Evidence of collaboration, progress, reporting and teamwork. | [Tracking v0.16](Project_Execution_and_Tracking.md) records 16 issues, the Help deployment and the updated evidence. | Khôi and all owners. |
| (e) Weekly reports — 5 points | Use the template, report the last project weeks leading to the presentation, and divide tasks finely with responsibilities. | Weeks 9–12 have closing drafts. [Week 12 v0.7](Week12_Report.md) lists the 28 December follow-up separately. Record the presentation after it happens. | Khôi, with member updates. |
| (f) Presentation and individual oral exam — 100 points | **15-minute** presentation, up to **10-minute Q&A**; each member speaks **at least 2 minutes** unless permitted otherwise. About **15–20 slides** advised. Each student answers independently about the whole project. | [Slides and scripts](presentation/README.md) provide timed roles. Rehearsal and final evidence review remain open. Individual answers account for **40/100**; content, delivery, teamwork and demo are 15 each. Absence receives zero for this section. | Khôi coordinates; all members prepare. |

The brief explicitly says testers are **not required to fix every discovered defect** before presentation and the team is not judged by the number left open. Record defects and their status accurately; do not invent passes or conceal known failures. This does not waive the implementation or runnable-demo requirements.

## Submission requirements

- Put only the latest document versions in **`PA5-Group04/`** and compress it as **`PA5-Group04.zip`**.
- Include a source-code README describing the features and how to install and run the application, including the required test commands.
- If the file exceeds **10 MB**, prepare a text document with the Google Drive folder link and verify instructor access, as the brief directs.
- Reconcile the report/templates and the final inventory before submission on **31 December**. Presentation is earlier, on **29 December at 13:00**.

## Deliverables

| Deliverable | Owner (Jira) | Current file | State in the repository |
| --- | --- | --- | --- |
| Software Architecture Document v2.7.1 | Phúc ([SCRUM-34](https://physix.atlassian.net/browse/SCRUM-34)) | [04_Rup_Sad/PhysiX_SAD_v2.7.md](04_Rup_Sad/PhysiX_SAD_v2.7.md) | Revised from SAD v2.6 through the release/deployment decisions of 3 December and the shared workspace/camera and circuit diagnosis update of 7 December; metadata and Test Plan reference synchronized on 8 December, source tree corrected on 13 December. This Markdown file is the repository copy; the formatted Word submission is kept on the team’s Google Drive |
| MVP release and deployment | Phúc ([SCRUM-34](https://physix.atlassian.net/browse/SCRUM-34)) | [Release mvp-1.1](https://github.com/khoixdd/CS300-PhysiX/releases/tag/mvp-1.1) · [release notes](../../docs/release/mvp-1.1-release-notes.md) · [deployment guide](../../docs/release/PhysiX_Deployment_Guide.md) · [evidence](../../docs/test/evidence/SCRUM-34/README.md) | Published and deployed. Recorded MVP 1.1 smoke results: 20 passed, 2 skipped; recorded live E2E: 13 passed, 1 skipped. The 3 December checkpoint observed deployed release `90d5ad1`. The current protected candidate is 10a89ee. |
| Performance and accessibility report | Phúc ([SCRUM-33](https://physix.atlassian.net/browse/SCRUM-33)) | [docs/test/SCRUM-33_Performance_Accessibility_Report.md](../../docs/test/SCRUM-33_Performance_Accessibility_Report.md) | Jira Done; report available. Measurement on the reference computer and Firefox/Safari checks remain disclosed as open |
| Ohm's Law workflow and data-integrity validation | Phúc ([SCRUM-96](https://physix.atlassian.net/browse/SCRUM-96)) | [docs/test/SCRUM-96_Ohms_Law_Validation_Report.md](../../docs/test/SCRUM-96_Ohms_Law_Validation_Report.md) | Jira Done; validation report available. Keep reviewer acceptance separate from the status |
| Final system and regression test report | Linh ([SCRUM-32](https://physix.atlassian.net/browse/SCRUM-32)) | [Interim test report](PhysiX_System_Test_Report.md) | v0.12 covers 25 use cases. Confirm operators, review findings and resolve 40 blocked cases. |
| Unit-testing agents | Phúc; Bảo supports, Linh reviews ([SCRUM-100](https://physix.atlassian.net/browse/SCRUM-100)) | [Agent report](../../docs/test/SCRUM-100_Unit_Testing_Agents_Report.md) | Jira Done. 455 unit passes on c185b8e. |
| Unit/system code coverage | Phúc; Linh reviews ([SCRUM-102](https://physix.atlassian.net/browse/SCRUM-102)) | [Scope/results](../../docs/test/PhysiX_Code_Coverage_Scope.md) | Jira Done. On c185b8e, unit statement coverage reached 92.02% and browser statement coverage reached 84.56%. |
| Consolidated automated-testing report | Linh ([SCRUM-103](https://physix.atlassian.net/browse/SCRUM-103)) | [Review copy](PhysiX_Automated_Testing_Report.md) | Version 0.8, 27 December. Pending QA and PM review. See [evidence](../../docs/test/evidence/SCRUM-103-2026-12-27/README.md) for P24 and the tested source. |
| Final scientific validation | Bảo ([SCRUM-97](https://physix.atlassian.net/browse/SCRUM-97)); Linh reviews | [Scientific validation report](../../docs/test/SCRUM-97_Final_Scientific_Validation_Report.md) | Merged in PR #16. Recorded numeric checks pass after precision fixes; OBS-97-01 and human scientific approval remain open |
| UI Design implementation update | Huy; Khôi reviews | [UI v1.5.2 draft](PhysiX_UI_Design_v1.5.md) | New shared shell, instructions, camera and diagnosis documented; original PA4 v1.4 retained; final screenshots and acceptance still open |
| Contextual assistant | Linh ([SCRUM-94](https://physix.atlassian.net/browse/SCRUM-94)) | [AI integration report](../../docs/test/SCRUM-94_AI_Integration_Report.md) | Testing in the 28 December snapshot. Verify F28 and F29 on the candidate. |
| User guide, teacher guide and final documentation | Huy ([SCRUM-35](https://physix.atlassian.net/browse/SCRUM-35)) | [Student](../../docs/guides/Student.md) and [Teacher](../../docs/guides/Teacher.md) guides | VI/EN Help merged at d741c5d. A [classmate outside the team](../../docs/guides/Walkthrough.md) completed Guided Pendulum. Three steps still need observation. |
| Final presentation and live demonstration | Khôi ([SCRUM-36](https://physix.atlassian.net/browse/SCRUM-36)) | [Outline](PA5_Presentation_Plan.md) | 18 main slides, two Q&A slides and five synchronized scripts. Check sign-in, elapsed times and backup. |
| Usability/customer checklist (SDP and Vision NFR-U1–U8) | Team | — | Not in the repository yet. Never record a signature that was not given |
| Weekly reports and Sprint 5 execution/tracking | Khôi | [Week 9](Week09_Report.md) · [Week 10](Week10_Report.md) · [Week 11](Week11_Report.md) · [Week 12](Week12_Report.md) · [Tracking](Project_Execution_and_Tracking.md) | Week 12 v0.7 and Tracking v0.16 include the 28 December supplement. Add actual outcomes after presentation. |

Vision v2.6, Use-Case Specification v3.0, SDP v2.5, Master Test Plan v1.1 and the 693-case workbook remain the [PA4 requirements/test-design baseline](../PA4/README.md). The PA5 UI v1.5.2 draft documents implementation changes and unresolved gaps; it does not silently replace approved requirements.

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

## Revision history

- 28 December 2026 — Reconciled the rehearsal package, approved scope, case totals and remaining review work.

- 27 December 2026 — Updated SCRUM-103 to v0.8 with the local retest, dated evidence and open review decisions.

- 18 December 2026 — Updated Week 11, added the Week 12 plan and linked the integrated run, guides and remaining acceptance evidence.

- 15 December 2026 — Reviewed 29 comments across 15 issues. Added the 13 December rerun, separated the UI branch from main and indexed the weekly and presentation drafts. Dated earlier entries retain their original evidence.
