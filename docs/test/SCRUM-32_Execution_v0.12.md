# PhysiX PA5 · System testing on 28 December 2026

**SCRUM-32 · v0.12 · Võ Quốc Linh · PA5(b)**

[Original workbook and evidence archive](https://drive.google.com/file/d/1tYhcLHOveDuo4IXrmDGZcArziZkiM_xl/view?usp=drive_link) (Drive permission required) · [Earlier results and separate production retests](SCRUM-32_Execution_2026-12-28.md)

The archive contains the workbooks, six CSV tables, observations and retained earlier evidence. File names below refer to that archive. In the submission folder, open `Testing Evidence/SCRUM-32/index.html` for the offline tables. The two workbooks and the index agree on 264 IDs and outcomes. Of 25 use cases, 20 have full results and five have partial results. Local execution reached 84.85% (224/264). Of the executed cases, 83.04% passed (186/224).

## Decision

Hold acceptance. This supplement covers the supplied Build 3 source at `4bc5508e3cf4e35979b41ce1dcc536c81c4f57d9`. No claim is made about a later main branch. The production P24 control and invalid-angle retests on `c185b8e` are separate. Obtain Phúc’s SESSION-51 result for the accepted candidate. Keep both the earlier defect and its later disposition.

[SCRUM-32 comment 10413](https://physix.atlassian.net/browse/SCRUM-32?focusedCommentId=10413) records approval of the 264-case selection. Count only cases with a local Pass or Fail. Customer and release approval remain pending.

| Selection | Pass | Fail | Blocked | Not Run | Local verdicts |
|---|---:|---:|---:|---:|---:|
| 183 original functional | 143 | 29 | 11 | 0 | 172 |
| 14 added functional | 9 | 4 | 1 | 0 | 13 |
| 67 shared requirements | 34 | 5 | 28 | 0 | 39 |
| 264 selected | 186 | 38 | 40 | 0 | 224 |

The original 155 local verdicts remain unchanged. The supplemental run adds 53 passes and 16 failures. The 444 later designs remain excluded. The 20 review groups include 8 earlier findings and 12 new ones. A group may affect several cases. Wording mismatches, proposed requirement decisions and a timing observation require triage before counting confirmed product bugs.

## What the totals mean

The worksheet tracks behavior observed locally on Linux. It includes controlled substitutes for preconditions that could not be reached directly, and English checks of quoted English UI strings. It cannot certify environment-specific acceptance under Master Test Plan v1.2. Of the 224 local verdicts, 59 name ENV-01 in their preconditions. Recheck these on Windows 10 22H2 with Chrome 120+ using the specified language and exact data. Separate these rows from the 40 still blocked locally. Do not claim the remaining 165 as release-qualified without reviewing their evidence and matching the candidate.

## Review order

1. Read index.csv for the 264 current local decisions. Match its number to supplement.csv for the 109 re-examined rows. Results under results/ are current supplementary evidence. Earlier files referenced by the other rows are in the original evidence archive under prior/. Only the original index, not every raw log, survived an earlier reset.
2. Use remaining.csv to record outstanding executions. Suggested names are coordination recommendations only. Record the exact build, system, actions, verdict and evidence link. ENV-01-recheck.csv separately lists local results requiring Windows confirmation. Never add these rows to the 264 denominator.
3. Use findings.csv for triage. Reproduce the high-impact failures first. Preserve two previous trials before losing WebGL, then check that timing stops. Abort the workspace bundle, then restore it and look for an in-page retry. For a plot failure ensure that the rest of Results stays available. For SESSION-51 compare both sets of rows and the unlock before and after reload at 49, 50 and 51.
4. For a learner walkthrough recruit three new users. Without demonstrating the controls, record independent completion, hints and the exact difficulty. Use the reviewer sheet for the screenshot identification task. For live assistance keep a sanitized prompt, visible state, provider identity, response, response time and confirmation outcome for both experiments and both modes. Never send credentials or raw learner data.
5. Review findings with the product owner. In particular, decide where results questions belong, whether Guided is preset-only and whether switching to Results satisfies U4. The 15,002.2 ms observation includes UI scheduling latency. It is one strict local miss, not a conclusion about provider latency.

## Findings to review

One failed case maps to one local finding. The counts preserve the original build. Priorities are from the evidence register.

| ID | Finding | Priority | Failed cases |
| --- | --- | --- | ---: |
| P24 | A repeated 10° release can pass Guided Pendulum | High | 2 |
| SESSION-51 | Reload after Open trial 51 removes both Pendulum record sets | High | 1 |
| OHM-TOL | Some valid voltage endpoints are rejected for both conductors | High | 3 |
| OHM-RANGE | Invalid source requests replace the last valid setting | Medium | 3 |
| AI-N | Pending Open Lab advice uses ten oscillations regardless of selection | High | 3 |
| AI-LENGTH | Pasting 501 characters omits the prescribed length warning | Medium | 1 |
| INTRO | Introduction pages omit required settings and procedures | Medium | 8 |
| LOCK-COPY | Pendulum lock message omits the six required trials | Low | 1 |
| LOAD-UI | A missing workspace module leaves a blank page | High | 3 |
| LEAVE-TEXT | Incomplete Guided status is absent from the exit warning | Low | 1 |
| GL-TIMER | The stopwatch continues after WebGL context loss | High | 1 |
| PLOT-UI | A plot exception hides the entire Results page | High | 2 |
| METER-INFO | The Ohm table omits meter metadata | Low | 1 |
| AI-TIME | A delayed response narrowly exceeds the 15 s ceiling | Low | 1 |
| OFFLINE-TEXT | Offline feedback differs from the prescribed recovery copy | Low | 1 |
| RESULT-AI | No question entry on either Results screen | Medium | 2 |
| GUIDED-INPUT | Guided voltage presets conflict with a slider test | Low | 1 |
| LOCALE-AI | English assistant guidance remains after switching to Vietnamese | Medium | 1 |
| STORAGE-TEXT | Session loss is unexplained when storage is unavailable | Medium | 1 |
| ROUTE-U4 | Graph and comparison require leaving the workspace | Low | 1 |

## Later software change

On 28 December, [the bilingual Help change](https://github.com/khoixdd/CS300-PhysiX/commit/f34efd6) reached main at `d741c5d`. All seven workflows succeeded, including [browser tests](https://github.com/khoixdd/CS300-PhysiX/actions/runs/52286613986) and [deployment](https://github.com/khoixdd/CS300-PhysiX/actions/runs/52286613926). The [walkthrough](../guides/Walkthrough.md) was clarified in [8e7021e](https://github.com/khoixdd/CS300-PhysiX/commit/8e7021e). A classmate outside the team reported completing all six trials and unlocking Open Lab. The feedback does not cover finding the aid with the panel collapsed, counting zero or retrying. This feedback does not change the workbook verdicts.
