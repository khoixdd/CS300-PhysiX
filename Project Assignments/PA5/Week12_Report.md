# Weekly Report

**21/12/2026 – 27/12/2026**

**Group ID:** 04 (Phy6)\
**Project Name:** PhysiX – 3D Virtual Physics Laboratory\
**Prepared by:** AI-assisted draft for Đặng Trần Tuấn Khôi, Project Manager / Product Owner\
**Reporting cut-off:** 27/12/2026 (ICT). The 28 December follow-up is listed separately.\
**Version:** 0.7 closing draft. Member estimates and PM review remain open.

## Team members

| Student ID | Member | Role |
| --- | --- | --- |
| 24125034 | Đặng Trần Tuấn Khôi | Project Manager / Product Owner / Business Analyst |
| 24125076 | Trần Thiên Phúc | Software Architect / Developer |
| 24125065 | Võ Quốc Linh | Backend / AI Developer / Tester |
| 24125057 | Trần Đặng Lê Huy | UI/UX Designer / Frontend Developer |
| 24125053 | Nguyễn Văn Lê Bảo | Physics Developer / Tester |

## Achievements since last week

On 27 December, Linh found that a student could unlock Pendulum Open Lab by repeating 10° in trial 6 instead of using 5°. The [saved P24 session](../../docs/test/evidence/SCRUM-103-2026-12-27/extra/observations/P24.json) shows that all six readings were present. The assessment checked the periods but missed the wrong release angle. This finding kept release acceptance open at the end of Week 12.

