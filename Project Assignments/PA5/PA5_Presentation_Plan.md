# PhysiX · PA5 presentation and release plan

**Group 04 · 23 December 2026 · v0.3 proposed by the PM for team review**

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

**Technical review before rehearsal.** Phúc checks the demo and backup against the candidate SHA under SCRUM-36. The [Sprint 5 review](PA5_Jira_Review_2026-12-15.md) distinguishes Huy’s `1171734` UI run from Phúc’s `ff6fa00` coverage run. Label both if cited. Do not present either as an integrated release result.

## Live demo and rehearsal

Before the clock starts, Phúc and Khôi verify Cloudflare Access for approved adult reviewers on the [protected demo](https://physix.physix.workers.dev). Check the deployed version against [10a89ee](https://github.com/khoixdd/CS300-PhysiX/commit/10a89ee). Rehearse sign-in and prepare a labelled recording in case access fails. Explain that the demo uses Gemini Helium and that the 18 December coverage numbers belong to 3d77aef.

1. Huy opens Guided Pendulum in a fresh tab on the chosen build. Use the first trial at 0.50 m, 100 g and 10°. Show the difference between release and starting the timer.
2. Count zero at the first left-to-right center crossing. The reverse crossing is half a cycle. Stop manually at the tenth return in the starting direction. Confirm the measurement and show the recorded row.
3. Bảo compares the measured period with elapsed time divided by ten. Explain operator error. Use a clearly labelled prepared session to show six-trial results if needed.
4. Linh asks what remains to be wired in Ohm and checks the answer against the actual switch and voltage. In Pendulum, show that the suggested length changes only after Apply. If the provider fails, identify built-in guidance and keep the lab running.
5. Khôi logs the SHA, browser, actual time for each speaker, demo outcome, question gaps and follow-up owners. Each speaker should answer independently about another teammate’s work. Retain a labelled backup recording of the same build.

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
