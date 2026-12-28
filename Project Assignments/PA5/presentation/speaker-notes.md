# PhysiX PA5 speaker notes
28 December 2026. Slides 1–18 take 15 minutes including the live demo.

## 01 · PhysiX
Khôi · 20 seconds
Introduce the five-person team and the two runnable experiments. This is the PA5 presentation draft, based on evidence available on 28 December. The scheduled presentation is 29 December.
Sources — CS300 · Final project presentation · 29 December 2026

## 02 · Users and product vision
Khôi · 35 seconds
Explain the educational task without claiming user interviews or measured learning outcomes. Teachers demonstrate through the same experiment UI.
Sources — Vision v2.6 · PA5 scope matrix

## 03 · Project journey · PA1–PA5
Khôi · 35 seconds
Use this slide to explain the full project lifecycle. The assignments produced connected artifacts. Vision describes why the product exists. Use cases describe observable behavior. Architecture assigns that behavior to components. Implementation realizes the design. Tests compare results with expectations. Revisions and Jira records let the team trace changes over time. Do not claim every step happened perfectly in sequence; integration continued while tests exposed problems.
Sources — PA1–PA5 course artifacts · repository revision histories

## 04 · MVP scope
Khôi · 30 seconds
Clarify that 17 library entries are not 17 runnable labs. Open Lab is bounded by supported apparatus. No separate teacher portal or account workflow is part of the MVP.
Sources — PA5 scope matrix · UC03.1, UC03.2, UC05

## 05 · Team roles and collaboration
Khôi · 25 seconds
Describe how the team handled P24. Linh recorded the failure, Phúc changed the check, and the team reviewed two retests. Khôi approved the 264-case scope. Release acceptance remains open.
Sources — Project Execution and Tracking v0.15, sections 5 and 6

## 06 · Use-case overview
Khôi · 35 seconds
This is a simplified use-case view of the implemented scope, not the full historical model. Explain that introduction, measurement, assessment and Open Lab are separate supporting units. Teacher uses the same UI. The PDF slice does not establish the full historical export use case.
Sources — PA5 scope matrix · Use-Case Specification v3.0

## 07 · Application architecture
Phúc · 90 seconds
Trace a student action through the browser, store and solver. Follow an AI question through the Cloudflare Worker. The server holds the provider key. The diagram refers to candidate c185b8e, and live verification is separate.
Sources — Software Architecture Document v2.7.1, release candidate c185b8e

## 08 · Physics and recorded data
Phúc · 60 seconds
Explain fixed timestep integration, bounded catch-up work and interpolation. The UI must not calculate a competing measurement. Circuit diagnosis has one authoritative topology check. AI cannot override validation. Design decision from PA3: separate domain physics from rendering. In a slow frame, fixed stepping and interpolation preserve a consistent model. Explain the layer dependency and how it improves testability.
Sources — AGENTS.md · pendulum stepping · circuitDiagnosis.ts

## 09 · Demo · Simple Pendulum
Huy · 100 seconds
Switch to the running app after a clean setup. Enter from the library, show objectives and open Guided. Set the first trial to 0.50 m and 100 g, Run, release at 10 degrees and time manually. Choose Next trial for the first reading. Explain that Confirm measurements appears on trial six. Use a clearly labelled pre-prepared completed session to show multi-trial graph, assessment and unlocked Open Lab within the time budget. Do not claim that loading a prepared session constitutes completing all six trials live. Show F5 recovery only if rehearsed within the limit.
Sources — SCRUM-104 local evidence · pendulum.png

## 10 · Demo · Ohm’s Law
Huy · 110 seconds
In the running Ohm lab, show one incomplete connection and the specific diagnosis, correct it, advance, close K and select 2 V at the measurement step. Read both instruments with units. Create the provisional row, show Confirm and Measure Again, then commit one row. Use a labelled prepared session to show the completed X/Y comparison and result graph. Demonstrate a supported Open Lab change if time permits. Explain that Confirm preserves a snapshot and repeat measurement does not erase previous rows.
Sources — SCRUM-104 local evidence · ohms-law.png

## 11 · Measurement methods
Bảo · 45 seconds
Explain both measurement procedures. Pendulum starts at the left-to-right equilibrium crossing counted as zero. Stop at the Nth same-direction return and calculate T=t/N. For Ohm, connect A in series and V across the conductor, then read paired U and I values. Convert mA to A before calculating resistance and avoid division by zero. U/I describes the measured ratio for the configured meter model; finite meter resistance and display rounding can affect it. Both diagrams are explanatory illustrations, not recorded data. Slide 12 explains how these procedures are checked against independent references.
Sources — Student guide · Pendulum manual timing · Ohm meter model and scientific validation

## 12 · Scientific validation
Bảo · 75 seconds
Explain the assumptions rather than promising one percent error for every model. Use absolute tolerance near zero. The scientific report records a precision correction and independent checks. Final review still needs to establish agreement on the candidate.
Sources — SCRUM-97 Final Scientific Validation Report

