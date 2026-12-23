# Weekly Report

**21/12/2026 – 27/12/2026**

**Group ID:** 04 (Phy6)\
**Project Name:** PhysiX – 3D Virtual Physics Laboratory\
**Prepared by:** AI-assisted draft for Đặng Trần Tuấn Khôi, Project Manager / Product Owner\
**Reporting cut-off:** 23/12/2026. Partial week, ending on 27 December.\
**Version:** 0.3 partial-week draft. Review actual results and member estimates on 27 December.

## Team members

| Student ID | Member | Role |
| --- | --- | --- |
| 24125034 | Đặng Trần Tuấn Khôi | Project Manager / Product Owner / Business Analyst |
| 24125076 | Trần Thiên Phúc | Software Architect / Developer |
| 24125065 | Võ Quốc Linh | Backend / AI Developer / Tester |
| 24125057 | Trần Đặng Lê Huy | UI/UX Designer / Frontend Developer |
| 24125053 | Nguyễn Văn Lê Bảo | Physics Developer / Tester |

## Recorded progress through 23 December

| Output | Owner | Evidence / remaining work |
| --- | --- | --- |
| Shared presentation and scripts | Khôi | [18 main slides and two Q&A references](presentation/README.md), 15-minute speaking plan and individual scripts. Rehearsal and team review pending. |
| Jira status changes | Linh owns SCRUM-32 / 94 | Both show Done. New closure evidence is not visible in the comments. Khôi reviews linked final deliverables. |
| Product decisions synchronized | Khôi | Approved Gemini and Pendulum language lock recorded in documents and Jira. Verification remains separate. |
| Release and testing review | Phúc / Linh / Huy / Bảo | SCRUM-104 In Review, 101 and 103 In Progress. Candidate coverage and recorded reviews remain open. |

Actual hours and member completion estimates have not been supplied. These rows do not assign new percentages or claim a new test run.

## Planned outputs for this week

The [Week 11 handover](Week11_Report.md) identifies the work below. The following rows retain the plan. No new test execution or approval has been recorded. Replace each planned output with its observed result and evidence at the weekly review.

| STT | Description | Due Date | Responsibility | %Complete |
| --- | --- | --- | --- | --- |
| 1 | SCRUM-104 · Verify approved adult reviewer access to the protected site and confirm the deployed revision against 10a89ee before rehearsal. | 21/12 | Phúc | TBC |
| 2 | SCRUM-94 · Review answers in both labs after sign-in. Record step, language, measurements, confirmation, invalid actions and fallback for each supported mode. | 21/12 | Linh with Phúc | TBC |
| 3 | SCRUM-104 · Run unit and system coverage separately on the candidate. Attach statement, line, function and branch results for each run. | 21/12 | Phúc | TBC |
| 4 | SCRUM-101 · Link the scenarios and results to the revised library case TC-UC02-08. Identify the tested release and exclusions for F28 and F29. | 22/12 | Huy | TBC |
| 5 | SCRUM-97 follow-up · Verify manual timing, recorded periods and the Ohm readings against the reference data. Document the outcome of OBS-97-01 with the original and retest environments. | 23/12 | Bảo with Huy | TBC |
| 6 | SCRUM-103 · Review the scenario matrix, agent outputs and coverage exports. Attach reproducible commands and explain failures and skips. | 23/12 | Linh with Phúc | TBC |
| 7 | SCRUM-32 · Reconcile executed UC and case counts, passes, failures and defects against workbook rows. Flag every missing result. | 23/12 follow-up | Linh | TBC |
| 8 | SCRUM-35 follow-up · Check VI/EN guides, AI instructions and screenshots against the candidate. Record a first-time learner’s Guided Pendulum attempt. | 24/12 | Huy with Khôi | TBC |
| 9 | SCRUM-36 · Rehearse the 15-minute presentation, time each speaker, try the backup demo and record questions for individual practice. | 25/12 | Khôi and all members | TBC |
| 10 | SCRUM-99 · Check the document inventory, outstanding issues and acceptance evidence. Collect actual effort and close this report. | 27/12 | Khôi | TBC |

