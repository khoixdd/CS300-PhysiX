# Sprint 5 · Jira discussion review

**PhysiX · Group 04 · 15 December 2026 · v1.0**

[The sprint search](https://physix.atlassian.net/issues/?jql=project%20%3D%20SCRUM%20AND%20sprint%20%3D%207%20ORDER%20BY%20key%20ASC) returned 15 items. All 15 Comments tabs were inspected, including the older comment behind “Show more comments” on SCRUM-100. There were 29 visible comments on 12 issues. SCRUM-33, 34 and 96 were Done with empty threads. See the [issue register](Project_Execution_and_Tracking.md#4-sprint-5-issue-register) for each link, owner, status, count and due date.

The [10 December export](../../docs/test/evidence/2026-12-10-pa5-checklist/jira-sprint5.json) counted 23 comments. The six additional entries comprise three 11 December PM reviews (97, 100, 102), Huy’s implementation note (95) and two updates from Phúc (100, 102). Where Jira identifies an assistant acting with a member, the summary attributes the update to that member’s account. A recorded request for a review does not establish reviewer approval.

## What changed

| Issue | 10 December → 15 December | Evidence and consequence |
| --- | --- | --- |
| [95](https://physix.atlassian.net/browse/SCRUM-95) | In Progress → Done | Huy requested closure on 13 December with outstanding checks explicitly stated. Track these checks even while Jira says Done. |
| [101](https://physix.atlassian.net/browse/SCRUM-101) | To Do → In Progress | Two PM notes discuss mapping and timing tests. The older To Do wording describes that earlier checkpoint. No measured feature percentage was posted. |
| [103](https://physix.atlassian.net/browse/SCRUM-103) | To Do → In Progress | One PM note describes the consolidation criteria. The field now shows work underway. No final QA approval was posted. |

## Delivery evidence by contributor

**Huy · SCRUM-95.** The [13 December comment](https://physix.atlassian.net/browse/SCRUM-95) reports build and lint success, 417/417 Vitest passes and 16 Playwright passes with one duplicate walkthrough skipped on [1171734](https://github.com/khoixdd/CS300-PhysiX/commit/1171734). The local production preview ran on Windows, headless Edge 159.0.4402.55. Six manual Guided trials, Retry, assessment and unlock were exercised. At 1024 × 768 Open Lab covered N=5 and 20, invalid input, restoration, T=t/N and plot visibility. At 1600 × 1000 the pointer drag reached Start timer and Retry preserved the reading. These are owner-reported results. Neither main nor [the subsequent video-counter commit](https://github.com/khoixdd/CS300-PhysiX/commit/87f44f6) was tested by that run.

1. Bảo reviews counting conventions, selected N and calculated periods.
2. Khôi and Huy observe a learner without prompting and record the date, build, browser and viewport.
3. Huy and Phúc compare the original Edge reproduction with CI and the local pass. Record a disposition for OBS-97-01. Linh carries it into the system report. A passing reproduction in another environment cannot identify the cause.
4. Huy links the scenarios to UC03.1.2, UC03.1.2-INC3 and UC03.1.3 in SCRUM-101.

**Bảo · [SCRUM-97](https://physix.atlassian.net/browse/SCRUM-97?focusedCommentId=10077).** The 6 December delivery covers independent references for six Pendulum trials and ten Ohm points in two meter modes. The [scientific report](../../docs/test/SCRUM-97_Final_Scientific_Validation_Report.md) records 33 integrated checks after correcting stored precision and ideal-mode loading, 174 frontend passes and 3 Edge passes with 1 failure. The subsequent PM notes acknowledge the work, request review of wire and meter assumptions after diagnosis changes and separate the timing aid from scientific sign-off. Linh needs to document the scientific decision and pass accepted results to SCRUM-32.

**Phúc · [SCRUM-100](https://physix.atlassian.net/browse/SCRUM-100) and [102](https://physix.atlassian.net/browse/SCRUM-102).** Initial collaboration notes identify Linh as reviewer and Bảo as a contributor. The first delivery documented ten agents, a failing control for DEF-02, independent expected values, PR #17 and 377 passes. PM notes acknowledged delivery and corrected the historical system function figure to 630/779 (80.87%). The [13 December exports](../../docs/test/evidence/SCRUM-100-102-rerun-2026-12-13/README.md) support the later 401 passes, 24 explicitly mapped diagnosis cases and 89.38% unit versus 81.17% frontend system statements. Phúc explained the reporting-only working-tree change and requested separate decisions on reproducibility and measured scope. Both issues remain In Review. Dates and remaining effort are still unconfirmed.

**Linh · SCRUM-32, 94 and 103.** The visible notes on these issues are PM instructions. No direct delivery reply from Linh or approval on 97, 100 or 102 was visible in the 15 threads. This finding is limited to Jira comments. Ask for the actual work links, test results and review decisions before reporting completion.

## Remaining PM instructions by issue

| Issue | Action and evidence requested |
| --- | --- |
| [32](https://physix.atlassian.net/browse/SCRUM-32) | Linh assigns testers and reconciles UC, case, pass, fail and defect totals with actual result, tester and date per case. The 693 designed rows and seven indexed observations serve different purposes. |
| [35](https://physix.atlassian.net/browse/SCRUM-35) | Huy aligns Help, both guides and UI Design in VI/EN, including collapsed-panel discovery, manual counting and data retention. Bảo checks physics and Khôi records the walkthrough. |
| [36](https://physix.atlassian.net/browse/SCRUM-36) | Khôi supplies a deck, timed five-person demo and backup. Phúc reviews the build. The [outline](PA5_Presentation_Plan.md) is ready for team review. |
| [94](https://physix.atlassian.net/browse/SCRUM-94) | Linh demonstrates both live UI paths, actual experiment and step context, safe confirmation, validation, timeout and fallback at an identified SHA. Phúc reviews the backend contract. |
| [98](https://physix.atlassian.net/browse/SCRUM-98) | Khôi resolves NFR-U7 language switching during measurement. Huy verifies the curriculum hierarchy, search, keyboard and both languages. Reproduce required drag and wiring issues separately from optional rearrangement. Record trigger, message and recovery. Bảo’s 80% was an opinion. |
| [99](https://physix.atlassian.net/browse/SCRUM-99) | Khôi collects estimates, resolves open acceptance decisions and verifies the final manifest and archive after SCRUM-32. Accounts remain deferred. The internal handover date does not replace the official 29/31 December dates. |
| [101](https://physix.atlassian.net/browse/SCRUM-101) | Huy maps distinct scenarios to cases, scripts and features. Include hidden instructions, keyboard, VI/EN, half-cycle guidance, preserved data, wrong wiring and Ohm Open Lab. Measure the achieved ratio separately from code coverage. |
| [103](https://physix.atlassian.net/browse/SCRUM-103) | Linh consolidates 100–102 with failures, skips, scope and commit labels. Khôi checks consistency with 32. Work can proceed while integration is pending. |

## Revision history

| Date | Version | Change |
| --- | --- | --- |
| 15/12/2026 | 1.0 | Read-only review of Sprint 5 status and comments. No status change, independent test execution or approval recorded. |
