# Project Execution and Tracking Report

**PhysiX – 3D Virtual Physics Laboratory**\
**Sprint 5:** 30 November–13 December 2026, Phy6 (Group 04)

| Field | Record |
| --- | --- |
| Prepared by | AI-assisted draft for Đặng Trần Tuấn Khôi, PM / PO / BA |
| Version / cut-off | 0.16, 28 December 2026 (ICT). The team continues to track work after the planned sprint end. |
| Evidence basis | SDP v2.5, PA5 brief, SAD v2.7.1, Master Test Plan v1.2, Git history, CI, Jira status and team comments |
| Repository baseline | [SCRUM-32 v0.12](../../docs/test/SCRUM-32_Execution_v0.12.md) on `4bc5508`, [P24 and coverage](../../docs/test/SCRUM-32_Execution_2026-12-28.md) on `c185b8e`, bilingual Help on `d741c5d`. |
| Structure reference | The team's [PA4 tracking report](../PA4/PA4-Group04/Project_Execution_and_Tracking.docx), Sections 1–10. No separate course Tracking template was found in `APCS/template`. |

## Repository and Jira synchronization — 28 December 2026

**Release decision pending.** The [Sprint 5 board](https://physix.atlassian.net/issues/?jql=project%20%3D%20SCRUM%20AND%20sprint%20%3D%207) shows **16 tasks · 8 Done, 4 Testing, 3 In Review, 1 In Progress**. Phúc reported that both P24 checks passed on the signed-in demo. The remaining decisions concern live Gemini, deployment checks, scientific review, Help, test records and the rehearsal.

| Owner | Next handover before acceptance |
| --- | --- |
| Linh | Review 40 blocked cases and 20 findings. Repeat 59 local checks under ENV-01, identify the human testers, retest SESSION-51 with Phúc and verify live Gemini. |
| Huy | Follow up on [external feedback](../../docs/guides/Walkthrough.md). Observe how a new user finds the aid with the panel collapsed, counts zero and retries. |
| Phúc | Provide the remaining signed-in routing and API checks for F43. Review the angle feedback with Huy and Bảo. |
| Bảo | Document the boundary behavior and the scientific conclusion for each lab with Linh. |
| Khôi | Khôi approved the 264-case scope. Verify demo access, time the rehearsal, check the backup and record the release decision under SCRUM-99. |

## 1. Purpose and assessment basis

This report records Sprint 5 execution, ownership, collaboration, quality evidence and remaining handover work against SDP v2.5. It follows the structure of the team's PA4 tracking report. The official [PA5 brief](PA5.pdf), received on 4 December, sets presentation on **29 December at 13:00** and submission on **31 December**. These are course deadlines; the SDP's earlier Sprint 5 dates remain internal planning history until revised.

## 2. Baseline plan versus observed status

| SDP v2.5 baseline | Observed at the reporting cut-off |
| --- | --- |
| Sprint 5: 70 planned person-hours; 14 hours per member on average. | Actual hours and owner completion estimates have not been supplied. |
| Stabilize and verify Build 3; fix defects and complete the MVP features. | Both labs are deployed; Ohm provisional rows and both session stores have implementation/test evidence. Live AI acceptance remains open. |
| Public MVP deployment and source/run instructions. | MVP 1.1 is published. The current demo and API require Cloudflare Access. Approved reviewers must sign in. |
| Full browser/performance verification and signed usability checklist. | Reports exist, but actual reference hardware, Firefox/Safari and customer usability sign-off remain open. |
| Test report, user/teacher guides, presentation, weekly reports and handover. | System/automated-test, Weeks 9–12 and tracking drafts exist; slides and shared scripts are published. Both guides are in main. The rehearsal and final acceptance remain open. |

## 3. Sprint progress and Jira evidence

**28 December review.** This review covers the status, assignee, due date and latest comments for each of the 16 tasks. Before the six transitions, Jira showed 13 Done, two Testing and one In Review. Khôi recorded the remaining work on each of the six affected tasks.

| Previous status | Current status | Issues and reason |
| --- | --- | --- |
| Done | In Progress | SCRUM-32 needs the executed workbook and summary totals. |
| Done | In Review | SCRUM-35 needs Help and first-use evidence. SCRUM-97 needs scientific review. SCRUM-103 needs the retest appendix. |
| Done | Testing | SCRUM-94 needs real Gemini results for each experiment and mode. |
| In Review | Testing | SCRUM-104 moved to deployment verification. Phúc subsequently reported both P24 checks passed. |

SCRUM-36 and SCRUM-99 stayed in Testing. Eight tasks remained Done. The team tracks follow-up evidence under existing tasks. Issue counts do not measure individual effort.

**26 December board check.** The previous checkpoint recorded 11 Done, four In Progress (36, 99, 101 and 103) and one In Review (104).

**20 December review.** 16 tasks · 9 Done, 5 In Progress, 1 Testing, 1 In Review, 0 To Do. Only SCRUM-104 showed a later update than the 17 December review. Its four comments bring the running count to 34. SCRUM-94 was in Testing at that checkpoint.

**17 December snapshot.** The [Sprint 5 board](https://physix.atlassian.net/issues/?jql=project%20%3D%20SCRUM%20AND%20sprint%20%3D%207) contained 16 tasks and 30 visible comments. Nine were Done, five In Progress, one Testing and one To Do. SCRUM-104 is a standalone integration task.

### 8 December review

The archived Jira search on **8 December** returned **15 issues: 3 Done, 6 In Review, 4 In Progress and 2 To Do**. SCRUM-100 and SCRUM-102 moved from To Do to In Review after the owner supplied evidence. The [snapshot](../../docs/test/evidence/2026-12-08-document-sync/jira-sprint5.json) records owners, dates, priorities and links after the authorized backlog corrections. Issue counts are not an effort-weighted completion percentage.

No worklog entries were returned for these selected issues, and time-tracking fields are empty. Actual person-hours and remaining estimates are **unconfirmed**, not zero. No burndown or team-capacity conclusion is inferred from this issue search. Recorded Done status remains separate from reviewer acceptance and unresolved evidence limitations.

### 15 December review

The [15 December review](PA5_Jira_Review_2026-12-15.md) covers 15 issues and 29 comments across 12 threads. **4 Done, 4 In Review, 7 In Progress and 0 To Do.** Compared with the [10 December snapshot](../../docs/test/evidence/2026-12-10-pa5-checklist/jira-sprint5.json), SCRUM-95 moved from In Progress to Done and SCRUM-101/103 moved from To Do to In Progress. SCRUM-100–103 still have no due dates. No Jira records were changed during this review.

Phúc’s [13 December run](../../docs/test/evidence/SCRUM-100-102-rerun-2026-12-13/README.md) used `ff6fa00` plus a documented report-mapping edit. All 401 unit cases passed. Playwright recorded 13 passes and one intentional skip. Unit statement coverage reached 89.38% and frontend system statement coverage reached 81.17%. These figures exclude [Huy’s branch](https://github.com/khoixdd/CS300-PhysiX/compare/a293860...87f44f6). At that checkpoint, Linh’s review and an integrated run were still pending.

Khôi published the scope matrix and reporting checklist on 10 December and refreshed the root README on 12 December. Huy’s 12–14 December changes cover selectable N, walkthroughs, cues and wiring. Phúc published the rerun and SAD tree correction on 13 December. For the continuation through 31 December, see [Week 11](Week11_Report.md) and the [presentation plan](PA5_Presentation_Plan.md). The planned sprint end on 13 December does not establish Jira closure.

## 4. Sprint 5 issue register

| Issue / owner | Scope | Status on 28 Dec | Jira due date | Evidence and follow-up |
| --- | --- | --- | --- | --- |
| [SCRUM-32](https://physix.atlassian.net/browse/SCRUM-32) / Linh | System and regression tests | In Progress | 24/12 | Test Report v0.12 has 224 local verdicts and 40 blocked cases. Review 20 findings, operator names, ENV-01 and SESSION-51. |
| [SCRUM-33](https://physix.atlassian.net/browse/SCRUM-33) / Phúc | Performance and accessibility | Done | 09/12 | [Performance measurements](../../docs/test/SCRUM-33_Performance_Accessibility_Report.md) cover an earlier layout. Retain the separate keyboard and WebGL checks. Huy proposed a keyboard-only Help check. |
| [SCRUM-34](https://physix.atlassian.net/browse/SCRUM-34) / Phúc | Deployment and release | Done | 09/12 | [MVP 1.1](https://github.com/khoixdd/CS300-PhysiX/releases/tag/mvp-1.1) is published. See SCRUM-104 for the protected candidate. |
| [SCRUM-35](https://physix.atlassian.net/browse/SCRUM-35) / Huy | Guides and Help | In Review | 09/12 | [Student](../../docs/guides/Student.md) and [teacher](../../docs/guides/Teacher.md) guides are available. Help explains the Run-to-Stop rule in VI/EN. Complete the outstanding [first-use observations](../../docs/guides/Walkthrough.md). |
| [SCRUM-36](https://physix.atlassian.net/browse/SCRUM-36) / Khôi | Presentation and demo | Testing | 28/12 | Updated [slides and five scripts](presentation/README.md). Bảo supplied notes for slides 11–12. Time the rehearsal and check the backup. |
| [SCRUM-94](https://physix.atlassian.net/browse/SCRUM-94) / Linh | Contextual Gemini assistant | Testing | 22/12 | Check F28/F29 in Guided and Open Lab for both experiments. Record the current step, reading state, confirmation where supported and fallback. |
| [SCRUM-95](https://physix.atlassian.net/browse/SCRUM-95) / Huy | Pendulum workflow | Done | 05/12 | Phúc reported both P24 production outcomes after reload. Keep the separate observation of a learner counting cycles under SCRUM-35. |
| [SCRUM-96](https://physix.atlassian.net/browse/SCRUM-96) / Phúc | Ohm workflow and sessions | Done | 05/12 | The [validation report](../../docs/test/SCRUM-96_Ohms_Law_Validation_Report.md) and O22/O23 cover duplicate voltage and preservation of confirmed readings. |
| [SCRUM-97](https://physix.atlassian.net/browse/SCRUM-97) / Bảo | Scientific validation | In Review | 10/12 | Review the [scientific report](../../docs/test/SCRUM-97_Final_Scientific_Validation_Report.md) with Linh. Record the rounded angle issue, the Edge observation and both lab decisions. |
| [SCRUM-98](https://physix.atlassian.net/browse/SCRUM-98) / Huy | Library and bilingual UI | Done | 06/12 | Grade, chapter and title filters are in main. F34 checks cover switching after Stop before Confirm. SCRUM-35 tracks the missing explanation. |
| [SCRUM-99](https://physix.atlassian.net/browse/SCRUM-99) / Khôi | Acceptance and submission | Testing | 28/12 | Review SCRUM-32 and 104, confirm reviewer access, record the acceptance decision and check the [package](PhysiX_PA5_Submission_Checklist.md). |
| [SCRUM-100](https://physix.atlassian.net/browse/SCRUM-100) / Phúc | Unit-testing agents | Done | Not assigned | Ten agents. Phúc reports 455 unit passes on `c185b8e`. Linh reviews reproducibility and the missing explicit model-agent error case. |
| [SCRUM-101](https://physix.atlassian.net/browse/SCRUM-101) / Huy | System and UI scenarios | Done | Not assigned | Huy confirmed the [mapping](../../docs/test/evidence/SCRUM-103-2026-12-27/audit/use-cases.json). Count P18 with P06 and O21 with O03. Retain P24 separately. |
| [SCRUM-102](https://physix.atlassian.net/browse/SCRUM-102) / Phúc | Separate code coverage | Done | Not assigned | Phúc supplied the unit and frontend system exports in Section 8. Linh checks the scope and exclusions. |
| [SCRUM-103](https://physix.atlassian.net/browse/SCRUM-103) / Linh | Automated testing report | In Review | Not assigned | The [automated report v0.8](PhysiX_Automated_Testing_Report.md) preserves the original failure. Review both later passes in Test Report v0.12, rows 353 onward. |
| [SCRUM-104](https://physix.atlassian.net/browse/SCRUM-104) / Phúc | Integrated release candidate | Testing | 28/12 | P24 passed on the [signed-in demo](https://physix.physix.workers.dev) per Phúc. Review SESSION-51, F43, Gemini, Help and scientific findings with Khôi. |

**Scheduling.** SCRUM-35, 97, 94 and 32 are past their Jira due dates. SCRUM-36, 99 and 104 are due on 28 December. The earlier targets for 36 and 104 were 25 and 21 December respectively. Jira lists no due date for 100–103.

**Dependencies.** SCRUM-100, 101 and 102 feed SCRUM-103. SCRUM-103 blocks closure of SCRUM-32, which blocks SCRUM-99. Linh can record executed cases while Khôi reviews the appendix. Phúc coordinates release checks under SCRUM-104 in parallel.

## 5. Execution timeline and collaboration

| Date (ICT) | Traceable event | Evidence / outcome |
| --- | --- | --- |
| 30 November | Khôi committed the PA4 document consolidation. | `0e8700f` |
| 2 December | PR #12 merged: Ohm data integrity, rendering/accessibility and deployment preparation. | [PR #12](https://github.com/khoixdd/CS300-PhysiX/pull/12) |
| 3 December | PR #13 merged: Cloudflare workflow and MVP 1.0 evidence. | [PR #13](https://github.com/khoixdd/CS300-PhysiX/pull/13) |
| 3 December | PR #14 merged: Pendulum persistence, Ohm assistant panel, context limits and rate limits; SAD v2.7. | [PR #14](https://github.com/khoixdd/CS300-PhysiX/pull/14) |
| 3 December | MVP 1.1 release and updated deployment evidence published. | [Release](https://github.com/khoixdd/CS300-PhysiX/releases/tag/mvp-1.1), then-current main `90d5ad1` |
| 3 December | AI-assisted verification rerun and reporting drafts prepared. | [Checkpoint evidence](../../docs/test/evidence/2026-12-03-checkpoint/verification.json) |
| By 6 December repository sync | PR #15 merged: Cypress classroom package and DEF-01 contrast fix. | [PR #15](https://github.com/khoixdd/CS300-PhysiX/pull/15), [recorded Cypress results](../../labs/cypress-physix/docs/UI_Test_Automation_Report.md) |
| 6 December | PR #16 merged: SCRUM-97 reference validation and Ohm precision fixes. | [PR #16](https://github.com/khoixdd/CS300-PhysiX/pull/16), main `d4ea71a`, [scientific report](../../docs/test/SCRUM-97_Final_Scientific_Validation_Report.md) |
| 7 December | Synced the supplied Plan v1.1 and 693-case workbook; reconciled Jira descriptions/fields and added automation dependencies/evidence links. | `cb08094`; live Jira snapshot and issue records |
| 7 December | Prepared Week 10 and updated reporting drafts; verified CI/health metadata. | [Checkpoint](../../docs/test/evidence/2026-12-07-report-preparation/checkpoint.json); no application test rerun |
| 15–16 December | Khôi synchronized reports, added SCRUM-104 and reviewed Huy’s guides. | `08d87e0`, SCRUM-35 and SCRUM-104 |
| 17–18 December | Linh integrated the assistant. Huy merged the guides and system scenarios. Public health confirmed the new revision on 18 December. | `5e7b6c2`, PR #18 and PR #19 |
| 18–19 December | Phúc handed over the release candidate after PRs #20 and #21. | [18 December run](../../docs/test/evidence/SCRUM-104-2026-12-18/README.md), [local Gemini Helium checks](../../docs/test/evidence/SCRUM-104-2026-12-19/README.md) and [Cloudflare deployment](https://github.com/khoixdd/CS300-PhysiX/actions/runs/50508194785). |
| 20 December | Khôi approved Gemini Helium and the Pendulum Run-to-Stop language-lock exception. | [Scope matrix](PhysiX_PA5_Scope_and_Acceptance_Matrix.md); decisions are separate from QA acceptance. |
| 23 December | Khôi published the presentation and scripts. The team reviewed six SCRUM-104 criteria. | Commits `c8e1e4d` and `ce4d52d`. The [dated review](../../docs/test/SCRUM-104_Release_Candidate_Review_2026-12-23.md) retains its original CI references. |
| 26 December | Khôi published the review and the Week 12 checkpoint. | [4bc5508](https://github.com/khoixdd/CS300-PhysiX/commit/4bc5508) recorded 11 Done, four In Progress and one In Review. |
| 27 December | Linh published the automated report and traceability evidence. | [2b845e5](https://github.com/khoixdd/CS300-PhysiX/commit/2b845e5) records the P24 failure on `4bc5508` and the F34 results. |
| 28 December | Phúc fixed the release-angle check. Bảo tested the boundary and Huy proposed clearer feedback. | [Fix and regression tests](https://github.com/khoixdd/CS300-PhysiX/commit/c185b8e) and [scientific discussion](https://physix.atlassian.net/browse/SCRUM-97). |
| 28 December | Khôi requested follow-ups on six tasks. Huy confirmed the scenario grouping and supplied Help wording. Phúc reported two signed-in P24 retests. | [SCRUM-101](https://physix.atlassian.net/browse/SCRUM-101), [SCRUM-35](https://physix.atlassian.net/browse/SCRUM-35) and [SCRUM-104](https://physix.atlassian.net/browse/SCRUM-104). |
| 28 December | Linh supplied v0.12 and the archive. Khôi updated slide 15 and Linh’s script. Huy’s bilingual Help change reached main. | [System results](../../docs/test/SCRUM-32_Execution_v0.12.md) and [deployment](https://github.com/khoixdd/CS300-PhysiX/actions/runs/52286613926). |

Further source updates on 7 December: PR #17 merged at `961fc5c` (agents, separate coverage and DEF-02), followed by `d479490` (circuit diagnosis), `71c5980` (shared workspace/camera) and `317e533` (favicon). The tests/coverage measured at 89b2e61 predate those later source changes. Their evidence must not be relabelled as a measured run of 317e533.

## 6. Responsibility and teamwork evidence

| Member / role | Contribution | How the team used it |
| --- | --- | --- |
| Khôi / PM, PO, BA | Maintained scope, reporting, the acceptance checklist and speaking plan. Reviewed SCRUM-104 and approved the 264-case scope on SCRUM-32. | Owners received six specific follow-ups. Final acceptance remains open under SCRUM-99. |
| Phúc / architect, developer | Delivered integration, deployment, agent and coverage work. Corrected the P24 angle check and published the signed-in retest. | Linh recorded both retests against the fixed build. |
| Linh / AI, QA | Integrated the contextual assistant and produced the [v0.8 report](PhysiX_Automated_Testing_Report.md). The negative test found P24. | Phúc reproduced the defect. Huy reviewed the scenario groups and Bảo checked the angle tolerance. |
| Huy / UI, frontend | Delivered timing, wiring, filters, guides and scenarios. Added the Pendulum language lock to VI/EN Help. | The [walkthrough](../../docs/guides/Walkthrough.md) records a classmate’s feedback relayed by Huy. The participant completed six trials and unlocked Open Lab. |
| Bảo / physics, testing | Supplied scientific references, Ohm precision checks, the pendulum boundary review and presentation notes for slides 11–12. | Huy suggested feedback that tells learners which way to adjust the angle. Linh still needs to document the decision for both labs. |

## 7. Quality control and impediments

| Finding | Impact and next check |
| --- | --- |
| Live Gemini evidence is incomplete for F28 and F29. | Linh checks both labs in both modes. Huy suggested retrying while an answer is pending to see whether the assistant mistakes an old provisional value for a confirmed reading. |
| The protected demo requires sign-in. | Phúc checks routing, API health and revision, origin handling and error responses for F43. Khôi verifies access on the presentation device. The P24 recording covers the unlock only. |
| A rejected 5.251° release can display as 5.25°. | Bảo reported the ambiguity. Huy suggested indicating the direction of correction. Compare 5.250° and 5.251° on both sides of vertical and retain the raw-value check. |
| A classmate completed Guided Pendulum. Three tasks still need observation. | Huy checks aid discovery and retry. Bảo checks counting from zero to the next same-direction crossing. |
| Three new high-priority findings need reproduction. | Check recovery from a missing lab module (LOAD-UI), a lost WebGL context while timing (GL-TIMER) and a chart error in Results (PLOT-UI). |
| Usability and compatibility evidence remains incomplete. | Huy and Phúc identify the reference hardware, distinguish earlier timing results from current keyboard checks, and disclose any untested Firefox or Safari behavior. |
| Open Lab reload can lose recorded work at trial 51. | Linh and Phúc should check trials 49, 50 and 51 on the candidate. Verify the Guided and Open rows after refreshing. |
| The demo needs a timed run. | Khôi and the team check transitions, speaker times, access and the backup demo. |

## 8. Working software and test evidence

### P24 defect and production retest

On 27 December, Linh’s [saved session](../../docs/test/evidence/SCRUM-103-2026-12-27/extra/observations/P24.json) on `4bc5508` showed Open Lab unlocking after two 10° releases. Trial 6 requires 5°. Phúc’s [28 December fix](https://github.com/khoixdd/CS300-PhysiX/commit/c185b8e) checks the magnitude of each release angle against the trial plan. The ±0.25° placement tolerance leaves the 5% period and pair checks unchanged.

Phúc attached `P24-Production-Edge-c185b8e-20261228.zip` to [SCRUM-104](https://physix.atlassian.net/browse/SCRUM-104). He reported two automated checks in separate signed-in Edge InPrivate 159 tabs on the Vietnamese production site. Each started without an earlier unlock.

| Trials 5 and 6 | Expected outcome | Reported result after reload | Verdict |
| --- | --- | --- | --- |
| 10° and 10° | Reject trial 6 and block new access | Five of six trials met the criteria. Direct Open Lab access stayed blocked. All six rows remained. | Pass |
| 10° and 5° | Accept the comparison and unlock | All six trials met the criteria. Open Lab remained accessible. All six rows remained. | Pass |

These checks resolve the reported unlock behavior on the deployed build. The rounded boundary message, a learner’s manual timing and the remaining release criteria still require separate review.

### Test results by revision

| Date and source | Unit cases passed | Unit statement coverage | Frontend system statement coverage | Functional coverage |
| --- | --- | --- | --- | --- |
| 27 Dec · `4bc5508` · [Linh’s saved results](../../docs/test/evidence/SCRUM-103-2026-12-27/README.md) | 444/444 | 2,196/2,387 (92.00%) | 1,638/1,937 (84.56%) | 40/43 features exercised (93.02%) |
| 28 Dec · `c185b8e` · [Phúc’s Windows/Edge report](https://physix.atlassian.net/browse/SCRUM-102) | 455/455 | 2,202/2,393 (92.02%) | 1,643/1,943 (84.56%) | No revised full feature count reported |

Both statement measurements exceed 80% on each listed revision. The system denominator covers browser code only. Linh reviews the exclusions and keeps statement, line, function and branch results separate. Phúc reported that the Windows run flagged a dirty tree during generation, followed by an empty Git diff and ten generated files matching HEAD byte for byte.

**27 December.** The [evidence verifier](../../docs/test/evidence/SCRUM-103-2026-12-27/verify.mjs) reconciled the saved counts. The 444 cases comprise 281 generated tests and 163 existing tests. The 281 include three AI adapter cases beyond the 278 data rows. The experimental 445-case run remains separate. AI-S5 timed out before the first provider request and passed on repeat with a stub. The supplemental run recorded six passes and the original P24 failure.

**28 December.** All seven workflows succeeded on `c185b8e`. Phúc identified Worker version `5542df95-41ff-4600-9e38-615d4c903147` and attached `PhysiX-c185b8e-deployment-and-coverage.zip` to [SCRUM-104](https://physix.atlassian.net/browse/SCRUM-104). GitHub recorded [472 Vitest passes](https://github.com/khoixdd/CS300-PhysiX/actions/runs/52144322489), [41 Playwright passes and one skip](https://github.com/khoixdd/CS300-PhysiX/actions/runs/52144322486), and [48 backend passes and a successful deployment](https://github.com/khoixdd/CS300-PhysiX/actions/runs/52144322519). The unit and package suites overlap. Phúc’s five simulated AI tests remain separate from live Gemini verification. This reporting update checked saved results and team comments without rerunning the product tests.

**Later on 28 December.** All seven workflows passed on `d741c5d`, including [Playwright](https://github.com/khoixdd/CS300-PhysiX/actions/runs/52286613986) and [Cloudflare deployment](https://github.com/khoixdd/CS300-PhysiX/actions/runs/52286613926). Earlier coverage and the workbook retain their measured revisions.

**Earlier comparisons.** The [18 December measurements](../../docs/test/evidence/SCRUM-104-2026-12-18/README.md) belong to `3d77aef`. The [23 December review](../../docs/test/SCRUM-104_Release_Candidate_Review_2026-12-23.md) and [CI extracts](../../docs/test/evidence/SCRUM-104-review-2026-12-23/summary.json) preserve the earlier candidate. Section 5 links the December deployment, Cypress and scientific checkpoints.

## 9. PA5 deliverable register and acceptance gate

**PA5(b) functional testing.** Khôi’s [scope decision](https://physix.atlassian.net/browse/SCRUM-32?focusedCommentId=10413) covers 264 cases on `4bc5508`. The [v0.12 register](../../docs/test/SCRUM-32_Execution_v0.12.md) adds 53 passes and 16 failures. The 38 failed cases map to 20 findings, including requirement questions.

| Selected cases | Total | Pass | Fail | Blocked | Not run | With verdict |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Original functional | 183 | 143 | 29 | 11 | 0 | 172 |
| Added functional | 14 | 9 | 4 | 1 | 0 | 13 |
| Shared requirements | 67 | 34 | 5 | 28 | 0 | 39 |
| **PA5** | **264** | **186** | **38** | **40** | **0** | **224** |

Of 25 use cases, 20 have complete results and five have partial results. Execution reached 224/264 (84.85%). Of those executed, 186/224 passed (83.04%). Repeat 59 of these 224 on Windows 10 22H2 with Chrome 120+ (ENV-01). The 40 blocked cases are separate. Confirm the human operators. The two P24 retests remain separate.

**PA5(c) automation.** On `4bc5508`, the [mapping](../../docs/test/evidence/SCRUM-103-2026-12-27/audit/use-cases.json) covers 25 use cases with at least five groups each, 178 links and 109 distinct groups. Huy confirmed the two merged variants. The 40/43 ratio counts exercised features, including failures. The older 41/43 figure used deployment evidence from an earlier revision. F28, F29 and F43 remain outside the current count.

| Deliverable | Available evidence | Next action |
| --- | --- | --- |
| Architecture and release | SAD v2.7.1, MVP 1.1 release and the protected `d741c5d` demo | Phúc records the F43 outcome and any limits. |
| Testing | [System report](PhysiX_System_Test_Report.md), [automated report v0.8](PhysiX_Automated_Testing_Report.md) and the P24 attachment | Linh reviews outstanding cases and operator names. Khôi checks retests and remaining release risks. |
| Guides and usability | [Student](../../docs/guides/Student.md) and [teacher](../../docs/guides/Teacher.md) guides, F34 and F40 checks on `d741c5d` | Huy follows up on the [walkthrough](../../docs/guides/Walkthrough.md). |
| Presentation | [Slides and scripts](presentation/README.md) with a [15-minute plan](PA5_Presentation_Plan.md) | Khôi records the rehearsal, at least two minutes per speaker, demo handoffs and backup result. |
| Reporting | [Week 9](Week09_Report.md), [Week 10](Week10_Report.md), [Week 11](Week11_Report.md) and [Week 12](Week12_Report.md) closing drafts | Khôi collects effort estimates and reports through the presentation. |
| Submission | [PA5 checklist](PhysiX_PA5_Submission_Checklist.md) | Khôi checks the latest versions, source and test instructions, archive extraction and instructor access to the Drive link if over 10 MB. |

The official presentation is **29 December at 13:00**. Submission is due **31 December**. The team must disclose remaining defects and their impact. Final PO acceptance and submission are still open.

## 10. Evidence index and follow-up

| Source | Location / evidence |
| --- | --- |
| Plan | [SDP v2.5](../PA4/PA4-Group04/Phy6-PhysiX-SDP-v2.5.docx), Sections 2.1 and 4.2–4.3 |
| Official PA5 requirements | [PA5.pdf](PA5.pdf), Sections (a)–(f) and Submission; received 04/12/2026 |
| Structure reference | [PA4 tracking report](../PA4/PA4-Group04/Project_Execution_and_Tracking.docx), Sections 1–10; used for continuity, not called a course-issued template |
| Course register | [PA5 README](README.md) |
| Weekly reporting | [Week 9](Week09_Report.md), [Week 10](Week10_Report.md), [Week 11](Week11_Report.md), [Week 12](Week12_Report.md). Continue through presentation |
| Quality evidence | [Automated-testing draft](PhysiX_Automated_Testing_Report.md), [Interim test report](PhysiX_System_Test_Report.md), [SCRUM-33](../../docs/test/SCRUM-33_Performance_Accessibility_Report.md), [SCRUM-96](../../docs/test/SCRUM-96_Ohms_Law_Validation_Report.md) |
| Earlier evidence | [26 December Tracking, including prior test runs](https://github.com/khoixdd/CS300-PhysiX/blob/4bc5508e3cf4e35979b41ce1dcc536c81c4f57d9/Project%20Assignments/PA5/Project_Execution_and_Tracking.md#8-working-software-and-test-evidence) |
| Historical command record | [verification.json](../../docs/test/evidence/2026-12-03-checkpoint/verification.json) and [verification.txt](../../docs/test/evidence/2026-12-03-checkpoint/verification.txt) |

**Next PM review — 28 December.** Record what the team can demonstrate, what still needs evidence and who owns each unresolved item in SCRUM-99. Keep the package decision separate from the successful P24 retest.

## Revision history

| Date | Version | Change |
| --- | --- | --- |
| 03/12/2026 | 0.1 draft | Initial Sprint 5 checkpoint. |
| 03/12/2026 | 0.2 draft | Reorganized to the team's PA4 tracking structure: identification table and Sections 1–10, including explicit board/evidence separation and deliverable/evidence registers. |
| 04/12/2026 | 0.3 draft | Reconciled official PA5 deadlines, automation/coverage deliverables and submission rules; retained earlier internal schedule and checkpoint provenance. |
| 06/12/2026 | 0.4 draft | Added the supplied 11-issue board snapshot, PRs #15–16 and dated Cypress/scientific evidence; retained open approval and browser-test observation. |
| 07/12/2026 | 0.5 draft | Replaced the board screenshot with a live 15-issue register, reconciled dates/dependencies, added current CI/health metadata and linked the opening Week 10/automation drafts. |
| 08/12/2026 | 0.6 draft | Updated 100/102 to In Review, recorded PR #17 and later source changes, current CI/health, corrected evidence references and retained final-run/approval gates. |
| 15/12/2026 | 0.7 draft | Read all 15 live Jira items and 29 comments, including expanded history. Updated status, owner evidence and remaining reviews. |
| 18/12/2026 | 0.8 draft | Updated all 16 task records and separated Jira status from the public deployment and outstanding reviews. |
| 20/12/2026 | 0.9 draft | Reconciled all 16 statuses, the four release comments and the protected deployment. |
| 20/12/2026 | 0.10 draft | Recorded the [PO provider decision](PhysiX_PA5_Scope_and_Acceptance_Matrix.md) separately from QA and final release acceptance. Recorded the NFR-U7 decision and pending verification. |
| 23/12/2026 | 0.11 draft | Recorded Jira transitions, missing handover evidence and shared presentation publication. |
| 26/12/2026 | 0.12 draft | Confirmed current main and board, published the dated SCRUM-104 review/evidence, linked existing 23 December CI without relabelling older coverage, and updated owner handovers and passed checkpoints. No Jira transition or new test execution. |
| 28/12/2026 | 0.13 draft | Updated all 16 task records and six transitions. Separated the 27 December test results from the 28 December fix, coverage and signed-in production checks. Recorded remaining reviews and deliverables. |
| 28/12/2026 | 0.14 | Reconciled the 264 cases and eight defects with Test Report v0.11. |
| 28/12/2026 | 0.15 | Recorded the scope decision, production retests and presentation handover. |
| 28/12/2026 | 0.16 | Reconciled SCRUM-32 v0.12, ENV-01 rechecks and the Help deployment. |
