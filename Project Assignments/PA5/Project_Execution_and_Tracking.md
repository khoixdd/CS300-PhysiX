# Project Execution and Tracking Report

**PhysiX – 3D Virtual Physics Laboratory**\
**Sprint 5:** 30 November–13 December 2026, Phy6 (Group 04)

| Field | Record |
| --- | --- |
| Prepared by | AI-assisted draft for Đặng Trần Tuấn Khôi, PM / PO / BA |
| Version / cut-off | 0.4 draft; original command evidence through 03/12/2026, official-brief addendum 04/12/2026, board/repository addendum 06/12/2026 |
| Evidence basis | SDP v2.5; PA5 register; SAD v2.7; PRs #12–14; release and checkpoint evidence |
| Repository baseline | `90d5ad130e0c2f456d2d30b98026cae862c5a27e` |
| Structure reference | The team's [PA4 tracking report](../PA4/PA4-Group04/Project_Execution_and_Tracking.docx), Sections 1–10. No separate course Tracking template was found in `APCS/template`. |

## 1. Purpose and assessment basis

This report records Sprint 5 execution, ownership, collaboration, quality evidence and remaining handover work against SDP v2.5. It follows the structure of the team's PA4 tracking report. The official [PA5 brief](PA5.pdf), received on 4 December, sets presentation on **29 December at 13:00** and submission on **31 December**. These are course deadlines; the SDP's earlier Sprint 5 dates remain internal planning history until revised.

## 2. Baseline plan versus observed status

| SDP v2.5 baseline | Observed at the reporting cut-off |
| --- | --- |
| Sprint 5: 70 planned person-hours; 14 hours per member on average. | Actual hours and owner completion estimates have not been supplied. |
| Stabilize and verify Build 3; fix defects and complete the MVP features. | Both labs are deployed; Ohm provisional rows and both session stores have implementation/test evidence. Live AI acceptance remains open. |
| Public MVP deployment and source/run instructions. | mvp-1.1 is published; Cloudflare deployment, guide and CI/CD evidence are available. |
| Full browser/performance verification and signed usability checklist. | Reports exist, but actual reference hardware, Firefox/Safari and customer usability sign-off remain open. |
| Test report, user/teacher guides, presentation, Week 9–10 reports and handover. | Test/Week 9/tracking drafts exist. Guides, presentation and final acceptance are not verified in the repository. |

## 3. Sprint progress and Jira evidence

At the original 3 December cut-off, no current Sprint 5 board export, worklog or burndown had been supplied. A Sprint 5 screenshot subsequently supplied by Khôi shows 11 issues: **3 In Review, 8 In Progress, 0 Done**. This is a supplied snapshot, not a live Jira query or a completion percentage. No current worklogs, actual hours or effort-weighted completion are verified.

Repository evidence is recorded separately from board status and reviewer acceptance. Work outside the repository remains subject to owner confirmation.

## 4. Sprint 5 issue register

| Issue / owner | Scope | Board status | Evidence and remaining acceptance |
| --- | --- | --- | --- |
| SCRUM-32 / Linh | System and regression report | In Progress (supplied snapshot) | [Interim report](PhysiX_System_Test_Report.md), v0.4 draft. Complete case mapping, automation/coverage evidence, screenshots, missing environments and owner review. |
| SCRUM-33 / Phúc; Huy review | Performance and accessibility | Not verified from live Jira | [Task report](../../docs/test/SCRUM-33_Performance_Accessibility_Report.md). Reference-computer and Firefox/Safari verification remain open. |
| SCRUM-34 / Phúc | Deployment and architecture | Not verified from live Jira | Published/deployed releases, CI/CD and SAD v2.7. Keep documentation and tested/deployed SHA aligned after later fixes. |
| SCRUM-35 / Huy | User/teacher guides and final documentation | Not verified from live Jira | Completed guides not verified in repository. Validate their instructions against the released UI. |
| SCRUM-36 / Khôi | Presentation and demo | Not verified from live Jira | Completed slides/rehearsal evidence not verified in repository. Prepare demo roles and fallback arrangements. |
| SCRUM-94 / Linh | Live contextual AI | Not verified from live Jira | Proxy and panels exist; UI-to-provider integration and acceptance remain incomplete. |
| SCRUM-96 / Phúc; Bảo/Huy review | Ohm workflow and session integrity | Not verified from live Jira | [Validation report](../../docs/test/SCRUM-96_Ohms_Law_Validation_Report.md). Consolidate its cases and reviewer acceptance into the final regression record. |
| SCRUM-95 / Huy | Pendulum Guided/Open Lab defects | In Progress (supplied snapshot) | Consolidate remaining defects and retests; triage OBS-97-01 with the responsible scene/test developers. No assignment of that observation is asserted. |
| SCRUM-97 / Bảo; Linh review | Final scientific validation | In Progress (supplied snapshot) | [Validation report](../../docs/test/SCRUM-97_Final_Scientific_Validation_Report.md), merged in PR #16; human approval and OBS-97-01 remain open. |
| SCRUM-98 / Huy | Experiment library and bilingual UX | In Progress (supplied snapshot) | Reuse the Cypress library/language checks; complete current acceptance and regression evidence. |
| SCRUM-99 / Khôi | Final MVP acceptance and submission | In Progress (supplied snapshot) | Reconcile official PA5 outputs, owners, remaining schedule and final acceptance. |

