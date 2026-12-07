# Project Execution and Tracking Report

**PhysiX – 3D Virtual Physics Laboratory**\
**Sprint 5:** 30 November–13 December 2026, Phy6 (Group 04)

| Field | Record |
| --- | --- |
| Prepared by | AI-assisted draft for Đặng Trần Tuấn Khôi, PM / PO / BA |
| Version / cut-off | 0.6 draft; live Jira/code/CI/health synchronized 08/12/2026; historical executions retain their dates/commits |
| Evidence basis | SDP v2.5; official PA5 brief; SAD v2.7.1; PRs #12–17; Master Test Plan v1.1; live Jira and linked CI/release evidence |
| Repository baseline | Current inspected/deployed `317e53306cac92de8bacf4031b06fb0ad35fa45f`; agent/coverage evidence at `89b2e61`, original repeated checks at `90d5ad1` |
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
| Test report, user/teacher guides, presentation, weekly reports and handover. | System/automated-test, Week 9–10 and tracking drafts exist. Guides, presentation and final acceptance are not verified in the inspected repository. |

## 3. Sprint progress and Jira evidence

The live Jira read on **8 December** returns **15 issues: 3 Done, 6 In Review, 4 In Progress and 2 To Do**. SCRUM-100 and SCRUM-102 moved from To Do to In Review after the owner supplied evidence. The [snapshot](../../docs/test/evidence/2026-12-08-document-sync/jira-sprint5.json) records owners, dates, priorities and links after the authorized backlog corrections. Issue counts are not an effort-weighted completion percentage.

No worklog entries were returned for these selected issues, and time-tracking fields are empty. Actual person-hours and remaining estimates are **unconfirmed**, not zero. No burndown or team-capacity conclusion is inferred from this issue search. Recorded Done status remains separate from reviewer acceptance and unresolved evidence limitations.

## 4. Sprint 5 issue register

| Issue / owner | Scope | Live Jira status | Due date | Evidence / next acceptance action |
| --- | --- | --- | --- | --- | --- |
| SCRUM-32 / Linh; Khôi review | System/regression reporting | In Progress | 09/12 | [System report](PhysiX_System_Test_Report.md), v0.7 draft; execute/map the PA5 cases and receive 100–103 outputs |
| SCRUM-33 / Phúc; Huy review | Performance/accessibility | Done | 09/12 | [Report](../../docs/test/SCRUM-33_Performance_Accessibility_Report.md); actual reference hardware and missing browser checks remain disclosed |
| SCRUM-34 / Phúc; Linh review | Deployment/release | Done | 09/12 | Public deployment and release evidence; live AI/final release acceptance remain separate open gates |
| SCRUM-35 / Huy; Khôi review | Guides/final UI/help | In Progress | 09/12 | PA4 UI v1.4 retained; [UI v1.5 working update](PhysiX_UI_Design_v1.5.md) now documents the new shell/camera. Guides/screenshots and reviewer walkthrough remain open |
| SCRUM-36 / Khôi; Phúc review | Presentation/demo | In Progress | 10/12 | Official timing/oral-exam criteria added; final slides/rehearsal not verified |
| SCRUM-94 / Linh; Phúc review | Live contextual AI | In Progress | 04/12 — overdue | Proxy/panels exist; current health is built-in and UI provider integration remains incomplete |
| SCRUM-95 / Huy; Bảo review | Pendulum workflow/Open Lab | In Review | 05/12 — overdue | Explicit selected-N and OBS-97-01 criteria added; source gap and environment triage remain open |
| SCRUM-96 / Phúc; Bảo review | Ohm workflow/session integrity | Done | 05/12 | [Report](../../docs/test/SCRUM-96_Ohms_Law_Validation_Report.md) linked as evidence; retain explicit reviewer decision |
| SCRUM-97 / Bảo; Linh review | Scientific validation | In Review | 10/12 | [Report](../../docs/test/SCRUM-97_Final_Scientific_Validation_Report.md) and Jira progress comment; human approval and report integration remain open |
| SCRUM-98 / Huy; Khôi review | Library/bilingual UX | In Review | 06/12 — overdue | Complete curriculum organization, NFR-U1–U8 evidence and PO resolution of NFR-U7 |
| SCRUM-99 / Khôi; Linh review | Final acceptance/package | In Review | 13/12 — internal checkpoint | Final acceptance, manifest and submission still open; official dates 29/31 December recorded |
| SCRUM-100 / Phúc; Bảo supports, Linh review | Unit-testing agents | In Review | Not assigned | [Owner report](../../docs/test/SCRUM-100_Unit_Testing_Agents_Report.md): 10 agents and 377 recorded passes at 89b2e61; Linh reviews pipeline/oracles and final-run reproducibility |
| SCRUM-101 / Huy; Linh review | System/UI scenarios and functional coverage | To Do | Not assigned | ≥5 scenarios per implemented UC and feature mapping with ≥80% functional coverage |
| SCRUM-102 / Phúc; team supports, Linh review | Separate unit/system coverage | In Review | Not assigned | [Scope/results](../../docs/test/PhysiX_Code_Coverage_Scope.md): unit 88.77%, frontend system 82.56% at 89b2e61; scope/metric reconciliation and newer-baseline rerun remain open |
| SCRUM-103 / Linh; Khôi review | Automated-testing report | To Do | Not assigned | [Preparation draft](PhysiX_Automated_Testing_Report.md); 100/102 outputs supplied, pending review/rerun; 101 mapping and final consolidation still required |

