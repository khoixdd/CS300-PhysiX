# PhysiX PA5 speaker notes
Draft · evidence cut-off 20 December 2026 · 15 minutes for slides 1–18

## 01 · PhysiX
Khôi · 20 seconds
Introduce the five-person team and the two runnable experiments. This is the PA5 presentation draft, based on evidence available on 20 December. The scheduled presentation is 29 December.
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
Name each person’s responsibility using the table. Explain the workflow behind the tools. Khôi prioritizes the work and clarifies scope. Developers work on assigned Jira issues and share changes through Git branches and pull requests. Reviewers check the implementation and its test evidence before final acceptance. Weekly reports keep dependencies and risks visible. Use Phúc’s release handover and Linh’s test review as a dependency example. A professional workflow means clear responsibility, reviewable changes and evidence of results. Commit counts alone do not measure contribution.
Sources — Project Execution and Tracking v0.10 · Team roles

## 06 · Use-case overview
Khôi · 35 seconds
This is a simplified use-case view of the implemented scope, not the full historical model. Explain that introduction, measurement, assessment and Open Lab are separate supporting units. Teacher uses the same UI. The PDF slice does not establish the full historical export use case.
Sources — PA5 scope matrix · Use-Case Specification v3.0

## 07 · Application architecture
Phúc · 90 seconds
Explain the primary layered client–server style. Walk through one action from UI to Zustand coordination and the pure solver, then calculated state to the scene and recorded snapshot. AI travels through the custom backend to Gemini. Responses return through the adapter and state is revalidated before Apply. Cloudflare serves static assets and API. sessionStorage is browser-tab recovery, not an account database. Keys are server-side. The arrow diagram shows the main paths, not every import.
Sources — SAD v2.7.1 · implementation candidate 10a89ee · approved provider change

## 08 · Physics and recorded data
Phúc · 60 seconds
Explain fixed timestep integration, bounded catch-up work and interpolation. The UI must not calculate a competing measurement. Circuit diagnosis has one authoritative topology check. AI cannot override validation. Design decision from PA3: separate domain physics from rendering. In a slow frame, fixed stepping and interpolation preserve a consistent model. Explain the layer dependency and how it improves testability.
Sources — AGENTS.md · pendulum stepping · circuitDiagnosis.ts

## 09 · Demo · Simple Pendulum
Huy · 100 seconds
Switch to the running app after a clean setup. Enter from the library, show objectives and open Guided. Set the first trial to 0.50 m and 100 g, Run, release at 10 degrees and time manually. Demonstrate Record/Confirm and the resulting row. Use a clearly labelled pre-prepared completed session to show multi-trial graph, assessment and unlocked Open Lab within the time budget. Do not claim that loading a prepared session constitutes completing all six trials live. Show F5 recovery only if rehearsed within the limit.
Sources — SCRUM-104 local evidence · pendulum.png

## 10 · Demo · Ohm’s Law
Huy · 110 seconds
In the running Ohm lab, show one incomplete connection and the specific diagnosis, correct it, set the source and close K. Read both instruments with units. Create the provisional row, show Confirm and Measure Again, then commit one row. Use a labelled prepared session to show the completed X/Y comparison and result graph. Demonstrate a supported Open Lab change if time permits. Explain that Confirm preserves a snapshot and repeat measurement does not erase previous rows.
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
Our test plan starts with two questions. Are the calculations correct, and can a user complete the experiment? Unit tests check individual parts. Browser tests act like a user. We also try invalid values, retry, reload and AI failure. Our reports record the actual result, pass or fail, tester and date. The PA5 brief requires at least three cases per implemented use case and five automated scenarios per use case. The PA4 workbook contains 693 designed cases across a broader scope. Do not describe these as 693 completed tests. The functional execution totals still need Linh’s review. Environment details are Node 22.15.0, Edge and a local production build, with hosted checks reported separately.
Sources — Master Test Plan v1.1 · PA5(b)–(c) · System Test Report