The [issue register](Project_Execution_and_Tracking.md#4-sprint-5-issue-register) gives 21 December for SCRUM-104 and 25 December for SCRUM-36. Other dates are proposed checkpoints. SCRUM-32 retains its original 18 December target. The follow-up applies only to work still outstanding. TBC means the owner has yet to report progress.

## Issues and impacts

| Issue carried from Week 11 | Impact | Action and owner |
| --- | --- | --- |
| Phúc reported live AI after sign-in. | Anonymous access redirects to login. | Khôi checks reviewer access and the backup recording. Linh records F28/F29 evidence. |
| Coverage predates Gemini. | Earlier exports cannot certify 10a89ee. | Phúc reruns coverage and Linh reviews the HTTP exclusion and frontend scope. |
| The [feature matrix](../../docs/test/SCRUM-101_Traceability.md) and the functional workbook count different things. | Reporting 41/43 as a case pass rate would distort the results. | Huy documents the exercise of each feature. Linh calculates workbook totals from actual execution records. |
| A passing drag test does not establish that a learner can time a cycle. | Learners may stop after half a cycle or start at one. | Bảo verifies the rule. Huy and Khôi use the [observation form](../../docs/guides/Walkthrough.md) and record assistance given. |

## Current-week assignments

| Output / issue | Owner | Recorded checkpoint | Next evidence needed |
| --- | --- | --- | --- |
| Release candidate, SCRUM-104 | Phúc | 21/12 | One commit, deployment URL, build and lint results, separate coverage exports and a list of outstanding defects with owners. |
| Scientific checks | Bảo | 23/12 proposed | Reference, tolerance, actual result and conclusion for each experiment. Include reviewed findings in the [system report](PhysiX_System_Test_Report.md). |
| QA consolidation, SCRUM-32 and 103 | Linh | 23/12 proposed | At least three executed cases per implemented UC, five distinct automated scenarios per UC and a reviewed feature ratio. Link the [automated report](PhysiX_Automated_Testing_Report.md). |
| Guides, library and usability | Huy | 24/12 proposed | Align VI/EN Help with the approved Pendulum lock. With Linh, verify switching before Run and after Stop in both modes, including preservation of results. |
| Demo and handover, SCRUM-36 and 99 | Khôi | 25–27/12 | Follow the [speaking plan](PA5_Presentation_Plan.md). Check that all five members speak for at least two minutes and can explain a teammate’s contribution. |

## Next week's goals

**28/12/2026 – 31/12/2026** · Final handover and course milestones

| STT | Description | Due Date | Responsibility |
| --- | --- | --- | --- |
| 1 | Review the selected release, outstanding defects and [submission checklist](PhysiX_PA5_Submission_Checklist.md). Confirm the document versions and record the acceptance decision. | 28/12 · SCRUM-99 | Khôi with Linh |
| 2 | Present the working MVP, demonstrate both experiments and answer individual questions. | 29/12 at 13:00 | All five members |
| 3 | Extract and check the final archive. If it exceeds 10 MB, verify instructor access to the Drive folder and prepare the required link file. | 30/12 proposed | Khôi with Phúc |
| 4 | Submit the verified package and retain the exact submitted files and confirmation. | 31/12 | Khôi |

## Revision history and sources

| Date | Version | Change |
| --- | --- | --- |
| 18/12/2026 | 0.1 draft | Prepared the Week 12 plan from Week 11 findings and the 17 December Jira snapshot. Execution results await the reporting period. |
| 20/12/2026 | 0.2 draft | Updated planned checks after SCRUM-104 entered review. No future execution claimed. Replaced the pending NFR-U7 decision with verification tasks. |

[PA5 brief](PA5.pdf) · [Week 11](Week11_Report.md) · [Test run](../../docs/test/SCRUM-101_System_Testing.md) · [AI integration](../../docs/test/SCRUM-94_AI_Integration_Report.md)

| 23/12/2026 | 0.3 draft | Added actual presentation preparation and Jira status observations; kept planned work separate. |