The supplied screenshot shows SCRUM-33, SCRUM-34 and SCRUM-96 In Review; SCRUM-35, SCRUM-36 and SCRUM-94 In Progress. Their rows retain the distinction from live Jira verification. No issue status was changed during publication.

Dependency control: live AI acceptance depends on panel integration and production configuration; the final test report depends on the completed features and test evidence; the guides/demo must match the accepted release. These dependencies do not change issue status.

## 5. Execution timeline and collaboration

| Date (ICT) | Traceable event | Evidence / outcome |
| --- | --- | --- |
| 30 November | Khôi committed the PA4 document consolidation. | `0e8700f` |
| 2 December | PR #12 merged: Ohm data integrity, rendering/accessibility and deployment preparation. | [PR #12](https://github.com/khoixdd/CS300-PhysiX/pull/12) |
| 3 December | PR #13 merged: Cloudflare workflow and MVP 1.0 evidence. | [PR #13](https://github.com/khoixdd/CS300-PhysiX/pull/13) |
| 3 December | PR #14 merged: Pendulum persistence, Ohm assistant panel, context limits and rate limits; SAD v2.7. | [PR #14](https://github.com/khoixdd/CS300-PhysiX/pull/14) |
| 3 December | MVP 1.1 release and updated deployment evidence published. | [Release](https://github.com/khoixdd/CS300-PhysiX/releases/tag/mvp-1.1), current main `90d5ad1` |
| 3 December | AI-assisted verification rerun and reporting drafts prepared. | [Checkpoint evidence](../../docs/test/evidence/2026-12-03-checkpoint/verification.json) |
| By 6 December repository sync | PR #15 merged: Cypress classroom package and DEF-01 contrast fix. | [PR #15](https://github.com/khoixdd/CS300-PhysiX/pull/15), [recorded Cypress results](../../labs/cypress-physix/docs/UI_Test_Automation_Report.md) |
| 6 December | PR #16 merged: SCRUM-97 reference validation and Ohm precision fixes. | [PR #16](https://github.com/khoixdd/CS300-PhysiX/pull/16), main `d4ea71a`, [scientific report](../../docs/test/SCRUM-97_Final_Scientific_Validation_Report.md) |

PR #11 remained open at the inspected checkpoint, while main already contains related session/provisional-row work. Huy and Phúc should compare the remaining deltas before deciding whether to supersede, close or integrate it. No PR disposition or peer approval is claimed here.

## 6. Responsibility and teamwork evidence

| Member / role | Recorded contribution or responsibility | Evidence and confirmation needed |
| --- | --- | --- |
| Khôi / PM, PO, BA | PA4 repository consolidation; Week 9 review and reporting coordination. | `0e8700f`; confirm hours, decisions, current Jira and final acceptance records. |
| Phúc / architect, developer | Authored new implementation/deployment commits and SCRUM-33/SCRUM-96 reports. | PRs #12–14, SAD and release evidence; reviewer acceptance remains separate. |
| Linh / AI, QA | Owns SCRUM-94 integration and SCRUM-32 reporting. | Link actual completed owner artifacts and review decisions; the AI-assisted report is not proof of individual execution. |
| Huy / UI, frontend | Named reviewer/collaborator for UI and Ohm work; owns guides and usability review. | Link completed guides and review/sign-off evidence when available. |
| Bảo / physics, testing | Named SCRUM-96 reviewer/collaborator; supports independent physics checks. | Link the actual scientific review and any work outside the repository. |

Commit authorship, document drafting and issue counts are not substitutes for verified hours or completed acceptance criteria.

## 7. Quality control and impediments

| Finding / impact | Owner and next action |
| --- | --- |
| Mandatory live AI acceptance is still open. | Linh: complete SCRUM-94; Phúc/Huy support deployment/UI integration. |
| Implementation work has continued into Sprint 5, reducing the planned verification/handover buffer. | Khôi: prioritize acceptance blockers, collect estimates and monitor the freeze. |
| Reference-computer, browser and customer usability evidence is incomplete. | Phúc, Huy and Khôi: complete the missing checks and acceptance record. |
| The official PA5 brief adds testing-agent and coverage work beyond the earlier reporting checklist; complete owner updates and final materials are not all available. | Khôi: replan through 29/31 December; Linh and developers: assign and produce the required automation/coverage evidence. |

## 8. Working software and test evidence

At `90d5ad1`, the AI-assisted Linux/Node 24.22.3 rerun passed **141 frontend tests, 16 backend tests, lint, TypeScript and production build**. The project pin remains Node 22.15.0. The public health response reported `status: ok`, `ai: built-in`, `storage: none` and deployed SHA `90d5ad1…`.

Existing MVP 1.1 evidence separately reports **13 E2E passes / 1 skip** and **20 smoke passes / 2 skips** at its recorded release checkpoint. Those browser runs were not repeated during this reporting task. No current screenshots or manual-case statuses were created by the command-only rerun.

**6 December addendum:** the merged Cypress report records 20 passing tests. SCRUM-97 records 174 frontend tests passed, 33 new integration checks, and a focused browser run of **3 passed / 1 failed**; OBS-97-01 also reproduces against the baseline solver. These are separate author-recorded executions, not a new combined test total or a rerun by the publication task. Human scientific approval and final regression acceptance remain open.

## 9. PA5 deliverable register and acceptance gate

| Deliverable | Available evidence / status | Remaining action / owner |
| --- | --- | --- |
| Architecture and release | SAD v2.7, deployed MVP 1.1 and deployment guide. | Phúc: retain release/configuration and revision consistency. |
| Test report | [Template-aligned interim draft](PhysiX_System_Test_Report.md), with command logs. | Linh: review, complete execution mapping, screenshots and defect retests. |
| Performance, compatibility and usability | Task-level reports; incomplete final acceptance. | Phúc/Huy/Khôi: finish actual reference hardware, missing browsers and customer sign-off. |
| User and teacher guides | Not verified in repository. | Huy: finish and validate both guides. |
| Presentation and demo | Not verified in repository. | Khôi: prepare slides, roles and rehearsal. |
| Weekly reports and tracking | Week 9 and this tracking report are drafts. | Khôi: review owner updates; close Week 9 and prepare Week 10 when due. |
| Official brief / submission inventory | [PA5.pdf](PA5.pdf) added on 04/12. | Khôi: latest files in PA5-Group04.zip; source/test-command README; Drive access if over 10 MB. |
| Cases and automated testing under PA5 (b)–(c) | Existing suites and interim logs provide a starting point; the new thresholds are not yet demonstrated. | Linh coordinates developers: ≥3 executed cases per implemented UC, ≥5 automated scenarios per UC, ≥80% functional coverage, testing agents and separate unit/system statement coverage ≥80% with function/branch metrics. Produce the dedicated automated-testing report. |

The SDP plans code freeze on **11 December** and an internal handover on **13 December 2026**. The newly supplied official course dates are **29 December, 13:00 (presentation)** and **31 December (submission)**. Khôi should publish a revised schedule for the intervening testing, reports, rehearsals and weekly updates. This checkpoint does not record final acceptance. The brief permits accurately reported unresolved defects; it does not require all bugs to be fixed before presentation.

## 10. Evidence index and follow-up

| Source | Location / evidence |
| --- | --- |
| Plan | [SDP v2.5](../PA4/PA4-Group04/Phy6-PhysiX-SDP-v2.5.docx), Sections 2.1 and 4.2–4.3 |
| Official PA5 requirements | [PA5.pdf](PA5.pdf), Sections (a)–(f) and Submission; received 04/12/2026 |
| Structure reference | [PA4 tracking report](../PA4/PA4-Group04/Project_Execution_and_Tracking.docx), Sections 1–10; used for continuity, not called a course-issued template |
| Course register | [PA5 README](README.md) |
| Weekly reporting | [Week 9](Week09_Report.md) |
| Quality evidence | [Interim test report](PhysiX_System_Test_Report.md), [SCRUM-33](../../docs/test/SCRUM-33_Performance_Accessibility_Report.md), [SCRUM-96](../../docs/test/SCRUM-96_Ohms_Law_Validation_Report.md) |
| Fresh command record | [verification.json](../../docs/test/evidence/2026-12-03-checkpoint/verification.json) and [verification.txt](../../docs/test/evidence/2026-12-03-checkpoint/verification.txt) |

Next PM review: **6 December**. Collect actual hours, completion estimates, review decisions and authentic sign-off; no such records are invented here.

## Revision history

| Date | Version | Change |
| --- | --- | --- |
| 03/12/2026 | 0.1 draft | Initial Sprint 5 checkpoint. |
| 03/12/2026 | 0.2 draft | Reorganized to the team's PA4 tracking structure: identification table and Sections 1–10, including explicit board/evidence separation and deliverable/evidence registers. |
| 04/12/2026 | 0.3 draft | Reconciled official PA5 deadlines, automation/coverage deliverables and submission rules; retained earlier internal schedule and checkpoint provenance. |
| 06/12/2026 | 0.4 draft | Added the supplied 11-issue board snapshot, PRs #15–16 and dated Cypress/scientific evidence; retained open approval and browser-test observation. |