## 15 · Automated test results
Linh · 40 seconds
PA5 calls the ten test programs testing agents. They generate cases from reviewed rules, execute assertions and produce a report through npm run test:unit. Cases include normal inputs, boundary values and errors. The recorded run on 3d77aef passed 441 unit tests. The repeated system run passed 41 browser tests and five separate tests with a simulated AI provider; one duplicate placeholder was skipped. A simulated provider makes the tests repeatable but cannot prove that Gemini works live. The proposed functional coverage is 41/43, or 95.35 percent. Linh still reviews the feature mapping and live AI coverage. Do not add overlapping backend regression totals to the unit total.
Sources — 18 December SCRUM-104 evidence · SCRUM-101 traceability

## 16 · Code coverage
Linh · 55 seconds
Statement coverage means the share of executable code instructions reached by tests. Unit coverage sums 2146 covered statements out of 2331 eligible statements across frontend logic and backend. System coverage is 1643 out of 1937 statements in the browser application only. These are different test levels and source boundaries, so report them separately. The dashed marker shows the PA5 target of 80 percent. The local unit runner excluded HTTP system tests. Measurements predate Gemini and do not certify the later release. Code coverage and functional coverage answer different questions. Functional coverage counts features exercised, while code coverage counts code reached. Appendix slide 19 explains line, function and branch coverage.
Sources — Measured on 18 December · version 3d77aef, before Gemini · repeat on the final version

## 17 · Quality requirements
Khôi · 35 seconds
These are examples of non-functional requirements, meaning the quality users expect while completing a task. Units and clear instructions support usability. Keeping confirmed trials supports reliability. The bilingual rule includes Khôi’s approved exception from Run until Stop in both Pendulum modes. Huy and Linh still need to verify the full state sequence on the selected version. The AI panel must also remain reachable by keyboard and must not cover the bench, as NFR-U8 requires. Approval of the requirement does not mean that every final acceptance test has passed. First-use and reference-machine performance evidence remain open.
Sources — Quality requirements in the Vision · language-lock decision approved on 20 December

## 18 · Results and lessons learned
Khôi · 25 seconds
Close with two connected outcomes: the application and the engineering process that produced it. Give a concrete example such as preserving a confirmed trial after retry. That behavior starts as a requirement, appears in the state design, is implemented in the app and is checked by tests. Explain the lesson from late integration without claiming a perfect process. Invite the staff to ask about any requirement, design choice, implementation or test. The 29 December talk must use the reviewed results available at that time; retain honest limitations until they are resolved.
Sources — PA5 tracking · SCRUM-104 In Review · SCRUM-99 In Progress

## 19 · Appendix · Coverage metrics
Linh · Q&A only
For an if statement, branch coverage asks whether tests exercised both the true and false outcome. Function coverage asks whether a function was called. Neither guarantees that all outputs were asserted correctly. Statement and line coverage can differ because a source line may contain multiple instructions. Both statement figures exceed the required 80 percent. The assignment requires the other metrics to be reported, without an extra 80 percent branch or function threshold. The counts, exclusions, instrumentation and tested version are recorded in the reports.
Sources — 18 December measurement · version 3d77aef · detailed counts in the testing report

## 20 · Q&A · From requirement to test
Khôi · Q&A only
This slide is a Q&A reference, used only if asked how the team applied software engineering theory. Start with the invariant that confirmed measurements cannot silently disappear. Explain how a use case becomes acceptance criteria, how separate pending and confirmed data support the design, and how Record / Confirm and retry implement it. A regression check compares the stored snapshots after a user action. Traceability connects the requirement, implementation and test evidence. This is an example of the review process, not a claim that every final review has been signed off. For change management, use the approved language lock: identify the conflict with NFR-U7, record the PO decision and update the affected documentation and regression criteria. Do not equate approval of a rule with completion of verification.
Sources — Recorded-trial invariant · PA5 scope matrix · workflow stores · browser regression evidence
