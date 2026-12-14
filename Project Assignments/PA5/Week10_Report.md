# Weekly Report

**07/12/2026 – 13/12/2026**

**Group ID:** 04 (Phy6)\
**Project Name:** PhysiX – 3D Virtual Physics Laboratory\
**Prepared by:** AI-assisted draft for Đặng Trần Tuấn Khôi, Project Manager / Product Owner\
**Reporting cut-off:** 13/12/2026, week-end draft. Includes owner statements through 13 December reviewed on 15 December.\
**Version:** 0.3 draft, reconciled 15/12. Member effort, completion estimates and PM approval remain open.

## Team members

| Student ID | Member | Role |
| --- | --- | --- |
| 24125034 | Đặng Trần Tuấn Khôi | Project Manager / Product Owner / Business Analyst |
| 24125076 | Trần Thiên Phúc | Software Architect / Developer |
| 24125065 | Võ Quốc Linh | Backend / AI Developer / Tester |
| 24125057 | Trần Đặng Lê Huy | UI/UX Designer / Frontend Developer |
| 24125053 | Nguyễn Văn Lê Bảo | Physics Developer / Tester |

## Achievements since last week

| STT | Description | Due Date | Responsibility | %Complete |
| --- | --- | --- | --- | --- |
| 1 | Synchronized supplied Master Test Plan v1.1 and the 693-case workbook, verified all ten PA4 files against the supplied ZIP and updated indexes/checksums (`cb08094`). | Completed repository-sync activity on 07/12; no separate Jira due date | Khôi; AI-assisted document synchronization | TBC |
| 2 | Established SCRUM-100–103 for unit-testing agents, system/UI scenarios, coverage and the automated-testing report. Added explicit reviewers, sprint labels and completion dependencies. | No due dates recorded yet for 100–103 | Khôi coordinates; Phúc owns 100/102, Huy 101, Linh 103 | TBC |
| 3 | Updated SCRUM-32/36/95/99 acceptance details and reconciled priority/date discrepancies. Live readback confirmed the changes and preserved owner/status assignments. | Existing Jira checkpoints retained; 97 aligned to 10/12 and 99 to internal 13/12 | Khôi, with owner/reviewer input still required | TBC |
| 4 | Checked main, deployment health and CI at `cb08094`: seven workflows successful; public health reports the same release and built-in AI. No application test rerun was performed for this report. | 07/12 reporting checkpoint | Khôi coordinates; source evidence from CI and the deployed service | TBC |
| 5 | Prepared this opening weekly draft and the linked tracking, system-test and automated-testing report drafts so evidence can be added during the week. | Draft preparation on 07/12; final review at week close | Khôi coordinates; Linh owns final testing reports | TBC |
| 6 | Phúc merged PR #17: ten testing agents, one-command generate/run/report, 377 recorded passes and separate unit/system coverage at 89b2e61. SCRUM-100/102 are now In Review. | No due dates recorded for 100/102; review remains open | Phúc; Bảo supports, Linh reviews | TBC |
| 7 | Phúc added common Ohm circuit diagnosis and the shared lab workspace/camera; SAD revised to 2.7.1. The 8 December deployment check identified 317e533 with seven successful workflows. | Source updates on 07/12; metadata checked 08/12 | Phúc; Huy/Linh/Bảo review affected scope | TBC |
| 8 | Synchronized reporting/UI working documents with the new baseline and reconciled metric counts against raw exports. No new test or customer approval was asserted. | Documentation checkpoint 08/12 | Khôi coordinates; AI-assisted preparation | TBC |
| 9 | Published the guest MVP matrix, 43-feature inventory, submission checklist and role notes in `a293860`. Updated installation and test instructions in `ff6fa00`. | 10 and 12/12, recorded | Khôi | TBC |
| 10 | Added configurable Open Lab timing, manual counting cues and session checks on `297604f`. Published three design options and revised both walkthroughs and wiring cues in `3c94a94` and `1171734`. Review and integration remain open. | 12–13/12, branch activity | Huy | TBC |
| 11 | Published the [13 December run](../../docs/test/evidence/SCRUM-100-102-rerun-2026-12-13/README.md) in `e5e1b4c`. Mapped 24 circuit diagnosis checks, recorded 401 unit passes and corrected the SAD source tree in `f50d5ea`. | 13/12, recorded | Phúc | TBC |

TBC is an unconfirmed owner estimate, not a numeric completion claim. The template requires the percentage column; no estimate is inferred from issue status or commit count. No worklogs were returned for the selected 15 issues; this does not establish zero actual effort.

## Issues and impacts

**Integration.** The Week 10 main branch closed at `f50d5ea`. Huy’s work through `1171734` was separate. Bảo should check the timing explanation and reproduce OBS-97-01 in the original environment. The 14 December video counter belongs to [Week 11](Week11_Report.md).