| STT | Description and result through 27 December | Planned checkpoint | Responsibility | %Complete |
| --- | --- | --- | --- | --- |
| 1 | Published [18 presentation slides, two Q&A slides and five speaking parts](presentation/README.md) on 23 December. The team still needs a timed rehearsal and a backup demo check. | 25/12 | Khôi and team | TBC |
| 2 | Reviewed all six SCRUM-104 criteria. The [23 December review](../../docs/test/SCRUM-104_Release_Candidate_Review_2026-12-23.md) confirmed integration and listed five partial results. Khôi published the review and CI records on 26 December. | 21/12 | Khôi with Phúc | TBC |
| 3 | Published the [automated testing report v0.8](PhysiX_Automated_Testing_Report.md) and [evidence](../../docs/test/evidence/SCRUM-103-2026-12-27/README.md) in [2b845e5](https://github.com/khoixdd/CS300-PhysiX/commit/2b845e5). Linh tested `4bc5508` and documented the P24 failure. | 23/12 | Linh | TBC |
| 4 | Mapped 25 use cases to 109 distinct scenario groups through 178 links. Each use case has at least five groups. [The mapping](../../docs/test/evidence/SCRUM-103-2026-12-27/audit/use-cases.json) builds on Huy’s scenarios. | 22/12 | Linh with Huy | TBC |
| 5 | Verified the Pendulum language lock in Guided and Open Lab. After Stop, switching languages preserved the unconfirmed reading. The Open Lab check used a prepared unlock. | 24/12 | Linh | TBC |
| 6 | Verified that Ohm’s Law [blocked a duplicate voltage](../../docs/test/evidence/SCRUM-103-2026-12-27/extra/observations/O22.json) and [kept the recorded row](../../docs/test/evidence/SCRUM-103-2026-12-27/extra/observations/O23.json) when the switch opened and closed. | 23/12 | Linh | TBC |

The dates above reflect the original Week 12 plan based on the [Week 11 handover](Week11_Report.md). Current Jira dates appear in Tracking. TBC means the owners have yet to confirm their completion estimates. Actual hours remain unconfirmed.

**Results on 4bc5508.** All 444 unit cases passed. Statement coverage was 92.00% for unit tests and 84.56% for browser system tests of the frontend. Regular Playwright runs recorded 41 passes and one skip. The first AI-S5 setup timed out before a provider request. All five simulated AI scenarios passed on repeat. Six supplemental checks passed and P24 failed.

The team exercised **40 of 43 features (93.02%)**. This counts features reached even when a check failed. F28 and F29 require live Gemini evidence. F43 requires deployment checks for the tested revision. The earlier 41/43 estimate included checks from an older deployment.

## Issues and impacts

| Issue at week end | Impact | Action and owner |
| --- | --- | --- |
| P24 allowed a repeated angle. | A student could skip the intended comparison and still enter Open Lab. | Phúc owns the fix. Linh keeps the original failure and retests as separate records. See the 28 December update below. |
| The 26 December PA5 workbook copy had 183 cases across 25 use cases, all marked Not Run. | Executed use cases, executed cases, passes, failures and defects cannot be confirmed from this copy. | Linh checks for a newer shared copy, records actual results, status, tester and date, and reconciles the five totals. |
| The demo requires Cloudflare Access. Local AI tests used a simulated provider. | The team still needs live answers in both modes of both labs. | Linh verifies context, confirmation and fallback. Phúc supports access and deployment checks. |
| Automated timing checks do not show how a first-time learner counts a cycle. | A learner may count the opposite crossing as a full cycle. | Huy observes a learner using [the walkthrough](../../docs/guides/Walkthrough.md). Bảo checks the counting explanation. |

## Current-week assignments

| Owner | Work carried into the final review | Jira |
| --- | --- | --- |
| Khôi | Coordinate the rehearsal, review the reports and record the release decision. | SCRUM-36, 99 |
| Phúc | Verify the release and attach the deployment and coverage records. | SCRUM-104 |
| Linh | Reconcile the workbook, verify live Gemini and prepare the report appendix. | SCRUM-32, 94, 103 |
| Huy | Align bilingual Help with the language lock and record first use. | SCRUM-35 |
| Bảo | Review the angle limits and both experiments with Linh. | SCRUM-97 |

### Follow-up on 28 December, after Week 12

The [Sprint 5 register](Project_Execution_and_Tracking.md#4-sprint-5-issue-register) shows **16 tasks · 8 Done, 4 Testing, 3 In Review, 1 In Progress**. SCRUM-36, 94, 99 and 104 are in Testing. SCRUM-35, 97 and 103 are in review. SCRUM-32 is in progress.

Phúc [fixed P24](https://github.com/khoixdd/CS300-PhysiX/commit/c185b8e) and reported two successful signed-in production checks on [SCRUM-104](https://physix.atlassian.net/browse/SCRUM-104). After reload, 10°/10° stayed locked and 10°/5° stayed unlocked. Both sessions retained six readings. The team still needs to review the rounded angle message, live Gemini and the deployment checks for F43.

Huy confirmed the scenario grouping and proposed bilingual Help text on [SCRUM-35](https://physix.atlassian.net/browse/SCRUM-35). The change reached main at `d741c5d`. Huy [relayed feedback](../../docs/guides/Walkthrough.md) from a classmate outside the team who completed all six trials and unlocked Open Lab. Finding the aid with the panel collapsed, counting zero and retrying still need observation. Bảo supplied speaking notes for slides 11–12 and flagged the 5.251° display issue. Linh subsequently delivered the updated register and Test Report v0.12. Khôi approved the 264-case scope under SCRUM-32.

The [28 December register](../../docs/test/SCRUM-32_Execution_v0.12.md) records 186 passes, 38 failures, 40 blocked cases and no cases marked Not Run. The team needs to review 20 findings, repeat 59 of 224 local verdicts under ENV-01 and retest SESSION-51. Khôi revised slide 15 and Linh’s script. A timed rehearsal and release acceptance remain open.

## Next week's goals

**28/12/2026 – 31/12/2026** · Final handover and course milestones

| STT | Description | Due Date | Responsibility |
| --- | --- | --- | --- |
| 1 | Review the P24 evidence, live Gemini responses, scientific findings, Help and the test reports. Record outstanding limitations and the acceptance decision in SCRUM-99. | 28/12 · Jira target | Khôi with all owners |
| 2 | Use the updated [speaking material](presentation/README.md), sign in to the demo and rehearse the backup. Record actual times against the 15-minute target and two-minute minimum per speaker. | 28/12 · SCRUM-36 | Khôi and team |
| 3 | Present both experiments, answer individual questions and update weekly reporting through the presentation. | 29/12 at 13:00 | All five members |
| 4 | Check the [submission inventory](PhysiX_PA5_Submission_Checklist.md), extract the archive and verify the run instructions. If over 10 MB, verify instructor access and prepare the Drive link file. | 30/12 proposed | Khôi with Phúc |
| 5 | Submit the verified package and retain the submission confirmation. | 31/12 | Khôi |

## Revision history and sources

| Date | Version | Change |
| --- | --- | --- |
| 18/12/2026 | 0.1 draft | Prepared the Week 12 plan from Week 11 findings and the 17 December Jira snapshot. Execution results await the reporting period. |
| 20/12/2026 | 0.2 draft | Updated planned checks after SCRUM-104 entered review. No future execution claimed. Replaced the pending NFR-U7 decision with verification tasks. |
| 23/12/2026 | 0.3 draft | Added actual presentation preparation and Jira status observations; kept planned work separate. |
| 26/12/2026 | 0.4 draft | Confirmed the current board and repository, linked the dated SCRUM-104 review and CI extracts, corrected SCRUM-32 scheduling, and identified owner actions before weekly closure. No new test execution or acceptance claimed. |
| 28/12/2026 | 0.5 closing draft | Recorded work through 27 December. Added the 28 December Jira snapshot and production retest as a separate follow-up. |
| 28/12/2026 | 0.6 | Reconciled the separate follow-up with the case register, Test Report v0.11 and presentation handover. |
| 28/12/2026 | 0.7 | Updated the 28 December follow-up with the evidence archive, v0.12 totals and Help merge. |

[PA5 brief](PA5.pdf) · [Week 11](Week11_Report.md) · [Test run](../../docs/test/SCRUM-101_System_Testing.md) · [AI integration](../../docs/test/SCRUM-94_AI_Integration_Report.md)
