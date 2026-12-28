# PhysiX system testing and regression review

> Historical v0.11 snapshot. Use [v0.12](SCRUM-32_Execution_v0.12.md) for the updated case totals. The P24 and coverage follow-up below remains tied to `c185b8e`.

**28 December 2026 · SCRUM-32 · v0.11 · QA owner Võ Quốc Linh · PM review pending**

Hold acceptance. The production retest passed both P24 scenarios. We still need to check the 51st record on the candidate before relying on session recovery during a demonstration. Preserve the original verdicts until the corresponding cases have a dated result on the new build.

## What was tested

The execution workbook covers `4bc5508e3cf4e35979b41ce1dcc536c81c4f57d9`. Of 708 designs, 444 belong to later releases. The following rows are disjoint. The first row answers [Khôi’s request for 183 cases](https://physix.atlassian.net/browse/SCRUM-32?focusedCommentId=10376).

| Scope | Selected | Pass | Fail | Blocked or partial | Not Run | Executed |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Original functional IDs across 24 units | 183 | 99 | 17 | 61 | 6 | 116 |
| Added functional checks, including five UC09 API cases | 14 | 9 | 4 | 1 | 0 | 13 |
| Shared requirements | 67 | 25 | 1 | 38 | 3 | 26 |
| Total | 264 | 133 | 22 | 100 | 9 | 155 |

The combined 197 functional cases cover 25 use-case units with at least one verdict each. Five units have a verdict for every selected case. Twenty have gaps. Only Pass and Fail count as executed. No workbook case was classified as skipped. The 109 outstanding rows retain the missing step or environment in the workbook. The 22 failures fall into eight groups. Repeated observations of one defect do not create extra defect counts.

## Findings on 4bc5508

The references below are local to the workbook. Suggested reviewers have not been assigned new Jira issues. The original findings remain traceable even where a later build has passed a targeted retest.

### P24 · A repeated 10° release can pass Guided Pendulum

**High · Release blocker · Suggested review by Huy / Bảo**
TC-UC03.1.2-14 / S32-P-01

1. **Reproduce.** Complete trials 1–5 as prescribed. Use 10° again for trial 6, keep N = 10 and enter the correct conclusions. Submit, then reload the same tab.
2. **Expected.** The sixth trial must use a 5° magnitude. An invalid pair must not pass or grant access.
3. **Observed.** 10° in both final trials produced a pass and unlocked Open Lab. Reload kept the pass. Both ±10° variants also passed component validation.
4. **Check again.** Reject trial 6 at ±10° during confirmation and restore. Repeat with ±5° controls. Check marks and unlock after refresh.

Evidence in the execution archive — replay.jsonl • bad, badReload, valid. expanded.json • ANG and RST.

### SESSION-51 · Reload after Open trial 51 removes both Pendulum record sets

**High · Release blocker · Suggested review by Huy / Phúc**
S32-P-02

1. **Reproduce.** Begin with a passed Guided attempt and 49 seeded Open readings. Record trial 50 in the UI, refresh, then record 51 and refresh again.
2. **Expected.** Keep every accepted reading. If 50 is the limit, prevent the next save and explain the limit.
3. **Observed.** Reload kept 50 Open and 6 Guided rows. The bench accepted row 51. The next reload showed zero rows in both modes while the unlock remained.
4. **Check again.** Preserve every accepted row or prevent trial 51 before committing. Reopen both result sets after 49, 50 and 51.

Evidence in the execution archive — replay.jsonl • reloaded50, capacity51, reloaded51. expanded.json • RESTORE-51.

### OHM-TOL · Some valid voltage endpoints are rejected for both conductors

**High · High · Suggested review by Phúc / Bảo**
TC-UC03.2.2-07 / TC-UC05-21 / S32-O-01

1. **Reproduce.** At each Guided target for X and Y, compare a proposed source change with Record. Use offsets of 0, ±0.04, ±0.05 and ±0.06 V.
2. **Expected.** The ±0.05 V endpoints qualify. The ±0.06 V points do not.
3. **Observed.** Both paths rejected 1.95, 8.05, 9.95 and 10.05 V at their respective targets for X and Y. Eight of 70 paired checks failed.
4. **Check again.** Compare both conductors at each target with offsets ±0.04, ±0.05 and ±0.06 V. Recheck suggestion and recording together.

Evidence in the execution archive — expanded.json • X2/1.95, X8/8.05, X10/9.95 and X10/10.05 plus the corresponding Y checks.

### OHM-RANGE · Invalid source requests replace the last valid setting

**Medium · Contract review · Suggested review by Phúc / Khôi**
TC-UC03.2.2-14 / TC-UC03.2.2-INC2-03 / TC-REL-01

1. **Reproduce.** Set the simulation to 4 V. Submit −1 V and 12.1 V in separate trials, each starting at 4 V. Inspect the stored source setting.
2. **Expected.** Under TD-OHM-03 each invalid request should leave the source at 4 V.
3. **Observed.** The setter returned 0 and 12 V. The bounded slider did not expose these invalid inputs. The observed mismatch concerns the underlying setter.
4. **Check again.** Decide whether invalid setter input must preserve 4 V or clamp. Align test and implementation, then repeat at both ends.

Evidence in the execution archive — expanded.json • RANGE--1 and RANGE-12.1.

### AI-N · Pending Open Lab advice uses ten oscillations regardless of selection

**High · High · Suggested review by Linh / Huy**
TC-UC05-19 / S32-AI-01 / TC-UC05-EXT2-04

1. **Reproduce.** In unlocked Pendulum Open Lab, choose 5 and then 20. Inspect the context for each stopped trial before and after confirmation.
2. **Expected.** Both contexts must use that row’s N. The recorded period must equal t/N.
3. **Observed.** Pending context reported 10 in both trials. Confirmed contexts kept 5 and 20. The defect is in the pending payload. No live provider reply is asserted.
4. **Check again.** Build pending context from each Open trial. Compare 5 and 20 before and after Confirm and on reload.

Evidence in the execution archive — expanded.json • CTX-5, CTX-20, COM-5 and COM-20.

### AI-LENGTH · Pasting 501 characters omits the prescribed length warning

**Medium · Interaction review · Suggested review by Huy / Linh**
TC-UC05-09

1. **Reproduce.** Open the assistant with an empty question. Paste 501 ordinary characters. Check the retained length, counter, warning and Send control.
2. **Expected.** The case specifies a red counter and a 500-character warning for over-length input.
3. **Observed.** The box kept 500 characters, with no specified warning. Empty Send remained disabled. The guard test expects truncation.
4. **Check again.** Decide between truncation and feedback at the 501st character. Check typing, paste, counter and send.

Evidence in the execution archive — ui.log • A01–A03. assistant-guards.spec.ts, AssistantPanel.tsx and TC-UC05-09.

### INTRO · Introduction pages omit required settings and procedures

**Medium · Content review · Suggested review by Huy / Bảo**
TC-UC03.1.1-01 / TC-UC03.2.1-01 / TC-UC03.x.1-INC1-01 / TC-UC03.x.1-INC1-02 / TC-UC03.x.1-INC1-03 / TC-UC03.x.1-INC2-01 / TC-UC03.x.1-INC2-03 / TC-UC03.x.1-INC2-04

1. **Reproduce.** Open each introduction in VI and EN. Compare the curriculum label, operating ranges, apparatus and procedure with both workspaces.
2. **Expected.** Give learners enough information to prepare both experiments before starting a trial.
3. **Observed.** Pendulum omits Chapter I, length and mass limits and the full count protocol. Ohm omits the supply range, X/Y ratings, explicit meter model and target sequence.
4. **Check again.** Check curriculum, limits, assumptions and manual procedure in both languages against the actual bench.

Evidence in the execution archive — replay.jsonl • intro and ohmIntro. See intro.png and ohmIntro.png. Eight cases share this content gap.

### LOCK-COPY · Pendulum lock message omits the six required trials

**Low · Copy review · Suggested review by Huy / Khôi**
TC-UC03.1.1-03

1. **Reproduce.** Open the Pendulum introduction without a prior pass. Inspect the disabled Open Lab option and its guidance.
2. **Expected.** The message should explain that all six Guided trials and a passing assessment are required.
3. **Observed.** The option was locked. The message referred to successful Guided completion without specifying six trials. The access guard worked.
4. **Check again.** Confirm whether the six-trial condition must appear in the disabled option. Keep the access guard intact.

Evidence in the execution archive — replay.jsonl • intro. See intro.png and the guard test in ui.log.

## Regression evidence

The Linux rerun used Chromium 143.0.7499.0 and Node 24.24.0 on the original checkout. It used controlled session fixtures to isolate assessment and storage. It does not establish human timing accuracy. The component rerun reproduced the original JSON output exactly, with 128 passing assertions and 23 failures out of 151. The browser accepted both the invalid and control angle pairs. After the 51st Open Lab record, reloading lost both sets of rows while retaining the unlock. The separate AI input check kept 500 characters out of a 501-character paste without warning.

The earlier browser run passed 36 of 38 checks. Both timeouts passed in isolated retries. Keep the retry results separate from the first run. The three interaction checks, five proxy checks with a simulated provider, 461 Vitest results and 48 backend results use separate counters.

### P24 on production

[Phúc’s evidence](https://physix.atlassian.net/browse/SCRUM-32?focusedCommentId=10405) covers [deployment 52144322519](https://github.com/khoixdd/CS300-PhysiX/actions/runs/52144322519) at `c185b8e07b79eaea6563304ddf07ccf5b3cc2164`. Two fresh authenticated Edge InPrivate tabs on Windows used the Vietnamese interface, keyboard and mouse automation and a real stopwatch. The browser was Edge 159.0.4402.78.

| Final pair | Assessment | Refresh and direct route | Result |
| --- | --- | --- | --- |
| 10° then 10° | 5/6 trials, 3/3 pairs, 4/4 conclusions | All six rows persisted. The guard kept Open Lab locked. | Pass |
| 10° then 5° | 6/6 trials, 3/3 pairs, 4/4 conclusions | All six rows persisted. Open Lab was accessible. | Pass |

SCRUM-32 attachment 10150 contains the submit, reload and route snapshots for each attempt. Attachment 10136 covers the local check. The ±0.25° angle allowance differs from the 5% period criterion. These two attempts do not cover all fractional boundaries or both signs. Review those boundaries and the disposition of P24 separately from the stored failures on 4bc5508.

### Automated evidence on c185b8e

[SCRUM-103 review request](https://physix.atlassian.net/browse/SCRUM-103?focusedCommentId=10377) and SCRUM-32 attachment 10143 supply the comparison with the earlier automated report v0.8.

| Level | Statements | Lines | Functions | Branches |
| --- | ---: | ---: | ---: | ---: |
| Unit, client and server | 2202/2393 (92.02%) | 2059/2183 (94.32%) | 311/337 (92.28%) | 1258/1444 (87.12%) |
| System, instrumented browser | 1643/1943 (84.56%) | 15152/17113 (88.54%) | 831/963 (86.29%) | 2323/3110 (74.69%) |

Both statement metrics clear 80% in the stated scopes. The system figures exclude server execution. Windows reports 455 unit passes, 41 system passes, one skipped placeholder and five proxy checks. CI and Windows runs overlap. The Windows unit export flagged a dirty checkout after generation. The separate file comparison matched all ten generated files to HEAD. No coverage percentage or suite count substitutes for a workbook verdict.

Keep the original AI-S5 timeout before the provider call and the passing simulated retry in the record. Verify real responses for F28 and F29, broader deployment checks for F43 and Help content on the release candidate. Confirm the scope and acceptance decision with Khôi.

## Earlier observations

Historical dispositions are carried forward separately. They do not add to the eight current groups.

| Reference | Observation | Recorded disposition |
| --- | --- | --- |
| W9-01 | Live provider unavailable | Open |
| DEF-01 | Secondary text contrast | Closed |
| SCI-97-01 | Ohm readings rounded before storage | Closed |
| SCI-97-02 | Ideal meter loaded the circuit | Closed |
| OBS-97-01 | Original Edge run failed to release the bob | Open |
| W10-01 | Open Lab previously fixed N at 10 | Open |
| DEF-02 | Unwired circuit previously produced a current | Closed |

## File integrity

The report follows the instructor’s two-sheet workbook. Use the first sheet for scope, individual case evidence and the candidate appendix in rows 346–369. Use the second for defect details. The following SHA-256 values identify the reviewed files.

| File | SHA-256 |
| --- | --- |
| PhysiX_Test_Report.xlsx | `e2d659829d7d89b16cf23ec359f566104af000992e4b538179b0eedf2a0ae7d3` |
| PhysiX_Test_Cases.xlsx | `7a34ef66f6ffe3fa36e23a0ce957254a0f1c5ca00feaf72a2c51aa711f612d84` |
| PhysiX_SCRUM-32_Execution_Evidence.zip | `528e9eaa549d1a7ecfb9f6d0934f7e829707e56750d291df9f5f68371908cb41` |

## Revision history

| Date | Version | Change | Owner |
| --- | --- | --- | --- |
| 28 Dec 2026 | 0.11 | Reconciled the 183 requested cases, grouped failures and recorded the independent production retest. Retained the earlier v0.10 record in the PA5 folder. | Võ Quốc Linh |