**Acceptance.** On 10 December SCRUM-95 and SCRUM-99 returned to In Progress. On 13 December Huy requested closure of [SCRUM-95](https://physix.atlassian.net/browse/SCRUM-95) and reported 417 Vitest passes and 16 Playwright passes with one skip on `1171734`. The local Edge drag retest passed. Scientific review of the timing explanation, the learner walkthrough and a reviewed disposition of OBS-97-01 remained outstanding. The [Sprint 5 review](PA5_Jira_Review_2026-12-15.md) confirms Jira now shows Done. No final product acceptance is inferred.

**Testing responsibilities.** The 11 December PM comments acknowledged deliveries by Bảo and Phúc. On 13 December Phúc requested Linh’s review of the pipeline, oracles and coverage boundaries. Linh still needs to reconcile the selected functional cases with actual results and demonstrate live AI.

**Measurement.** Phúc’s [13 December run](../../docs/test/evidence/SCRUM-100-102-rerun-2026-12-13/README.md) used `ff6fa00` plus a documented report-mapping edit. All 401 unit cases passed. Playwright recorded 13 passes and one intentional skip. Unit statement coverage reached 89.38% and frontend system statement coverage reached 81.17%. These figures exclude [Huy’s branch](https://github.com/khoixdd/CS300-PhysiX/compare/a293860...87f44f6). Linh’s review and a run on the integrated candidate remain open.

## Current-week assignments

These are historical planning dates, not proof that the work will finish by them. New work after 13/12 needs an agreed continuation plan.

| Output / issue | Owner | Recorded checkpoint | Next evidence needed |
| --- | --- | --- | --- |
| Final system/regression report — SCRUM-32 | Linh; Khôi reviews | 09/12 | Executed case IDs, summary counts, defects and received automation evidence |
| Guides/help — SCRUM-35 | Huy; Khôi reviews | 09/12 | Bilingual guides and a documented walkthrough |
| Scientific approval — SCRUM-97 | Bảo; Linh reviews | 10/12 | Reviewer decision and final-report integration |
| Presentation draft — SCRUM-36 | Khôi; Phúc reviews | 10/12 | Slides, speaking allocation and timed demo script |
| Agents/scenarios/coverage/report — SCRUM-100–103 | Phúc / Huy / Linh | Not assigned | Review supplied 100/102 outputs, rerun at accepted source baseline and complete 101 mapping / 103 consolidation |
| Internal acceptance/package review — SCRUM-99 | Khôi; Linh reviews | 13/12 | Acceptance checklist, version manifest and remaining plan |

## Next week's goals

**14/12/2026 – 20/12/2026; proposed continuation, to be agreed with the team.**

| STT | Description | Due Date | Responsibility |
| --- | --- | --- | --- |
| 1 | Continue remaining PA5 functional and automated testing; collect measured unit/system coverage and retest fixes. | Owner estimates and dates to be confirmed; before final test acceptance | Linh coordinates; Phúc, Huy and Bảo supply assigned outputs |
| 2 | Reconcile final UI behavior, guides, usability results and scientific review against the accepted build. | To be confirmed in the continuation plan | Huy, Bảo and Linh; Khôi reviews acceptance |
| 3 | Review release readiness and synchronize the tested commit, deployment evidence and final documentation. | After required feature/test reviews; date to be confirmed | Phúc; Linh reviews |
| 4 | Continue weekly reporting, rehearse the presentation and verify the submission inventory. | Weekly through presentation; official presentation 29/12 at 13:00, submission 31/12 | Khôi and all members |

## Revision history and sources

| Date | Version | Change |
| --- | --- | --- |
| 07/12/2026 | 0.1 draft | Opening Week 10 checkpoint using live Jira, current CI/health and the course template; no future-week achievements asserted. |
| 08/12/2026 | 0.2 draft | Added supplied 100/102 evidence and later source changes, updated live statuses/checkpoint and retained separate execution commits and review requirements. |
| 15/12/2026 | 0.3 draft | Extended through 13 December with branch, measurement and Jira owner evidence. |

Template: `APCS/template/Weekly Report Template(1).docx`; original identification fields and both table column sets are retained. This is the Markdown working copy; the team's formatted submission is prepared separately.

- [8 December Jira snapshot](../../docs/test/evidence/2026-12-08-document-sync/jira-sprint5.json)
- [CI, deployment and test-design checkpoint](../../docs/test/evidence/2026-12-08-document-sync/checkpoint.json)
- [Week 9](Week09_Report.md), [Tracking](Project_Execution_and_Tracking.md), [System Test Report](PhysiX_System_Test_Report.md), [Automated Testing Report](PhysiX_Automated_Testing_Report.md)
- [Official PA5 brief](PA5.pdf)
