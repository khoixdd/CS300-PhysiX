# Weekly Report

**30/11/2026 – 06/12/2026**

**Group ID:** 04 (Phy6)\
**Project Name:** PhysiX – 3D Virtual Physics Laboratory\
**Prepared by:** AI-assisted draft for Đặng Trần Tuấn Khôi, Project Manager / Business Analyst\
**Reporting cut-off:** 06/12/2026; week-end evidence draft, reviewed for preparation on 07/12; owner percentages/effort and PM acceptance outstanding

**Version:** 0.6 draft. The repeated command checks remain dated 03/12; the later dated addenda identify their own evidence. Jira closures and document synchronization performed on 07/12 belong to [Week 10](Week10_Report.md), not to Week 9 achievements.

> **6 December repository addendum (v0.4 draft):** the original command-verification cut-off above is retained. Main now includes PR #15 (Cypress classroom tests and DEF-01 contrast fix) and PR #16 (SCRUM-97 scientific validation and Ohm precision fixes), inspected at `d4ea71a`. The [Cypress report](../../labs/cypress-physix/docs/UI_Test_Automation_Report.md) records 20 tests passed; the [scientific report](../../docs/test/SCRUM-97_Final_Scientific_Validation_Report.md) records 174 frontend tests passed and a focused browser run of 3 passed / 1 failed (OBS-97-01, direct bob dragging, also reproduced on baseline). These author-recorded runs were not repeated for publication. Scientific approval, owner percentages/hours and final Week 9 acceptance remain pending.

> **4 December brief update:** the official [PA5 assignment](PA5.pdf) is now available. Presentation: **29/12/2026 at 13:00**; submission: **31/12/2026**. The 11/12 freeze and 13/12 handover below are earlier SDP/internal targets, not the official PA5 deadlines. This update does not backdate the new brief into the 3 December achievements.

## Team members

| Student ID | Member | Role |
| --- | --- | --- |
| 24125034 | Đặng Trần Tuấn Khôi | Project Manager / Business Analyst |
| 24125076 | Trần Thiên Phúc | Software Architect / Developer |
| 24125065 | Võ Quốc Linh | Backend / AI Developer / Tester |
| 24125057 | Trần Đặng Lê Huy | UI/UX Designer / Frontend Developer |
| 24125053 | Nguyễn Văn Lê Bảo | Physics Developer / Tester |

## Achievements since last week

| STT | Description | Due Date | Responsibility | %Complete |
| --- | --- | --- | --- | --- |
| 1 | Consolidated the supplied PA4 documents and repository indexes; committed on 30/11 (`0e8700f`). | Not supplied for this repository-sync activity | Khôi | TBC |
| 2 | Implemented Ohm provisional Record → Confirm / Measure again, confirmed-row preservation and session restoration; PR #12 and SCRUM-96 report available. Reviewer acceptance remains open. | 05/12/2026 (SCRUM-96 report) | Phúc; Bảo and Huy named as reviewers/collaborators | TBC |
| 3 | Improved idle rendering, keyboard accessibility, assistant placement and WebGL fallback. SCRUM-33 report is available; reference-computer and Firefox/Safari checks remain open. | 09/12/2026 (SCRUM-33 report) | Phúc; Huy named as reviewer | TBC |
| 4 | Published/deployed mvp-1.0 and mvp-1.1, added Cloudflare CI/CD and SAD v2.7; PRs #13–14. Added Pendulum restoration and the Ohm assistant panel. Live provider integration remains incomplete. | 09/12/2026 (SCRUM-34 deployment guide) | Phúc | TBC |
| 5 | Reviewed the current project baseline and prepared Week 9, tracking and test-report drafts. AI-assisted rerun at `90d5ad1`: 141 frontend and 16 backend tests passed; lint, TypeScript and build passed. | 06/12/2026 (Week 9 closure in SDP) | Khôi coordinates; verification executed by AI assistant | TBC |
| 6 | PR #15 merged: Cypress classroom package and evidence; text-contrast fix DEF-01. Recorded results are linked in the dated addendum. | No separate Jira due date verified for this classroom activity | Phúc; classroom report also credits Khôi and Huy | TBC |
| 7 | PR #16 merged: independent scientific references, Ohm raw-precision/ideal-mode fixes and 33 new integration checks. OBS-97-01 and human approval remain open. | 09/12/2026 (supplied Sprint 5 board); report notes a conflicting description date | Bảo; Linh requested as reviewer | TBC |

Completion percentages are retained because the course template requires this column. **TBC means the responsible owner/PM has not supplied the estimate**; it is not 0%, 100% or a Jira status. The dates above identify their source and are not newly assigned Jira due dates. Actual effort is not yet supplied.

## Issues and impacts