Priorities/dates were reconciled with existing descriptions: SCRUM-95/97/98 High; 96/99 Highest; 97 due 10/12, 99 due internal 13/12. SCRUM-100–103 now have reviewer/context details and `sprint-05` labels. No status, assignee, new due date or owner estimate was invented during that update.

**Recorded dependencies:** 100/101/102 block 103; 103 blocks 32; 32 blocks 99. All four automation tasks also relate to 32. They remain standalone Tasks. These are final-completion gates; preparation and instrumentation can begin in parallel. Evidence web links were attached to 33/34/96 without asserting reviewer approval.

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
| 7 December | Synced the supplied Plan v1.1 and 693-case workbook; reconciled Jira descriptions/fields and added automation dependencies/evidence links. | `cb08094`; live Jira snapshot and issue records |
| 7 December | Prepared Week 10 and updated reporting drafts; verified CI/health metadata. | [Checkpoint](../../docs/test/evidence/2026-12-07-report-preparation/checkpoint.json); no application test rerun |

PR #11 remained open at the inspected checkpoint, while main already contains related session/provisional-row work. Huy and Phúc should compare the remaining deltas before deciding whether to supersede, close or integrate it. No PR disposition or peer approval is claimed here.

Further source updates on 7 December: PR #17 merged at `961fc5c` (agents, separate coverage and DEF-02), followed by `d479490` (circuit diagnosis), `71c5980` (shared workspace/camera) and `317e533` (favicon). The tests/coverage measured at 89b2e61 predate those later source changes. Their evidence must not be relabelled as a measured run of 317e533.

## 6. Responsibility and teamwork evidence

| Member / role | Recorded contribution or responsibility | Evidence and confirmation needed |
| --- | --- | --- |
| Khôi / PM, PO, BA | PA4 repository consolidation; Week 9 review and reporting coordination. | `0e8700f`; confirm hours, decisions, current Jira and final acceptance records. |
| Phúc / architect, developer | Authored implementation/deployment work, SCRUM-33/96 reports and the Cypress/contrast package. Owns 100/102 and supplied agents/coverage, diagnosis and workspace/camera changes. | PRs #12–15/17, SAD/release/test evidence; current Done statuses are recorded separately from final acceptance. |
| Linh / AI, QA | Owns 94/32/103 and reviews scientific/automation evidence. Plan v1.1 and 693 designed cases are available as team artifacts. | Owner execution/review records must be supplied; AI-assisted drafts are not proof of individual testing. |
| Huy / UI, frontend | Named reviewer/collaborator for UI and Ohm work; owns guides and usability review. | Link completed guides and review/sign-off evidence when available. |
| Bảo / physics, testing | SCRUM-97 reference datasets, integrated checks and Ohm precision corrections; supports SCRUM-100 and reviews domain behavior. | PR #16 and the detailed Jira progress comment; scientific reviewer approval remains pending. |

