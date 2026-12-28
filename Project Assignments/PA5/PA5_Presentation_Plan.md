# PhysiX · PA5 presentation and release plan

**Group 04 · 28 December 2026 · v0.5 for rehearsal**

[PA5](PA5.pdf) schedules the presentation for **29 December at 13:00**. Allow 15 minutes for the team and up to 10 minutes for individual questions. This is a working outline. No rehearsal, delivery or release approval is recorded.

## Shared presentation draft

Use the [PDF and editable source](presentation/README.md), [full team script](presentation/talk-scripts/PhysiX_PA5_Full_Team_Script.md) and [runbook](presentation/presentation-runbook.md). Khôi has four minutes overall; all members have at least two. Total 15 minutes includes demo and handoffs. Rehearsal remains unrecorded.

## Proposed speaking order

| Time | Speaker | Slides | What to show |
| --- | --- | --- | --- |
| 00:00–03:00 | Khôi | 1–6 | Users, PA1–PA5 journey, MVP scope, teamwork and use cases. |
| 03:00–05:30 | Phúc | 7–8 | Architecture and the shared physics / recorded state. |
| 05:30–09:00 | Huy | 9–10 | Live Pendulum and Ohm workflows, with labelled prepared sessions for later results. |
| 09:00–11:00 | Bảo | 11–12 | Measurement methods and independent scientific references. |
| 11:00–14:00 | Linh | 13–16 | Live AI, test plan, automation and separate coverage. |
| 14:00–15:00 | Khôi | 17–18 | Quality requirements, delivered work and lessons. |
| Q&A only | All | 19–20 | Coverage definitions and requirement-to-test example. |

**Before rehearsal.** Phúc verifies demo access, deployment revision and backup under SCRUM-36. Use the [28 December execution report](../../docs/test/SCRUM-32_Execution_2026-12-28.md) for the later automation run. Keep the 264-case register and the 40/43 feature count on `4bc5508` separate from the P24 retests and coverage on `c185b8e`.

**Slide 15.** Use [v0.12](../../docs/test/SCRUM-32_Execution_v0.12.md) for 186 passed, 38 failed and 40 blocked. Recheck 59 of the 224 local verdicts on Windows. The 20 findings include requirement questions. Use `d741c5d` for the bilingual Help demo.

## Live demo and rehearsal

Before the clock starts, Phúc and Khôi verify Cloudflare Access for approved adult reviewers on the [protected demo](https://physix.physix.workers.dev). Check the deployed version against [c185b8e](https://github.com/khoixdd/CS300-PhysiX/commit/c185b8e). Label any prepared data or backup recording. Use the [demo sequence](presentation/presentation-runbook.md#live-demonstration) and the [individual scripts](presentation/talk-scripts/README.md).

1. Huy times ten cycles, keeps the first reading with Next trial, then shows a prepared six-trial session. For Ohm, repair a wire, close K, move to X, select 2 V and confirm a reading.
2. Bảo explains full cycles, meter placement, units and the scientific assumptions behind both examples.
3. Linh asks Gemini about the current measurement. If the service fails, demonstrate built-in guidance. Record the live outcome separately from the simulated tests.
4. Khôi logs the build, browser, speaker times, backup result, demo outcome and follow-up owners. Each member prepares to explain one teammate’s contribution.

## Proposed checkpoints

| Date | Owner and expected evidence |
| --- | --- |
| 15–20 Dec | Khôi confirms remaining scope and owner estimates. Huy and Bảo review the lab interactions. Phúc and Linh verify integration and choose a candidate with the team. |
| 21–23 Dec | Phúc reruns both coverage commands. Huy supplies feature mapping. Linh reconciles functional cases and defects. Bảo records scientific review. |
| 24–28 Dec | Khôi coordinates the deck, rehearsal, backup and individual Q&A. All owners verify their claims and screenshots against the candidate. |
| 29 Dec | Deliver presentation and record any remaining corrections. |
| 30–31 Dec | Khôi reconciles the [submission checklist](PhysiX_PA5_Submission_Checklist.md), verifies the latest documents and README, extracts PA5-Group04.zip to check contents and confirms instructor access if a Drive link is needed above 10 MB. Submit by 31 December. |

## Revision history

| Date | Version | Change |
| --- | --- | --- |
| 15/12/2026 | 0.1 | Drafted the talk, demo and handover schedule for team confirmation. |
| 20/12/2026 | 0.2 | Added the access check, assistant walkthrough and backup plan. |
| 23/12/2026 | 0.3 | Published 18 main slides, two Q&A references and rewritten shared scripts; aligned speaker timings. |
| 28/12/2026 | 0.4 | Updated the candidate, both live sequences, results and five speaking parts. |
| 28/12/2026 | 0.5 | Aligned slide 15, Linh’s scripts and the Help demo revision. |