Live AI integration is still incomplete: both lab panels use built-in guidance. Impact: mandatory Level 2 AI acceptance remains open despite a deployed backend proxy. Action: connect the panels and verify real answers, experiment context, permitted changes and outage fallback. **Responsible:** Linh, with Phúc/Huy support. **Action date:** 06/12 checkpoint not accepted as complete; recovery estimate to be confirmed in Week 10.

The system-test report is a draft; manual case mapping, current screenshots and customer usability acceptance are not complete. Impact: passing automated checks does not establish final acceptance. **Responsible:** Linh for the test report; Huy and Khôi for usability review. **Action date:** review on 06/12/2026; closure before 13/12/2026.

The performance report uses an i7 laptop with throttling, while the reference i3 computer and Firefox/Safari are not verified. Impact: full performance and compatibility exit criteria remain open. **Responsible:** Phúc and Huy. **Action date:** 09/12/2026 checkpoint under SCRUM-33.

The guides and presentation have not been verified in the repository. The PA5 brief received on 04/12 adds testing-agent, automation and coverage deliverables that were not included in the earlier draft. Impact: the internal handover checklist and remaining schedule need revision. **Responsible:** Huy for guides; Linh and developers for testing evidence; Khôi for replanning, presentation and submission inventory. **Action date:** review on 06/12/2026; official presentation 29/12 and submission 31/12.

### Handover to Week 10

Khôi will carry the 6 December scientific report into the defect review. Bảo documented a precision correction and an unresolved Edge drag observation. Linh needs to reconcile those records with the functional cases. The classroom Cypress run covers five features and does not establish PA5-wide functional coverage. See [Week 10](Week10_Report.md) for subsequent work. Owner effort and percentages remain unconfirmed.

## Next week's goals

| STT | Description | Due Date | Responsibility |
| --- | --- | --- | --- |
| 1 | Complete live AI integration and prepared-question/context/fallback tests for both labs; consolidate the final system and regression report. | Before 11/12 code freeze; report by 13/12 | Linh |
| 2 | Finish reference-computer and outstanding browser checks; fix acceptance blockers and retain deployment/retest evidence. | 09/12 checkpoint; fixes before 11/12 | Phúc, Huy; Bảo supports physics checks |
| 3 | Complete user and teacher guides and coordinate the NFR-U1–U7 usability checklist review. | 13/12/2026 | Huy; Khôi coordinates customer acceptance |
| 4 | Prepare slides, demo roles and rehearsal; close Week 10 and Sprint 5 tracking and reconcile the package with the official PA5 brief. | 13/12/2026 | Khôi, with all members |

**Planning additions following the 4 December brief:** divide and assign the unit-testing agents, the implemented-UC case execution (at least 3 cases/UC), automated UI scenarios (at least 5/UC), feature/scenario mapping and separate unit/system coverage collection. Each needs a concrete output and owner; agree dates at the next planning review rather than treating these requirements as already complete. Continue weekly reports through the presentation period after Week 10.

## Revision history and sources

| Date | Version | Change |
| --- | --- | --- |
| 03/12/2026 | 0.1 draft | Initial midweek evidence summary. |
| 03/12/2026 | 0.2 draft | Reorganized to match `Weekly Report Template(1).docx`: identification, team, achievements with all five columns, issues/actions and next week's goals with all four columns. |
| 04/12/2026 | 0.3 draft | Added the official PA5 dates and newly required automation/coverage work; retained the original checkpoint and marked the earlier schedule as internal. |
| 06/12/2026 | 0.4 draft | Added merged Cypress and scientific-validation evidence with author attribution, the open browser observation and explicit separation from the original rerun. |
| 07/12/2026 | 0.5 draft | Prepared the Week 9 closing draft through 06/12; separated 07/12 Jira/document activity into Week 10 and retained unconfirmed effort/percentages. |
| 15/12/2026 | 0.6 draft | Clarified carry-over and retained the 6 December cut-off. |

Template source: `APCS/template/Weekly Report Template(1).docx`. Sample people, dates and tasks from the template have been replaced. This Markdown file follows its content structure; it does not claim to reproduce Word formatting.

- [SDP v2.5](../PA4/PA4-Group04/Phy6-PhysiX-SDP-v2.5.docx), Sprint 5 schedule
- [Execution and tracking](Project_Execution_and_Tracking.md)
- [Interim test report](PhysiX_System_Test_Report.md)
- [MVP 1.1 release notes](../../docs/release/mvp-1.1-release-notes.md)
- [SCRUM-33 report](../../docs/test/SCRUM-33_Performance_Accessibility_Report.md)
- [SCRUM-96 report](../../docs/test/SCRUM-96_Ohms_Law_Validation_Report.md)
- [Checkpoint commands and results](../../docs/test/evidence/2026-12-03-checkpoint/verification.json)