Commit authorship, document drafting and issue counts are not substitutes for verified hours or completed acceptance criteria.

## 7. Quality control and impediments

| Finding / impact | Owner and next action |
| --- | --- |
| Mandatory live AI acceptance is still open. | Linh: complete SCRUM-94; Phúc/Huy support deployment/UI integration. |
| Implementation work has continued into Sprint 5, reducing the planned verification/handover buffer. | Khôi: prioritize acceptance blockers, collect estimates and monitor the freeze. |
| Reference-computer, browser and customer usability evidence is incomplete. | Phúc, Huy and Khôi: complete the missing checks and acceptance record. |
| The official PA5 brief adds testing-agent and coverage work beyond the earlier reporting checklist; complete owner updates and final materials are not all available. | Khôi: replan through 29/31 December; Linh and developers: assign and produce the required automation/coverage evidence. |

## 8. Working software and test evidence

**Current checkpoint — 8 December:** main and public health identify `317e533`; all seven push workflows are successful, including scientific/integration, Playwright and Cloudflare deployment. Health reports `ai: built-in`, `storage: none`. [Recorded metadata](../../docs/test/evidence/2026-12-08-document-sync/checkpoint.json). No application tests were rerun for report preparation; no fresh case counts or coverage are inferred.

At `90d5ad1`, the AI-assisted Linux/Node 24.22.3 rerun passed **141 frontend tests, 16 backend tests, lint, TypeScript and production build**. The project pin remains Node 22.15.0. The public health response reported `status: ok`, `ai: built-in`, `storage: none` and deployed SHA `90d5ad1…`.

Existing MVP 1.1 evidence separately reports **13 E2E passes / 1 skip** and **20 smoke passes / 2 skips** at its recorded release checkpoint. Those browser runs were not repeated during this reporting task. No current screenshots or manual-case statuses were created by the command-only rerun.

**6 December addendum:** the merged Cypress report records 20 passing tests. SCRUM-97 records 174 frontend tests passed, 33 new integration checks, and a focused browser run of **3 passed / 1 failed**; OBS-97-01 also reproduces against the baseline solver. These are separate author-recorded executions, not a new combined test total or a rerun by the publication task. Human scientific approval and final regression acceptance remain open.

**Supplied automation evidence:** ten agents and 377 passes at 89b2e61; unit statements 88.77% and frontend system statements 82.56%. Both Jira issues are In Review. Function coverage is reconciled to 630/779 = 80.87%; native and Istanbul line representations remain identified separately. See the [reconciliation](../../docs/test/evidence/2026-12-08-document-sync/coverage-reconciliation.json). Linh reviews the boundary/results and Phúc supplies the final-baseline rerun. No functional-coverage percentage is established yet.

## 9. PA5 deliverable register and acceptance gate

