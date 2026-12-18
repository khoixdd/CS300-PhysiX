# Weekly Report

**14/12/2026 – 20/12/2026**

**Group ID:** 04 (Phy6)\
**Project Name:** PhysiX – 3D Virtual Physics Laboratory\
**Prepared by:** AI-assisted draft for Đặng Trần Tuấn Khôi, Project Manager / Product Owner\
**Reporting cut-off:** 18/12/2026. Partial week. Jira snapshot from 17 December.\
**Version:** 0.3 draft. The reporting week ends on 20 December. Owner estimates and PM review remain open.

## Team members

| Student ID | Member | Role |
| --- | --- | --- |
| 24125034 | Đặng Trần Tuấn Khôi | Project Manager / Product Owner / Business Analyst |
| 24125076 | Trần Thiên Phúc | Software Architect / Developer |
| 24125065 | Võ Quốc Linh | Backend / AI Developer / Tester |
| 24125057 | Trần Đặng Lê Huy | UI/UX Designer / Frontend Developer |
| 24125053 | Nguyễn Văn Lê Bảo | Physics Developer / Tester |

## Achievements since last week

By Friday, both lab workspaces, the bilingual guides and the assistant integration were on the same deployed revision, [3d77aef](https://github.com/khoixdd/CS300-PhysiX/commit/3d77aef). The public service still returned built-in guidance. The team needs real AI responses and a final test record before accepting the release.

| STT | Description | Due Date | Responsibility | %Complete |
| --- | --- | --- | --- | --- |
| 1 | Added the 0–10 counter to the Pendulum demonstration and aligned the Ohm wiring controls in [87f44f6](https://github.com/khoixdd/CS300-PhysiX/commit/87f44f6). Students still time their own trials. | 05/12 · SCRUM-95 | Huy | 100% |
| 2 | Published the [PA5 documentation update](https://github.com/khoixdd/CS300-PhysiX/commit/08d87e0) on 15 December and created [SCRUM-104](https://physix.atlassian.net/browse/SCRUM-104) to track release verification. | 28/12 · SCRUM-99 | Khôi | TBC |
| 3 | Merged the bilingual [Student](../../docs/guides/Student.md) and [Teacher](../../docs/guides/Teacher.md) guides, six-trial table and Help FAQ in [PR #18](https://github.com/khoixdd/CS300-PhysiX/pull/18). | 09/12 · SCRUM-35 | Huy | 100% |
| 4 | Connected both labs to the backend in [5e7b6c2](https://github.com/khoixdd/CS300-PhysiX/commit/5e7b6c2). The [AI tests](../../docs/test/SCRUM-94_AI_Integration_Report.md) exercised context, confirmation and failure recovery with a simulated provider. | 04/12 · SCRUM-94 | Linh | TBC |
| 5 | Delivered the [scenario matrix](../../docs/test/SCRUM-101_Traceability.md) and [integrated test run](../../docs/test/SCRUM-101_System_Testing.md) in [PR #19](https://github.com/khoixdd/CS300-PhysiX/pull/19). All 25 mapped UC units have at least five linked scenario groups. Linh’s review is pending. | Unassigned · SCRUM-101 | Huy | TBC |
| 6 | Reviewed 30 Jira comments across the 16-task backlog on 17 December. On 18 December, checked the deployment, tested both local assistant panels and reconciled the [tracking](Project_Execution_and_Tracking.md), [system](PhysiX_System_Test_Report.md) and [automation](PhysiX_Automated_Testing_Report.md) drafts. | 28/12 · SCRUM-99 | Khôi, AI-assisted | TBC |

Due dates come from the [17 December issue register](Project_Execution_and_Tracking.md#4-sprint-5-issue-register). The two 100% entries reflect Jira Done for those tasks only. TBC means the owner has not supplied a completion estimate. Hours remain unconfirmed.

**Work carried forward from Week 10**

| Owner | Evidence reviewed this week | Remaining decision |
| --- | --- | --- |
| Phúc | SCRUM-100 and SCRUM-102 were Done in the 17 December snapshot. The [13 December results](../../docs/test/evidence/SCRUM-100-102-rerun-2026-12-13/README.md) cover the earlier build. | Repeat unit and system coverage on the same release candidate under SCRUM-104. |
| Bảo | SCRUM-97 was Done. The [scientific report](../../docs/test/SCRUM-97_Final_Scientific_Validation_Report.md) records the original Edge drag failure. Huy’s [17 December Edge results](../../docs/test/evidence/SCRUM-101/integrated-dec17/browser.txt) show passes for direct drag and selected cycle counts. | Compare the original and retest conditions with Huy. Record the scientific decision separately from the browser result. |

**Test results.** On `ac8b093`, Huy recorded 96 backend passes, 41 browser passes, one skipped placeholder and five AI passes with a simulated provider. The frontend suite passed all 461 tests with one worker after a loading-time failure in the parallel run. The proposed feature coverage is 41/43 (95.35%). F28 and F29 still require real-provider evidence.

## Issues and impacts

| Issue | Impact | Action and owner |
| --- | --- | --- |
| Production reported built-in AI on 18 December. | F28 and F29 still lack real answers. | Phúc checks backend configuration. Linh verifies a response in each lab and records its context. |
| The test run used `ac8b093` and deployment uses `3d77aef`. | The existing evidence cannot certify the final build. | Phúc records the selected revision and repeats unit and system coverage separately. |
| The library filters changed. | TC-UC02-08 still describes removed controls. | Huy supplies the revised steps. Linh updates the workbook and records the run. |
| T-AI-01 took 220.86 ms against a 200 ms target in the parallel run. | The single-worker pass leaves performance under load uncertain. | Linh repeats the check with normal concurrency and records the environment. |
| Edge drag and cycle counting | Automated checks passed. Learner understanding is still unknown. | Bảo checks the counting rule. Huy and Khôi record the [first-use observation](../../docs/guides/Walkthrough.md). |

## Current-week assignments

The dates for 19–20 December are proposed follow-ups. They fall after this report’s cut-off.

| Output / issue | Owner | Recorded checkpoint | Next evidence needed |
| --- | --- | --- | --- |
| Functional test record, SCRUM-32 | Linh | 18/12 Jira target | Actual result, verdict, tester and date for each selected case. Reconcile the five summary totals. |
| Release check, SCRUM-104 | Phúc | 19/12 proposed | Name the candidate SHA and URL. Check provider configuration and record both coverage commands. |
| Scientific review, SCRUM-97 follow-up | Bảo with Huy | 19/12 proposed | Explain counting from zero and same-direction crossings. Record the Edge retest decision for OBS-97-01. |
| UI and test mapping, SCRUM-35 and 101 | Huy with Linh | 20/12 proposed | Check the bilingual FAQ, video timing, revised library filters and scenario IDs against the selected build. |
| Weekly close and presentation, SCRUM-99 and 36 | Khôi with all members | 20/12 proposed | Confirm contributions and remaining effort. Assign the five speaking parts and hand over open items to [Week 12](Week12_Report.md). |

## Next week's goals

**21/12/2026 – 27/12/2026** · Proposed dates unless marked as Jira targets

| STT | Description | Due Date | Responsibility |
| --- | --- | --- | --- |
| 1 | Verify the integrated build, AI responses, test exports and deployment URL under SCRUM-104. | 21/12 Jira target | Phúc with the team |
| 2 | Reconcile executed cases, defect dispositions, automation exports and scientific sign-off against the same revision. | 23/12 | Linh, Phúc and Bảo |
| 3 | Verify instructions, screenshots, both languages and the live demo path. | 24/12 | Huy and Khôi |
| 4 | Rehearse all five speaking parts, record questions and test the backup demo. | 25/12 Jira target | Khôi and all members |
| 5 | Close the Week 12 report and check the document inventory before the 29 December presentation. | 27/12 | Khôi |

## Revision history and sources

| Date | Version | Change |
| --- | --- | --- |
| 15/12/2026 | 0.1 draft | Opened Week 11 using the [Week 10](Week10_Report.md) template fields. Future work remains planned. |
| 18/12/2026 | 0.2 draft | Added integration evidence through Friday and separated outstanding work from recorded results. |
| 18/12/2026 | 0.3 draft | Added task-level dates, owner follow-ups, the integrated test results and the Week 12 handover. |

[Assignment](PA5.pdf) · [Presentation plan](PA5_Presentation_Plan.md) · [Jira snapshot, 10 December](../../docs/test/evidence/2026-12-10-pa5-checklist/jira-sprint5.json)
