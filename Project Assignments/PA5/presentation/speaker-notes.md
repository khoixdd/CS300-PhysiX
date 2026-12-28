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
Trace a student action through the browser, store and solver. Follow an AI question through the Cloudflare Worker. The server holds the provider key. The diagram refers to candidate c185b8e, and live verification is separate. Session storage supports same-tab recovery. The d601e01 retest found a boundary failure after Open save 51. Avoid promising unlimited history.
Sources — Software Architecture Document v2.7.1, release candidate c185b8e

## 08 · Physics and recorded data
Phúc · 60 seconds
Explain fixed timestep integration, bounded catch-up work and interpolation. The UI must not calculate a competing measurement. Circuit diagnosis has one authoritative topology check. AI cannot override validation. Design decision from PA3: separate domain physics from rendering. In a slow frame, fixed stepping and interpolation preserve a consistent model. Explain the layer dependency and how it improves testability.
Sources — AGENTS.md · pendulum stepping · circuitDiagnosis.ts

## 09 · Demo · Simple Pendulum
Huy · 100 seconds
Switch to the running app after a clean setup. Enter from the library, show objectives and open Guided. Set the first trial to 0.50 m and 100 g, Run, release at 10 degrees and time manually. Choose Next trial for the first reading. Explain that Confirm measurements appears on trial six. Use a clearly labelled pre-prepared completed session to show multi-trial graph, assessment and unlocked Open Lab within the time budget. Do not claim that loading a prepared session constitutes completing all six trials live. Show F5 recovery only if rehearsed within the limit. Show that trials five and six use 10° and 5°. Identify the prepared tab. A classmate outside the team completed all six trials and unlocked Open Lab. See the SCRUM-35 walkthrough.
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
Explain the assumptions rather than promising one percent error for every model. Use absolute tolerance near zero. The scientific report records a precision correction and independent checks. Final review still needs to establish agreement on the candidate. The ideal 2 V example gives 100 mA for X and 20 mA for Y. The v0.13 local probes still rejected 1.95 V for a 2 V target. Distinguish the input check from meter loading.
Sources — SCRUM-97 Final Scientific Validation Report

## 13 · Contextual AI assistant
Linh · 45 seconds
Show the actual AI panel in one lab and ask about the current incomplete wiring or required setting. Explain experiment, step and measurement context. For the prepared Pendulum suggestion, show 0.80 m remains unchanged until Apply sets 0.50 m. The 19 December local evidence confirms provider replies in both Guided labs and fallback after blocking the endpoint. Attribute the signed-in production check to Phúc. Rehearse the live question before presenting; if the service fails, demonstrate built-in recovery and explain the result. For Open Lab, verify the selected cycle count before relying on advice. A local context check sent 10 for pending readings with 5 or 20 cycles. That checks the data we prepare, independently of the live service.
Sources — SCRUM-104 local browser evidence · 19 December

## 14 · Test plan
Linh · 40 seconds
Explain normal, boundary and invalid inputs. Local case checks used Chromium on Linux. The team used Edge InPrivate on Windows for the two signed-in Pendulum checks. These checks do not establish compatibility for every lab. Test Plan v1.2 selects 264 cases. The separate feature map on 4bc5508 covers 40 of 43 features. F28, F29 and F43 still need live or deployment checks. The local v0.13 checks use a different build from the signed-in P24 retests. See rows 353–358 and 370–378.
Sources — Master Test Plan v1.2, Automated Testing Report v0.8 and Test Report v0.13

## 15 · Test results
Linh · 40 seconds
Khôi approved the scope on SCRUM-32, comment 10413. Rows 346–351 separate 183 original cases, 14 additions and 67 shared checks. Pass and Fail count as executed. Of 224 results, 59 need a Windows recheck. The 20 findings include questions about requirements. Rows 370–378 and Retest.csv record local Linux checks on d601e01. Both P24 controls passed. At trial 51, six Guided and 51 Open readings disappeared after reload while access remained. The QA notes survived a session reset, but the raw logs did not. Confirm the behavior on the deployed candidate. Keep the separate component probes and automated runs out of the 264.
Sources — PhysiX Test Report v0.13, 28 December 2026. Original results on 4bc5508 and local retests on d601e01.

## 16 · Code coverage
Linh · 55 seconds
Explain the 80% statement target. Unit tests reached 2,202 of 2,393 statements in selected application and backend code. System tests reached 1,643 of 1,943 browser statements. A test can reach a condition without catching a wrong decision. P24 failed on 4bc5508. On c185b8e, the signed-in retests kept Open Lab locked for 10° then 10° and unlocked it for 10° then 5°. Both sessions retained six readings after reload. See Test Report v0.13, rows 353–369, and SCRUM-104. Slide 19 explains the other metrics. The later local retest on d601e01 found data loss after the 51st Open Lab save. These percentages belong to c185b8e.
Sources — PhysiX Test Report v0.13, production retests and coverage on 28 December 2026, build c185b8e

## 17 · Quality requirements
Khôi · 35 seconds
Language switching is locked from Run to Stop in both Pendulum modes. Verify that switching after Stop keeps the pending reading. For reliability, a normal retry and a long session exercise different paths. See Test Report v0.13, row 375.
Sources — PhysiX Vision, language decision of 20 December and Test Report v0.13, 28 December 2026

## 18 · Results and lessons learned
Khôi · 25 seconds
Return to the opening question about different measurements. Students need to compare their procedure and their saved results. Khôi approved the 264-case scope. Release acceptance remains open. Stop here for questions.
Sources — PhysiX Test Report v0.13, 28 December 2026. P24 and SESSION-51.

## 19 · Appendix · Coverage metrics
Linh · Q&A only
For an if statement, branch coverage asks whether tests exercised both the true and false outcome. Function coverage asks whether a function was called. Neither guarantees that all outputs were asserted correctly. Statement and line coverage can differ because a source line may contain multiple instructions. Both statement figures exceed the required 80 percent. The assignment requires the other metrics to be reported, without an extra 80 percent branch or function threshold. The counts, exclusions, instrumentation and tested version are recorded in the reports. The 40 of 43 feature count on 4bc5508 includes failed checks. On c185b8e the agents reported 455 unit passes. On d601e01 the team recorded 472 Vitest passes and 48 backend passes, plus 132 passing and 19 failing component probes. Keep those runs separate.
Sources — PhysiX Test Report v0.13, coverage on 28 December 2026, build c185b8e

## 20 · Q&A · From requirement to test
Khôi · Q&A only
For SESSION-51, start with six Guided readings and 49 prepared Open records. Save through the UI at 50 and 51. Check both tables and the unlock after each refresh. The local observation is in rows 375–378 and Retest.csv. A proposed repair would either preserve accepted data or explain the limit before saving. The team has not approved a new requirement.
Sources — PhysiX Test Report v0.13, local retest on d601e01, 28 December 2026