## 13 · Contextual AI assistant
Linh · 45 seconds
Show the actual AI panel in one lab and ask about the current incomplete wiring or required setting. Explain experiment, step and measurement context. For the prepared Pendulum suggestion, show 0.80 m remains unchanged until Apply sets 0.50 m. The 19 December local evidence confirms provider replies in both Guided labs and fallback after blocking the endpoint. Attribute the signed-in production check to Phúc. Rehearse the live question before presenting; if the service fails, demonstrate built-in recovery and explain the result.
Sources — SCRUM-104 local browser evidence · 19 December

## 14 · Test plan
Linh · 40 seconds
Explain normal, boundary and invalid inputs. Local case checks used Chromium on Linux. The team used Edge InPrivate on Windows for the two signed-in Pendulum checks. These checks do not establish compatibility for every lab. Test Plan v1.2 selects 264 cases. The workbook still needs the human tester names.
Sources — Master Test Plan v1.2 and Test Report v0.12, rows 18–20 and 353–357

## 15 · Test results
Linh · 40 seconds
Khôi approved 264 cases on SCRUM-32, comment 10413. Test Report v0.12, rows 346–351, separates 183 original IDs, 14 added cases and 67 shared checks on 4bc5508. Only Pass and Fail count as executed. Of 264 cases, 186 passed, 38 failed, 40 were blocked and none were marked Not Run. The 20 findings include questions about requirements. Recheck 59 of the 224 local verdicts on Windows 10 with Chrome (ENV-01). The separate feature map in Automated Testing Report v0.8 covers 40 of 43 features on 4bc5508, including failures. F28, F29 and F43 still need live AI and deployment checks. The 28 December automated runs on c185b8e overlap with the workbook. Never add the totals. The ten agents use npm run test:unit. The five simulated AI checks do not verify live Gemini.
Sources — PhysiX Test Report v0.12, 28 December 2026, and Automated Testing Report v0.8, 27 December 2026

## 16 · Code coverage
Linh · 55 seconds
Explain the 80% statement target. Unit tests reached 2,202 of 2,393 statements in selected application and backend code. System tests reached 1,643 of 1,943 browser statements. A test can reach a condition without catching a wrong decision. P24 failed on 4bc5508. On c185b8e, the signed-in retests kept Open Lab locked for 10° then 10° and unlocked it for 10° then 5°. Both sessions retained six readings after reload. See Test Report v0.12, rows 353–369, and SCRUM-104. Slide 19 explains the other metrics.
Sources — PhysiX Test Report v0.12, production retests and coverage on 28 December 2026, build c185b8e

## 17 · Quality requirements
Khôi · 35 seconds
These are examples of non-functional requirements, meaning the quality users expect while completing a task. Units and clear instructions support usability. Keeping confirmed trials supports reliability. The bilingual rule includes Khôi’s approved exception from Run until Stop in both Pendulum modes. Huy and Linh still need to verify the full state sequence on the selected version. The AI panel must also remain reachable by keyboard and must not cover the bench, as NFR-U8 requires. Approval of the requirement does not mean that every final acceptance test has passed. First-use and reference-machine performance evidence remain open.
Sources — Quality requirements in the Vision · language-lock decision approved on 20 December

## 18 · Results and lessons learned
Khôi · 25 seconds
Close with the repeated-angle defect. Khôi approved the test scope only. The Jira snapshot on 28 December shows SCRUM-104 and SCRUM-99 in Testing. Keep the open checks separate from the successful retest. Invite questions, then use slides 19 and 20 only if needed.
Sources — On 28 December 2026, SCRUM-104 and SCRUM-99 were both in Testing.

## 19 · Appendix · Coverage metrics
Linh · Q&A only
For an if statement, branch coverage asks whether tests exercised both the true and false outcome. Function coverage asks whether a function was called. Neither guarantees that all outputs were asserted correctly. Statement and line coverage can differ because a source line may contain multiple instructions. Both statement figures exceed the required 80 percent. The assignment requires the other metrics to be reported, without an extra 80 percent branch or function threshold. The counts, exclusions, instrumentation and tested version are recorded in the reports.
Sources — PhysiX Test Report v0.12, coverage on 28 December 2026, build c185b8e

## 20 · Q&A · From requirement to test
Khôi · Q&A only
This slide is a Q&A reference, used only if asked how the team applied software engineering theory. Start with the invariant that confirmed measurements cannot silently disappear. Explain how a use case becomes acceptance criteria, how separate pending and confirmed data support the design, and how Record / Confirm and retry implement it. A regression check compares the stored snapshots after a user action. Traceability connects the requirement, implementation and test evidence. This is an example of the review process, not a claim that every final review has been signed off. For change management, use the approved language lock: identify the conflict with NFR-U7, record the PO decision and update the affected documentation and regression criteria. Do not equate approval of a rule with completion of verification.
Sources — Recorded-trial invariant · PA5 scope matrix · workflow stores · browser regression evidence
