# Project Execution and Tracking Report

**PhysiX – 3D Virtual Physics Laboratory**\
**Sprint 5:** 30 November–13 December 2026, Phy6 (Group 04)

| Field | Record |
| --- | --- |
| Prepared by | AI-assisted draft for Đặng Trần Tuấn Khôi, PM / PO / BA |
| Version / cut-off | 0.12 draft, 26 December 2026. Work after the planned sprint is tracked through submission. |
| Evidence basis | SDP v2.5; official PA5 brief; SAD v2.7.1; PRs #12–21; Master Test Plan v1.1; live Jira review, historical snapshots and linked CI/release evidence |
| Repository baseline | Main and origin/main: [6295c7b](https://github.com/khoixdd/CS300-PhysiX/commit/6295c7b) before this reporting commit. Application sources match 10a89ee. The [23 December review](../../docs/test/SCRUM-104_Release_Candidate_Review_2026-12-23.md) links current CI and deployment evidence. Earlier coverage belongs to 3d77aef. |
| Structure reference | The team's [PA4 tracking report](../PA4/PA4-Group04/Project_Execution_and_Tracking.docx), Sections 1–10. No separate course Tracking template was found in `APCS/template`. |

## Repository and Jira synchronization — 26 December 2026

Main and origin/main both identify 6295c7b before this reporting commit; no newer remote commit was found by fetch. The board contains **16 tasks, 11 Done, four In Progress and one In Review**. SCRUM-32 and SCRUM-94 were observed Done on 23 December and remain Done on the current board. At the 23 December thread review, their visible comments contained no new closure handover. The live SCRUM-104 thread has no comment newer than 23 December. This update verifies the board and that thread; other comment counts below retain the 23 December checkpoint. It does not assert a new review of every thread, new test execution or reviewer acceptance. SCRUM-101 and SCRUM-103 remain In Progress; the recorded SCRUM-103 → SCRUM-32 closure dependency needs reconciliation.

| Owner | Next handover |
| --- | --- |
| Linh | Link the completed functional execution record, five summary totals, final reports and live AI review. Review Huy’s scenario mapping and candidate coverage exclusions. |
| Huy | Support SCRUM-101 review, update TC-UC02-08 and verify F34 / bilingual Help against the approved Pendulum lock. |
| Phúc | Supply or identify candidate unit/system coverage and support release review under SCRUM-104. |
| Bảo / Linh | Record the scientific and original-Edge observation disposition. |
| Khôi | Use the SCRUM-104 review to collect remaining evidence. Record the overdue SCRUM-36 rehearsal outcome, then acceptance and package readiness under SCRUM-99 by 28 December. |

[Presentation and shared scripts](presentation/README.md) are available as rehearsal drafts. The two PO decisions of 20 December are recorded in the scope matrix and synchronized to SCRUM-99/104. SCRUM-94 now names Gemini Helium. No issue was newly marked Done by this synchronization. The [SCRUM-104 criteria review](../../docs/test/SCRUM-104_Release_Candidate_Review_2026-12-23.md) verifies criterion 1 and rates criteria 2–6 partial. Keep SCRUM-104 In Review until the named owners supply the missing evidence. This is a review recommendation, not final PO acceptance.

## 1. Purpose and assessment basis

This report records Sprint 5 execution, ownership, collaboration, quality evidence and remaining handover work against SDP v2.5. It follows the structure of the team's PA4 tracking report. The official [PA5 brief](PA5.pdf), received on 4 December, sets presentation on **29 December at 13:00** and submission on **31 December**. These are course deadlines; the SDP's earlier Sprint 5 dates remain internal planning history until revised.

## 2. Baseline plan versus observed status

| SDP v2.5 baseline | Observed at the reporting cut-off |
| --- | --- |
| Sprint 5: 70 planned person-hours; 14 hours per member on average. | Actual hours and owner completion estimates have not been supplied. |
| Stabilize and verify Build 3; fix defects and complete the MVP features. | Both labs are deployed; Ohm provisional rows and both session stores have implementation/test evidence. Live AI acceptance remains open. |
| Public MVP deployment and source/run instructions. | mvp-1.1 is published; Cloudflare deployment, guide and CI/CD evidence are available. |
| Full browser/performance verification and signed usability checklist. | Reports exist, but actual reference hardware, Firefox/Safari and customer usability sign-off remain open. |
| Test report, user/teacher guides, presentation, weekly reports and handover. | System/automated-test, Weeks 9–12 and tracking drafts exist; slides and shared scripts are published. Both guides are in main. The rehearsal and final acceptance remain open. |

## 3. Sprint progress and Jira evidence

**26 December board check.** 16 tasks · 11 Done, four In Progress (36, 99, 101 and 103), one In Review (104), no To Do or Testing. The SCRUM-104 thread still ends with the 23 December synchronization comment. This status observation does not close the report and acceptance gaps.

**20 December review.** 16 tasks · 9 Done, 5 In Progress, 1 Testing, 1 In Review, 0 To Do. Only SCRUM-104 showed a later update than the 17 December review. Its four comments bring the running count to 34. SCRUM-94 remains in Testing.

**17 December snapshot.** The [Sprint 5 board](https://physix.atlassian.net/issues/?jql=project%20%3D%20SCRUM%20AND%20sprint%20%3D%207) contained 16 tasks and 30 visible comments. Nine were Done, five In Progress, one Testing and one To Do. SCRUM-104 is a standalone integration task.

### 8 December review

The archived Jira read on **8 December** returns **15 issues: 3 Done, 6 In Review, 4 In Progress and 2 To Do**. SCRUM-100 and SCRUM-102 moved from To Do to In Review after the owner supplied evidence. The [snapshot](../../docs/test/evidence/2026-12-08-document-sync/jira-sprint5.json) records owners, dates, priorities and links after the authorized backlog corrections. Issue counts are not an effort-weighted completion percentage.

No worklog entries were returned for these selected issues, and time-tracking fields are empty. Actual person-hours and remaining estimates are **unconfirmed**, not zero. No burndown or team-capacity conclusion is inferred from this issue search. Recorded Done status remains separate from reviewer acceptance and unresolved evidence limitations.

### 15 December review

The [Sprint 5 review](PA5_Jira_Review_2026-12-15.md) covers 15 issues and 29 comments across 12 threads. **4 Done, 4 In Review, 7 In Progress and 0 To Do.** Compared with the [10 December snapshot](../../docs/test/evidence/2026-12-10-pa5-checklist/jira-sprint5.json), SCRUM-95 moved from In Progress to Done and SCRUM-101/103 moved from To Do to In Progress. SCRUM-100–103 still have no due dates. No Jira records were changed during this review.

Phúc’s [13 December run](../../docs/test/evidence/SCRUM-100-102-rerun-2026-12-13/README.md) used `ff6fa00` plus a documented report-mapping edit. All 401 unit cases passed. Playwright recorded 13 passes and one intentional skip. Unit statement coverage reached 89.38% and frontend system statement coverage reached 81.17%. These figures exclude [Huy’s branch](https://github.com/khoixdd/CS300-PhysiX/compare/a293860...87f44f6). Linh’s review and a run on the integrated candidate remain open.

Khôi published the scope matrix and reporting checklist on 10 December and refreshed the root README on 12 December. Huy’s 12–14 December changes cover selectable N, walkthroughs, cues and wiring. Phúc published the rerun and SAD tree correction on 13 December. For the continuation through 31 December, see [Week 11](Week11_Report.md) and the [presentation plan](PA5_Presentation_Plan.md). The planned sprint end on 13 December does not establish Jira closure.

## 4. Sprint 5 issue register

| Issue / owner | Scope | Status checked 26 Dec · comments counted 23 Dec | Due date | Evidence / next acceptance action |
| --- | --- | --- | --- | --- |
| [SCRUM-32](https://physix.atlassian.net/browse/SCRUM-32) / Linh; Khôi review | System/regression reporting | Done · 1 | 24/12 | [System report](PhysiX_System_Test_Report.md) v0.10 draft. Reconcile workbook results and defect totals. |
| [SCRUM-33](https://physix.atlassian.net/browse/SCRUM-33) / Phúc; Huy review | Performance/accessibility | Done · 0 | 09/12 | [Report](../../docs/test/SCRUM-33_Performance_Accessibility_Report.md); actual reference hardware and missing browser checks remain disclosed |
| [SCRUM-34](https://physix.atlassian.net/browse/SCRUM-34) / Phúc; Linh review | Deployment/release | Done · 0 | 09/12 | Published MVP 1.1. The later demo requires Cloudflare Access. |
| [SCRUM-35](https://physix.atlassian.net/browse/SCRUM-35) / Huy; Khôi review | Guides/final UI/help | Done · 2 | 09/12 | Merged [Student](../../docs/guides/Student.md) and [Teacher](../../docs/guides/Teacher.md) guides. Review AI text, screenshots and [first-use observation](../../docs/guides/Walkthrough.md) before acceptance. |
| [SCRUM-36](https://physix.atlassian.net/browse/SCRUM-36) / Khôi; Phúc review | Presentation/demo | In Progress · 2 | 25/12 | [Slides and shared scripts](presentation/README.md) published. Record timed rehearsal and backup-demo outcome; 25 December target has passed. |
| [SCRUM-94](https://physix.atlassian.net/browse/SCRUM-94) / Linh; Phúc review | Live contextual AI | Done · 1 | 22/12 | Gemini responded locally in both Guided labs. Phúc reported live success after sign-in. Linh reviews context, actions and recovery across modes. |
| [SCRUM-95](https://physix.atlassian.net/browse/SCRUM-95) / Huy; Bảo review | Pendulum workflow/Open Lab | Done · 3 | 05/12 | Merged. Edge tests 40 and 42 passed. Compare with OBS-97-01 and observe a first-time learner. |
| [SCRUM-96](https://physix.atlassian.net/browse/SCRUM-96) / Phúc; Bảo review | Ohm workflow/session integrity | Done · 0 | 05/12 | [Report](../../docs/test/SCRUM-96_Ohms_Law_Validation_Report.md) linked as evidence; retain explicit reviewer decision |
| [SCRUM-97](https://physix.atlassian.net/browse/SCRUM-97) / Bảo; Linh review | Scientific validation | Done · 4 | 10/12 | [Bảo’s delivery](https://physix.atlassian.net/browse/SCRUM-97?focusedCommentId=10077) includes 33 checks and precision fixes. Linh reviews the [report](../../docs/test/SCRUM-97_Final_Scientific_Validation_Report.md) and incorporates accepted results into SCRUM-32. |
| [SCRUM-98](https://physix.atlassian.net/browse/SCRUM-98) / Huy; Khôi review | Library/bilingual UX | Done · 2 | 06/12 | Library checks passed. Huy checks bilingual Help against the approved Pendulum lock and revises TC-UC02-08 separately. |
| [SCRUM-99](https://physix.atlassian.net/browse/SCRUM-99) / Khôi; Linh review | Final acceptance/package | In Progress · 2 | 28/12 | Khôi approved Gemini Helium on 20 December. Khôi also approved the NFR-U7 exception. Verify reviewer access, coverage exclusions, scientific review and F34 results before acceptance. |
| [SCRUM-100](https://physix.atlassian.net/browse/SCRUM-100) / Phúc; Bảo supports, Linh review | Unit-testing agents | Done · 6 | Not assigned | Phúc supplied the mapping and 401 passes on 13 December. Linh records a decision on the pipeline, independent oracles and reproducibility. |
| [SCRUM-101](https://physix.atlassian.net/browse/SCRUM-101) / Huy; Linh review | System/UI scenarios and functional coverage | In Progress · 3 | Not assigned | Huy supplied the [scenario matrix](../../docs/test/SCRUM-101_Traceability.md). Linh reviews 25 UC units, exclusions and evidence. |
| [SCRUM-102](https://physix.atlassian.net/browse/SCRUM-102) / Phúc; team supports, Linh review | Separate unit/system coverage | Done · 5 | Not assigned | 18 December exports on 3d77aef record 92.06% unit and 84.82% frontend system statements. Linh reviews scope and exclusions; Phúc supplies exports for the current candidate. |
| [SCRUM-103](https://physix.atlassian.net/browse/SCRUM-103) / Linh; Khôi review | Automated-testing report | In Progress · 1 | Not assigned | [Automation draft](PhysiX_Automated_Testing_Report.md) incorporates the rerun. Reconcile mappings and final results. |
| [SCRUM-104](https://physix.atlassian.net/browse/SCRUM-104) / Phúc, Khôi reviews | Integrated release candidate | In Review · 5 | 21/12 | The [23 December review](../../docs/test/SCRUM-104_Release_Candidate_Review_2026-12-23.md) verifies integration; five criteria remain partial. Phúc coordinates evidence, domain owners review and Khôi records readiness under SCRUM-99. |

**Scheduling.** SCRUM-104 is In Review past its 21 December target. SCRUM-32 and 94 show Done. SCRUM-36 remains In Progress after its 25 December target; obtain the actual rehearsal outcome. SCRUM-100 through 103 have no due dates. No due date was changed by this reporting update.

**Recorded dependencies:** 100/101/102 block 103; 103 blocks 32; 32 blocks 99. All four automation tasks also relate to 32. They remain standalone Tasks. These are final-completion gates; preparation and instrumentation can begin in parallel. Evidence web links were attached to 33/34/96 without asserting reviewer approval.

**Review workload.** Linh is the requested reviewer for SCRUM-97, 100 and 102. No explicit acceptance by Linh was visible in those threads. Khôi approved the Pendulum lock under SCRUM-98 on 20 December. Linh verifies F34 in both modes. Huy supplied the scenario map under 101. Phúc said he would supply dates and remaining estimates for 100 and 102. The proposed schedule does not set these Jira fields.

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
| 15–16 December | Khôi synchronized reports, added SCRUM-104 and reviewed Huy’s guides. | `08d87e0`, SCRUM-35 and SCRUM-104 |
| 17–18 December | Linh integrated the assistant. Huy merged the guides and system scenarios. Public health confirmed the new revision on 18 December. | `5e7b6c2`, PR #18 and PR #19 |
| 18–19 December | Phúc handed over the release candidate after PRs #20 and #21. | [18 December run](../../docs/test/evidence/SCRUM-104-2026-12-18/README.md), [local Gemini Helium checks](../../docs/test/evidence/SCRUM-104-2026-12-19/README.md) and [Cloudflare deployment](https://github.com/khoixdd/CS300-PhysiX/actions/runs/50508194785). |
| 20 December | Khôi approved Gemini Helium and the Pendulum Run-to-Stop language-lock exception. | [Scope matrix](PhysiX_PA5_Scope_and_Acceptance_Matrix.md); decisions are separate from QA acceptance. |
| 23 December | Shared presentation and scripts published; SCRUM-104 reviewed against all six criteria. | Commits 960bc83 / 6295c7b; [review and linked CI extracts](../../docs/test/SCRUM-104_Release_Candidate_Review_2026-12-23.md). No new suite or authenticated production walkthrough. |
| 26 December | Repository and live board checked; Week 12 and tracking updated for remaining handover. | Main equals origin/main at 6295c7b before this reporting commit; 11 Done, four In Progress and one In Review. No issue transition. |

PR #11 was recorded as open in the earlier review, while main already contains related session/provisional-row work. Huy and Phúc should compare the remaining deltas before deciding whether to supersede, close or integrate it. No PR disposition or peer approval is claimed here.

Further source updates on 7 December: PR #17 merged at `961fc5c` (agents, separate coverage and DEF-02), followed by `d479490` (circuit diagnosis), `71c5980` (shared workspace/camera) and `317e533` (favicon). The tests/coverage measured at 89b2e61 predate those later source changes. Their evidence must not be relabelled as a measured run of 317e533.

## 6. Responsibility and teamwork evidence

| Member / role | Recorded contribution or responsibility | Evidence and confirmation needed |
| --- | --- | --- |
| Khôi / PM, PO, BA | PA4 consolidation, scope matrix, submission checklist and README (a293860, ff6fa00). | `0e8700f`; confirm hours, decisions, current Jira and final acceptance records. |
| Phúc / architect, developer | Authored implementation/deployment work, SCRUM-33/96 reports and the Cypress/contrast package. Owns 100/102 and supplied agents/coverage, diagnosis and workspace/camera changes. | PRs #12–15/17, SAD/release/test evidence; current Done statuses are recorded separately from final acceptance. |
| Linh / AI, QA | Merged the contextual assistant at `5e7b6c2` and owns reports 32 and 103. Plan v1.1 and 693 designed cases are available as team artifacts. | Owner execution/review records must be supplied; AI-assisted drafts are not proof of individual testing. |
| Huy / UI, frontend | Merged timing, wiring, bilingual guides and scenario evidence in PRs #18 and #19. | Complete the learner observation and final UI review. |
| Bảo / physics, testing | SCRUM-97 reference datasets, integrated checks and Ohm precision corrections; supports SCRUM-100 and reviews domain behavior. | PR #16 and the detailed Jira progress comment; scientific reviewer approval remains pending. |

Commit authorship, document drafting and issue counts are not substitutes for verified hours or completed acceptance criteria.

## 7. Quality control and impediments

| Finding / impact | Owner and next action |
| --- | --- |
| Mandatory live AI acceptance is still open. | Linh: link the final real-provider review from SCRUM-94 (Jira Done) to SCRUM-104 and the reports; Phúc/Huy support deployment/UI verification. |
| Implementation work has continued into Sprint 5, reducing the planned verification/handover buffer. | Khôi: prioritize acceptance blockers, collect estimates and monitor the freeze. |
| Reference-computer, browser and customer usability evidence is incomplete. | Phúc, Huy and Khôi: complete the missing checks and acceptance record. |
| The official PA5 brief adds testing-agent and coverage work beyond the earlier reporting checklist; complete owner updates and final materials are not all available. | Khôi: replan through 29/31 December; Linh and developers: assign and produce the required automation/coverage evidence. |

## 8. Working software and test evidence

**23 December CI evidence, incorporated on 26 December.** All seven workflows succeeded on 6295c7b. Existing logs record 461 scientific/integration passes and 41 browser passes with one intentional skip. Deployment identifies Worker version 4880b69f-a624-44a3-81fe-97dc4e1d53af with Gemini Helium; anonymous requests require Cloudflare Access. Application sources are unchanged from 10a89ee. The [criteria review](../../docs/test/SCRUM-104_Release_Candidate_Review_2026-12-23.md) and [selected CI extracts](../../docs/test/evidence/SCRUM-104-review-2026-12-23/summary.json) retain the exact execution baseline. No suite was rerun for this reporting update, and authenticated production AI was not independently exercised by that review.

The latest linked coverage exports remain the 18 December measurements on 3d77aef: unit statements 92.06% and frontend system statements 84.82%. These figures exceed the numerical threshold on that measured baseline, but do not certify the later Gemini candidate. Phúc supplies current-candidate exports; Linh reviews agents, exclusions and the separate unit/system scope.

**20 December review.** All seven GitHub workflows succeeded on [10a89ee](https://github.com/khoixdd/CS300-PhysiX/commit/10a89ee), including [Cloudflare deployment](https://github.com/khoixdd/CS300-PhysiX/actions/runs/50508194785) and [Playwright](https://github.com/khoixdd/CS300-PhysiX/actions/runs/50508194717). In [SCRUM-104](https://physix.atlassian.net/browse/SCRUM-104), Phúc reported 41 browser passes, one intentional skip and a working assistant after signing in to the protected site. Linh still needs to review both labs on this release.

**18 December.** The [integrated run](../../docs/test/SCRUM-101_System_Testing.md) includes 41 browser passes and one skipped placeholder. Five AI cases used a stub. The [system report](PhysiX_System_Test_Report.md) records the local fallback checks and remaining live tests.

**13 December measurement.** See the [automated testing report](PhysiX_Automated_Testing_Report.md) for the 401-case rerun, exclusions and direct links to exports. The 8 December deployment evidence below does not verify the new build.

**Historical checkpoint — 8 December:** main and public health identify `317e533`; all seven push workflows are successful, including scientific/integration, Playwright and Cloudflare deployment. Health reports `ai: built-in`, `storage: none`. [Recorded metadata](../../docs/test/evidence/2026-12-08-document-sync/checkpoint.json). No application tests were rerun for report preparation; no fresh case counts or coverage are inferred.

At `90d5ad1`, the AI-assisted Linux/Node 24.22.3 rerun passed **141 frontend tests, 16 backend tests, lint, TypeScript and production build**. The project pin remains Node 22.15.0. The public health response reported `status: ok`, `ai: built-in`, `storage: none` and deployed SHA `90d5ad1…`.

Existing MVP 1.1 evidence separately reports **13 E2E passes / 1 skip** and **20 smoke passes / 2 skips** at its recorded release checkpoint. Those browser runs were not repeated during this reporting task. No current screenshots or manual-case statuses were created by the command-only rerun.

**6 December addendum:** the merged Cypress report records 20 passing tests. SCRUM-97 records 174 frontend tests passed, 33 new integration checks, and a focused browser run of **3 passed / 1 failed**; OBS-97-01 also reproduces against the baseline solver. These are separate author-recorded executions, not a new combined test total or a rerun by the publication task. Human scientific approval and final regression acceptance remain open.

**Supplied automation evidence:** ten agents and 377 passes at 89b2e61; unit statements 88.77% and frontend system statements 82.56%. Both Jira issues were In Review at that checkpoint. Function coverage is reconciled to 630/779 = 80.87%; native and Istanbul line representations remain identified separately. See the [reconciliation](../../docs/test/evidence/2026-12-08-document-sync/coverage-reconciliation.json). Linh reviews the boundary/results and Phúc supplies the final-baseline rerun. The later SCRUM-101 estimate is recorded separately.

## 9. PA5 deliverable register and acceptance gate

| Deliverable | Available evidence / status | Remaining action / owner |
| --- | --- | --- |
| Architecture and release | SAD v2.7.1, published MVP 1.1 baseline, protected Gemini deployment identified as 6295c7b, with application sources matching 10a89ee, and deployment guide. | Phúc: retain release/configuration and revision consistency. |
| Test report | [Template-aligned interim draft](PhysiX_System_Test_Report.md), with command logs. | Linh: review, complete execution mapping, screenshots and defect retests. |
| Performance, compatibility and usability | Task-level reports; incomplete final acceptance. | Phúc/Huy/Khôi: finish actual reference hardware, missing browsers and customer sign-off. |
| User and teacher guides | [Student](../../docs/guides/Student.md) and [Teacher](../../docs/guides/Teacher.md) guides in main. | Huy and Khôi complete the [first-use observation](../../docs/guides/Walkthrough.md). |
| Presentation and demo | [Slides, source and shared scripts](presentation/README.md) published with a [15-minute plan](PA5_Presentation_Plan.md). | Khôi records rehearsal, speaker timings, demo handoffs and backup outcome. |
| Weekly reports and tracking | [Week 9](Week09_Report.md) closing draft, [Week 10](Week10_Report.md) closing draft and [Week 11](Week11_Report.md) closing draft and [Week 12](Week12_Report.md) partial-week update through 26 December. | Khôi: collect hours/estimates, review updates and continue reporting through presentation. |
| Official brief / submission inventory | [PA5.pdf](PA5.pdf) added on 04/12. | Khôi: latest files in PA5-Group04.zip; source/test-command README; Drive access if over 10 MB. |
| Cases and automated testing under PA5 (b)–(c) | Agents and old-commit unit/system statement thresholds are evidenced, pending scope/reproducibility review. The 41/43 feature estimate awaits review. Workbook totals remain open. | Linh coordinates developers: ≥3 executed cases per implemented UC, ≥5 automated scenarios per UC, ≥80% functional coverage, testing agents and separate unit/system statement coverage ≥80% with function/branch metrics. Complete the [v0.6 automated-testing draft](PhysiX_Automated_Testing_Report.md), including reviewed supplied outputs and the remaining scenario mapping. |

The SDP plans code freeze on **11 December** and an internal handover on **13 December 2026**. The newly supplied official course dates are **29 December, 13:00 (presentation)** and **31 December (submission)**. Khôi should confirm the proposed dates in the [continuation plan](PA5_Presentation_Plan.md) with the team. This checkpoint does not record final acceptance. The brief permits accurately reported unresolved defects; it does not require all bugs to be fixed before presentation.

## 10. Evidence index and follow-up

| Source | Location / evidence |
| --- | --- |
| Plan | [SDP v2.5](../PA4/PA4-Group04/Phy6-PhysiX-SDP-v2.5.docx), Sections 2.1 and 4.2–4.3 |
| Official PA5 requirements | [PA5.pdf](PA5.pdf), Sections (a)–(f) and Submission; received 04/12/2026 |
| Structure reference | [PA4 tracking report](../PA4/PA4-Group04/Project_Execution_and_Tracking.docx), Sections 1–10; used for continuity, not called a course-issued template |
| Course register | [PA5 README](README.md) |
| Weekly reporting | [Week 9](Week09_Report.md), [Week 10](Week10_Report.md), [Week 11](Week11_Report.md), [Week 12](Week12_Report.md). Continue through presentation |
| Quality evidence | [Automated-testing draft](PhysiX_Automated_Testing_Report.md), [Interim test report](PhysiX_System_Test_Report.md), [SCRUM-33](../../docs/test/SCRUM-33_Performance_Accessibility_Report.md), [SCRUM-96](../../docs/test/SCRUM-96_Ohms_Law_Validation_Report.md) |
| Historical command record | [verification.json](../../docs/test/evidence/2026-12-03-checkpoint/verification.json) and [verification.txt](../../docs/test/evidence/2026-12-03-checkpoint/verification.txt) |

**Next PM review: close Week 12 on 27 December and prepare the 28 December acceptance/package decision.** Collect estimates/dates for the remaining work, Linh's reviews of 100/102, recovery plans for overdue work, actual hours and authentic sign-off. Publish the remaining schedule through 29/31 December; this recommendation is not a new Jira due date.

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
