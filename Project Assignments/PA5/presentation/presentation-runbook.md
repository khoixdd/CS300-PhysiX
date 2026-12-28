# PA5 presentation runbook

## Timing

| Time | Speaker | Slides | Focus |
| --- | --- | --- | --- |
| 00:00–03:00 | Khôi | 1–6 | Position, PA1–PA5 evolution, scope, team and use cases |
| 03:00–05:30 | Phúc | 7–8 | Architecture, technology and physics state |
| 05:30–09:00 | Huy | 9–10 | Live Pendulum and Ohm workflow |
| 09:00–11:00 | Bảo | 11–12 | Cycle counting, equations and scientific validation |
| 11:00–14:00 | Linh | 13–16 | Live AI, test strategy, agents, results and coverage |
| 14:00–15:00 | Khôi | 17–18 | NFR decisions and lessons |
| Q&A only | All | 19–20 | Coverage definitions and a requirement-to-test example |

Each member has at least two minutes. Demo time is included in the 15-minute budget. Rehearse transitions and application switching.

## PA5 presentation coverage

The official brief requires a 15-minute presentation, up to 10 minutes of individual Q&A, and about 15–20 slides.

| Required topic | Slides |
| --- | --- |
| Problem, Vision positioning, users / market | 2–4 |
| Project management and team responsibilities | 3, 5, 18 |
| Requirements, use-case model, NFRs | 4, 6, 17 |
| Architecture and technologies | 7–8 |
| Environment, test plan, results, automation | 14–16, 19 |
| Key software scenario | 9–10 and live AI on 13 |

## Live demonstration

Before presenting, verify authorised access and the actual candidate SHA. Prepare clean and completed sessions in separate tabs. Completed data must be labelled as prepared. Keep the prior screenshot evidence separate from new execution.

Huy starts with a fresh Guided Pendulum tab. Set 0.50 m and 100 g. Select Run and release at 10°. Press T at the first left-to-right center crossing and count zero. Press T again at the tenth return in that direction. Select Next trial to keep the first row. Use a prepared session to explain Confirm measurements on trial six, the graph, conclusions and Open Lab.

For Ohm, start with K open. Show one missing wire and use the diagnosis to fix it. Advance, close K, advance to X and select 2 V. Read U and I with their units. Select Record trial, explain Measure again and choose Confirm. Compare X and Y at the same voltage using a labelled prepared session. Leave a measurement step ready for Linh.

Linh asks “What should I check before I record this reading?” She explains the contextual answer and shows the confirmation rule. Keep the existing local evidence of both Guided labs available. Explain fallback if the provider is unavailable. The screen images in the PDF support the talk, while the application provides the live demonstration.

## Evidence still to close

Khôi approved [264 PA5 cases](https://physix.atlassian.net/browse/SCRUM-32?focusedCommentId=10413). On 4bc5508, 224 had local verdicts (186 passed, 38 failed), 40 were blocked and none were marked Not Run. The 20 findings need review. Repeat 59 of the 224 under ENV-01. See [SCRUM-32 v0.12](../../../docs/test/SCRUM-32_Execution_v0.12.md). The [27 December feature map](../PhysiX_Automated_Testing_Report.md) counts 40 of 43 features exercised, including failures. The [28 December retest and coverage report](../../../docs/test/SCRUM-32_Execution_2026-12-28.md) records 455 unit passes and 41 browser passes on c185b8e. Keep the five simulated AI checks separate from live Gemini. In [SCRUM-32 v0.13](https://physix.atlassian.net/browse/SCRUM-32), Test Report rows 370–378 and Retest.csv record a separate Linux retest on d601e01. Both P24 angle checks passed. A reload after the 51st Open Lab save cleared six Guided and 51 Open rows while access remained. The QA notes survived, but the raw logs did not. Deployment confirmation and final acceptance remain open.

Use the prepared comparison tab for the demo. For questions, explain why 1.95 V should qualify for a 2 V target and why the assistant should use the selected cycle count even before confirmation. Both checks still failed locally. If the provider is unavailable, show the built-in guide.

The presentation content has been checked against the PA5 brief and PA1–PA5 documents. The source deck is a draft for rehearsal, not a new execution or final acceptance record.

## Purpose of the Q&A reference slides

Slides 19 and 20 are used only if the staff asks for technical detail. Slide 19 explains coverage definitions. Slide 20 traces one delivered behavior through requirements, state design, implementation and regression checks. The main presentation closes on slide 18 with product outcomes and the engineering process. The appendix is not a list of unfinished tasks.

## Timed run record for SCRUM-36

Khôi records the build, device, browser and actual time after rehearsal. Fill in observed outcomes only. Keep the two reference slides out of the 15 minutes.

| Check | Owner | Result to record |
| --- | --- | --- |
| Access and fallback | Phúc | Signed-in deployment, build ID and backup playback |
| Pendulum and Ohm | Huy | First saved trial, wiring recovery and confirmed row |
| Measurement explanation | Bảo | Two-minute slot and agreement with instrument units |
| Assistant | Linh | Actual provider response or observed fallback and step |
| Handoffs | Khôi | Times for all six speaking blocks, total and corrections |
