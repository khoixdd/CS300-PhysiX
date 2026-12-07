# Weekly Report

**07/12/2026 – 13/12/2026**

**Group ID:** 04 (Phy6)\
**Project Name:** PhysiX – 3D Virtual Physics Laboratory\
**Prepared by:** AI-assisted draft for Đặng Trần Tuấn Khôi, Project Manager / Product Owner\
**Reporting cut-off:** 07/12/2026; opening checkpoint, not a completed-week report\
**Version:** 0.1 draft; member effort, completion estimates and PM review outstanding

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

TBC is an unconfirmed owner estimate, not a numeric completion claim. The template requires the percentage column; no estimate is inferred from issue status or commit count. No worklogs were returned for the selected 15 issues; this does not establish zero actual effort.

## Issues and impacts

**AI acceptance remains open.** Both panels still use built-in guidance, and production health reports `ai: built-in`. This affects the final contextual-AI demonstration. **Action:** Linh completes SCRUM-94; Phúc supports production configuration. The recorded 04/12 due date is overdue at this checkpoint; Khôi should confirm a recovery estimate with Linh.

**New automation work has owners but no estimates or due dates.** SCRUM-100–103 are To Do. **Action:** Khôi collects estimates from Phúc, Huy and Linh and agrees the remaining schedule. **Proposed planning review:** 08/12; this is a recommendation, not an assigned Jira deadline.

**Functional execution is not recorded in the workbook.** All 693 designed cases remain Not Run, including future-release scope. **Action:** Linh selects and maps the implemented-UC PA5 execution set, then coordinates actual execution and records the required fields. Existing CI passes do not fill these cells automatically.

**Review status does not settle the remaining implementation/acceptance gaps.** SCRUM-95/98/99 are In Review; the source audit identified missing Pendulum Open Lab N selection, the NFR-U7 language-switch decision and incomplete final acceptance evidence. SCRUM-33/34/96 are recorded Done, while the reports still disclose verification limitations. **Action:** Huy handles workflow/UX; Phúc handles environment/deployment verification; Khôi and reviewers reconcile evidence with closure decisions.

**Scientific review and an interaction observation remain open.** Bảo's SCRUM-97 package records 174 frontend tests passed and an Edge run with 3 passed / 1 failed. Current CI Playwright is successful in a different environment. **Action:** Linh reviews the scientific package; Huy/Phúc coordinate environment-specific OBS-97-01 triage. Neither result cancels the other.

## Current-week assignments

These are recorded Jira dates, not proof that the work will finish by them. New work after 13/12 needs an agreed continuation plan.

| Output / issue | Owner | Recorded checkpoint | Next evidence needed |
| --- | --- | --- | --- |
| Final system/regression report — SCRUM-32 | Linh; Khôi reviews | 09/12 | Executed case IDs, summary counts, defects and received automation evidence |
| Guides/help — SCRUM-35 | Huy; Khôi reviews | 09/12 | Bilingual guides and a documented walkthrough |
| Scientific approval — SCRUM-97 | Bảo; Linh reviews | 10/12 | Reviewer decision and final-report integration |
| Presentation draft — SCRUM-36 | Khôi; Phúc reviews | 10/12 | Slides, speaking allocation and timed demo script |
| Agents/scenarios/coverage/report — SCRUM-100–103 | Phúc / Huy / Linh | Not assigned | Estimates, scripts, mappings and actual generated reports |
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

Template: `APCS/template/Weekly Report Template(1).docx`; original identification fields and both table column sets are retained. This is the Markdown working copy; the team's formatted submission is prepared separately.

- [Live Jira snapshot](../../docs/test/evidence/2026-12-07-report-preparation/jira-sprint5.json)
- [CI, deployment and test-design checkpoint](../../docs/test/evidence/2026-12-07-report-preparation/checkpoint.json)
- [Week 9](Week09_Report.md), [Tracking](Project_Execution_and_Tracking.md), [System Test Report](PhysiX_System_Test_Report.md), [Automated Testing Report](PhysiX_Automated_Testing_Report.md)
- [Official PA5 brief](PA5.pdf)