| Deliverable | Available evidence / status | Remaining action / owner |
| --- | --- | --- |
| Architecture and release | SAD v2.7.1, published MVP 1.1 baseline, newer deployed main 317e533 and deployment guide. | Phúc: retain release/configuration and revision consistency. |
| Test report | [Template-aligned interim draft](PhysiX_System_Test_Report.md), with command logs. | Linh: review, complete execution mapping, screenshots and defect retests. |
| Performance, compatibility and usability | Task-level reports; incomplete final acceptance. | Phúc/Huy/Khôi: finish actual reference hardware, missing browsers and customer sign-off. |
| User and teacher guides | Not verified in repository. | Huy: finish and validate both guides. |
| Presentation and demo | Not verified in repository. | Khôi: prepare slides, roles and rehearsal. |
| Weekly reports and tracking | [Week 9](Week09_Report.md) closing draft, [Week 10](Week10_Report.md) opening draft and this live-Jira update. | Khôi: collect hours/estimates, review updates and continue reporting through presentation. |
| Official brief / submission inventory | [PA5.pdf](PA5.pdf) added on 04/12. | Khôi: latest files in PA5-Group04.zip; source/test-command README; Drive access if over 10 MB. |
| Cases and automated testing under PA5 (b)–(c) | Agents and old-commit unit/system statement thresholds are evidenced, pending scope/reproducibility review. Per-UC execution/scenario minima and functional coverage remain unestablished. | Linh coordinates developers: ≥3 executed cases per implemented UC, ≥5 automated scenarios per UC, ≥80% functional coverage, testing agents and separate unit/system statement coverage ≥80% with function/branch metrics. Complete the [v0.3 automated-testing draft](PhysiX_Automated_Testing_Report.md), including reviewed supplied outputs and the remaining scenario mapping. |

The SDP plans code freeze on **11 December** and an internal handover on **13 December 2026**. The newly supplied official course dates are **29 December, 13:00 (presentation)** and **31 December (submission)**. Khôi should publish a revised schedule for the intervening testing, reports, rehearsals and weekly updates. This checkpoint does not record final acceptance. The brief permits accurately reported unresolved defects; it does not require all bugs to be fixed before presentation.

## 10. Evidence index and follow-up

| Source | Location / evidence |
| --- | --- |
| Plan | [SDP v2.5](../PA4/PA4-Group04/Phy6-PhysiX-SDP-v2.5.docx), Sections 2.1 and 4.2–4.3 |
| Official PA5 requirements | [PA5.pdf](PA5.pdf), Sections (a)–(f) and Submission; received 04/12/2026 |
| Structure reference | [PA4 tracking report](../PA4/PA4-Group04/Project_Execution_and_Tracking.docx), Sections 1–10; used for continuity, not called a course-issued template |
| Course register | [PA5 README](README.md) |
| Weekly reporting | [Week 9](Week09_Report.md), [Week 10](Week10_Report.md); continue through presentation |
| Quality evidence | [Automated-testing draft](PhysiX_Automated_Testing_Report.md), [Interim test report](PhysiX_System_Test_Report.md), [SCRUM-33](../../docs/test/SCRUM-33_Performance_Accessibility_Report.md), [SCRUM-96](../../docs/test/SCRUM-96_Ohms_Law_Validation_Report.md) |
| Historical command record | [verification.json](../../docs/test/evidence/2026-12-03-checkpoint/verification.json) and [verification.txt](../../docs/test/evidence/2026-12-03-checkpoint/verification.txt) |

Next PM review: **8 December planning checkpoint, completion not asserted**. Collect estimates/dates for the remaining work, Linh's reviews of 100/102, recovery plans for overdue work, actual hours and authentic sign-off. Publish the remaining schedule through 29/31 December; this recommendation is not a new Jira due date.

## Revision history

| Date | Version | Change |
| --- | --- | --- |
| 03/12/2026 | 0.1 draft | Initial Sprint 5 checkpoint. |
| 03/12/2026 | 0.2 draft | Reorganized to the team's PA4 tracking structure: identification table and Sections 1–10, including explicit board/evidence separation and deliverable/evidence registers. |
| 04/12/2026 | 0.3 draft | Reconciled official PA5 deadlines, automation/coverage deliverables and submission rules; retained earlier internal schedule and checkpoint provenance. |
| 06/12/2026 | 0.4 draft | Added the supplied 11-issue board snapshot, PRs #15–16 and dated Cypress/scientific evidence; retained open approval and browser-test observation. |
| 07/12/2026 | 0.5 draft | Replaced the board screenshot with a live 15-issue register, reconciled dates/dependencies, added current CI/health metadata and linked the opening Week 10/automation drafts. |
| 08/12/2026 | 0.6 draft | Updated 100/102 to In Review, recorded PR #17 and later source changes, current CI/health, corrected evidence references and retained final-run/approval gates. |
