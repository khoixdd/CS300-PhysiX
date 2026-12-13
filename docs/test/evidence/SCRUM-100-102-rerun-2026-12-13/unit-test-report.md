# PhysiX unit-test report (generated)

- Command: `npm run test:unit` · commit `ff6fa00f0cf28f28ce0d9c6c4e4d785dc13f98f1` (working tree had uncommitted changes)
- Environment: Node v22.15.0, win32 x64 · 2026-12-13T08:22:44.712Z
- Result: **401 passed, 0 failed, 0 skipped** of 401 cases (normal 81, boundary 105, error 79, unclassified 136)

## Agents

| Agent | Component | Generated | Executed | Passed | Failed |
| --- | --- | --- | --- | --- | --- |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | 39 | 39 | 39 | 0 |
| timestep-agent | `src/simulation-core/loop/FixedTimestepAccumulator.ts` | 19 | 19 | 19 | 0 |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | 72 | 72 | 72 | 0 |
| ohm-solver-agent | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | 28 | 28 | 28 | 0 |
| pendulum-model-agent | `src/experiments/simple-pendulum/pendulumModel.ts` | 17 | 17 | 17 | 0 |
| locale-agent | `src/content/localize.tsx + src/store/useLocaleStore.ts` | 23 | 23 | 23 | 0 |
| ai-adapter-agent | `src/services/aiAssistantService.ts` | 16 | 16 | 16 | 0 |
| backend-validation-agent | `physix-server/src/validation.js` | 30 | 30 | 30 | 0 |
| rate-limit-agent | `physix-server/src/rateLimit.js` | 12 | 12 | 12 | 0 |
| pii-agent | `physix-server/src/pii.js` | 9 | 9 | 9 | 0 |
| existing-suite | hand-written scientific and API suites | — | 136 | 136 | 0 |

## Unit coverage

| Scope | Statements | Branches | Functions | Lines |
| --- | --- | --- | --- | --- |
| frontend | 89.39% (1205/1348) | 85.99% (829/964) | 91.76% (245/267) | 92.96% (1071/1152) |
| backend | 89.36% (546/611) | 87.5% (196/224) | 95.12% (39/41) | 89.36% (546/611) |
| combined | 89.38% (1751/1959) | 86.28% (1025/1188) | 92.21% (284/308) | 91.72% (1617/1763) |

## Cases

| Agent | Component | Case | Kind | Result |
| --- | --- | --- | --- | --- |
| existing-suite | `src/simulation-core/solvers/electrical/circuitDiagnosis.ts + src/features/ohms-law-workspace/ohmsLawCopy.ts (wiring feedback)` | accepts the standard diagram | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/electrical/circuitDiagnosis.ts + src/features/ohms-law-workspace/ohmsLawCopy.ts (wiring feedback)` | accepts the ammeter after the conductor (series order does not matter) | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/electrical/circuitDiagnosis.ts + src/features/ohms-law-workspace/ohmsLawCopy.ts (wiring feedback)` | accepts the switch on the negative side of the loop | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/electrical/circuitDiagnosis.ts + src/features/ohms-law-workspace/ohmsLawCopy.ts (wiring feedback)` | source terminals joined | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/electrical/circuitDiagnosis.ts + src/features/ohms-law-workspace/ohmsLawCopy.ts (wiring feedback)` | ammeter straight across the source | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/electrical/circuitDiagnosis.ts + src/features/ohms-law-workspace/ohmsLawCopy.ts (wiring feedback)` | jumper across the conductor | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/electrical/circuitDiagnosis.ts + src/features/ohms-law-workspace/ohmsLawCopy.ts (wiring feedback)` | jumper across the ammeter | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/electrical/circuitDiagnosis.ts + src/features/ohms-law-workspace/ohmsLawCopy.ts (wiring feedback)` | jumper across switch K | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/electrical/circuitDiagnosis.ts + src/features/ohms-law-workspace/ohmsLawCopy.ts (wiring feedback)` | ammeter across the conductor | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/electrical/circuitDiagnosis.ts + src/features/ohms-law-workspace/ohmsLawCopy.ts (wiring feedback)` | voltmeter in the loop instead of the ammeter | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/electrical/circuitDiagnosis.ts + src/features/ohms-law-workspace/ohmsLawCopy.ts (wiring feedback)` | ammeter − terminal left free | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/electrical/circuitDiagnosis.ts + src/features/ohms-law-workspace/ohmsLawCopy.ts (wiring feedback)` | ammeter missing from a closed loop | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/electrical/circuitDiagnosis.ts + src/features/ohms-law-workspace/ohmsLawCopy.ts (wiring feedback)` | switch missing from a closed loop | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/electrical/circuitDiagnosis.ts + src/features/ohms-law-workspace/ohmsLawCopy.ts (wiring feedback)` | ammeter connected backwards | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/electrical/circuitDiagnosis.ts + src/features/ohms-law-workspace/ohmsLawCopy.ts (wiring feedback)` | source leads swapped (both meters backwards) | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/electrical/circuitDiagnosis.ts + src/features/ohms-law-workspace/ohmsLawCopy.ts (wiring feedback)` | voltmeter not wired | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/electrical/circuitDiagnosis.ts + src/features/ohms-law-workspace/ohmsLawCopy.ts (wiring feedback)` | voltmeter across the ammeter | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/electrical/circuitDiagnosis.ts + src/features/ohms-law-workspace/ohmsLawCopy.ts (wiring feedback)` | voltmeter across the source | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/electrical/circuitDiagnosis.ts + src/features/ohms-law-workspace/ohmsLawCopy.ts (wiring feedback)` | voltmeter connected backwards | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/electrical/circuitDiagnosis.ts + src/features/ohms-law-workspace/ohmsLawCopy.ts (wiring feedback)` | lists every free loop terminal, starting where current stops | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/electrical/circuitDiagnosis.ts + src/features/ohms-law-workspace/ohmsLawCopy.ts (wiring feedback)` | reports the empty bench as unconnected terminals, starting at the source + | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/electrical/circuitDiagnosis.ts + src/features/ohms-law-workspace/ohmsLawCopy.ts (wiring feedback)` | a backwards ammeter reads a negative current with K closed | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/electrical/circuitDiagnosis.ts + src/features/ohms-law-workspace/ohmsLawCopy.ts (wiring feedback)` | an ammeter across the conductor trips the breaker with K closed | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/electrical/circuitDiagnosis.ts + src/features/ohms-law-workspace/ohmsLawCopy.ts (wiring feedback)` | refusing K on a backwards ammeter explains the exact fix | unclassified | passed |
| existing-suite | `src/experiments/ohms-law + src/store/useOhmsLawStore.ts` | cannot skip a step: Next is refused until the step is complete | unclassified | passed |
| existing-suite | `src/experiments/ohms-law + src/store/useOhmsLawStore.ts` | step 1 also requires the source at 0 V | unclassified | passed |
| existing-suite | `src/experiments/ohms-law + src/store/useOhmsLawStore.ts` | keeps switch K open in steps 1, 4 and 6 even for a valid circuit | unclassified | passed |
| existing-suite | `src/experiments/ohms-law + src/store/useOhmsLawStore.ts` | refuses to close K with voltmeter missing | unclassified | passed |
| existing-suite | `src/experiments/ohms-law + src/store/useOhmsLawStore.ts` | refuses to close K with voltmeter reversed | unclassified | passed |
| existing-suite | `src/experiments/ohms-law + src/store/useOhmsLawStore.ts` | refuses to close K with jumper across the conductor | unclassified | passed |
| existing-suite | `src/experiments/ohms-law + src/store/useOhmsLawStore.ts` | refuses to close K with ammeter left out of the loop | unclassified | passed |
| existing-suite | `src/experiments/ohms-law + src/store/useOhmsLawStore.ts` | records only the next planned setting, in order, five per conductor | unclassified | passed |
| existing-suite | `src/experiments/ohms-law + src/store/useOhmsLawStore.ts` | stores exactly the solver readings at the moment of recording | unclassified | passed |
| existing-suite | `src/experiments/ohms-law + src/store/useOhmsLawStore.ts` | refuses recording outside steps 3 and 5 | unclassified | passed |
| existing-suite | `src/experiments/ohms-law + src/store/useOhmsLawStore.ts` | changes conductor only with K open, 0 V and in step 4 | unclassified | passed |
| existing-suite | `src/experiments/ohms-law + src/store/useOhmsLawStore.ts` | refuses rewiring while K is closed | unclassified | passed |
| existing-suite | `src/experiments/ohms-law + src/store/useOhmsLawStore.ts` | Record creates a provisional row that counts only after Confirm | unclassified | passed |
| existing-suite | `src/experiments/ohms-law + src/store/useOhmsLawStore.ts` | Measure again discards only the provisional row and keeps confirmed rows | unclassified | passed |
| existing-suite | `src/experiments/ohms-law + src/store/useOhmsLawStore.ts` | locks the source, conductor, switch, wiring, meters and Next step while provisional (AF8) | unclassified | passed |
| existing-suite | `src/experiments/ohms-law + src/store/useOhmsLawStore.ts` | step 6 completes only after K is opened | unclassified | passed |
| existing-suite | `src/experiments/ohms-law + src/store/useOhmsLawStore.ts` | restart returns to step 1 with an unwired bench and no rows | unclassified | passed |
| existing-suite | `src/experiments/ohms-law + src/store/useOhmsLawStore.ts` | U/I is undefined at I = 0 and never 0 Ω | unclassified | passed |
| existing-suite | `src/experiments/ohms-law + src/store/useOhmsLawStore.ts` | fits R through the origin as ΣUI/ΣI² | unclassified | passed |
| existing-suite | `src/experiments/ohms-law + src/store/useOhmsLawStore.ts` | passes ideal series and the realistic-meter readings within 5% | unclassified | passed |
| existing-suite | `src/experiments/ohms-law + src/store/useOhmsLawStore.ts` | fails a series 6% away from the nominal resistance and an incomplete series | unclassified | passed |
| existing-suite | `src/experiments/ohms-law + src/store/useOhmsLawStore.ts` | requires every conclusion and the correct key | unclassified | passed |
| existing-suite | `src/experiments/ohms-law + src/store/useOhmsLawStore.ts` | never invents a pass for missing work | unclassified | passed |
| existing-suite | `src/experiments/ohms-law + src/store/useOhmsLawStore.ts` | unlocks only Ohm Open Lab after a passing assessment and freezes the readings | unclassified | passed |
| existing-suite | `src/experiments/ohms-law + src/store/useOhmsLawStore.ts` | lets incorrect conclusions be reviewed and resubmitted without unlocking | unclassified | passed |
| existing-suite | `src/experiments/ohms-law + src/store/useOhmsLawStore.ts` | restores confirmed rows and progress after a reload, but not a provisional reading | unclassified | passed |
| existing-suite | `src/experiments/ohms-law + src/store/useOhmsLawStore.ts` | restores the conclusion answers and a failed submission for resubmission | unclassified | passed |
| existing-suite | `src/experiments/ohms-law + src/store/useOhmsLawStore.ts` | keeps a passed attempt frozen after a reload | unclassified | passed |
| existing-suite | `src/experiments/ohms-law + src/store/useOhmsLawStore.ts` | restart clears only the Guided attempt; Open Lab rows and the unlock stay | unclassified | passed |
| existing-suite | `src/experiments/ohms-law + src/store/useOhmsLawStore.ts` | closing the tab (cleared storage) starts a fresh attempt | unclassified | passed |
| existing-suite | `src/experiments/ohms-law + src/store/useOhmsLawStore.ts` | rejects tampered or inconsistent stored data instead of inventing progress | unclassified | passed |
| existing-suite | `src/experiments/ohms-law + src/store/useOhmsLawStore.ts` | rejects a stored pass that the recomputed assessment does not support | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | Standard Valid Circuit — Conductor X (20 Ω) › ideal meters: U = 6.0 V => I = 0.300 A (300 mA), R = 20.0 Ω exactly | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | Standard Valid Circuit — Conductor X (20 Ω) › realistic meters: R_A = 0.05 Ω, R_V = 10 MΩ => slight burden voltage and current | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | Standard Valid Circuit — Conductor X (20 Ω) › 5-point voltage sweep (2V, 4V, 6V, 8V, 10V) exhibits strict linearity | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | Standard Valid Circuit — Conductor Y (100 Ω) › ideal meters: U = 10.0 V => I = 0.100 A (100 mA), R = 100.0 Ω | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | Standard Valid Circuit — Conductor Y (100 Ω) › comparing Conductor X (20 Ω) vs Y (100 Ω) under same voltage gives ratio I_X / I_Y = 5.0 | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | Switch and Circuit States › switch open results in I = 0 and U = 0 | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | Fault and Error Detection › detects direct short circuit between power supply terminals | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | Fault and Error Detection › detects short circuit through ammeter without resistor | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | Fault and Error Detection › detects voltmeter connected in series (high resistance drops current to ~0) | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | Fault and Error Detection › detects incomplete wiring when wires are missing | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | Fault and Error Detection › detects reversed polarity on voltmeter and returns negative voltage reading | unclassified | passed |
| existing-suite | `src/experiments/simple-pendulum/pendulumGuidedSteps.ts + src/store/useWorksheetStore.ts + src/services/pdfReportService.ts` | requires complete observations and explicit conclusion answers | unclassified | passed |
| existing-suite | `src/experiments/simple-pendulum/pendulumGuidedSteps.ts + src/store/useWorksheetStore.ts + src/services/pdfReportService.ts` | checks each pair independently even when every individual deviation passes | unclassified | passed |
| existing-suite | `src/experiments/simple-pendulum/pendulumGuidedSteps.ts + src/store/useWorksheetStore.ts + src/services/pdfReportService.ts` | fails if conclusion length.sqrt is wrong | unclassified | passed |
| existing-suite | `src/experiments/simple-pendulum/pendulumGuidedSteps.ts + src/store/useWorksheetStore.ts + src/services/pdfReportService.ts` | fails if conclusion mass.independent is wrong | unclassified | passed |
| existing-suite | `src/experiments/simple-pendulum/pendulumGuidedSteps.ts + src/store/useWorksheetStore.ts + src/services/pdfReportService.ts` | fails if conclusion angle.small is wrong | unclassified | passed |
| existing-suite | `src/experiments/simple-pendulum/pendulumGuidedSteps.ts + src/store/useWorksheetStore.ts + src/services/pdfReportService.ts` | fails if conclusion formula is wrong | unclassified | passed |
| existing-suite | `src/experiments/simple-pendulum/pendulumGuidedSteps.ts + src/store/useWorksheetStore.ts + src/services/pdfReportService.ts` | does not start the clock on release; confirms only the manually timed interval | unclassified | passed |
| existing-suite | `src/experiments/simple-pendulum/pendulumGuidedSteps.ts + src/store/useWorksheetStore.ts + src/services/pdfReportService.ts` | only unlocks after success; restart keeps unlock and separate Open records | unclassified | passed |
| existing-suite | `src/experiments/simple-pendulum/pendulumGuidedSteps.ts + src/store/useWorksheetStore.ts + src/services/pdfReportService.ts` | rejects unsupported or incomplete trial plans | unclassified | passed |
| existing-suite | `src/experiments/simple-pendulum/pendulumGuidedSteps.ts + src/store/useWorksheetStore.ts + src/services/pdfReportService.ts` | writes a complete PDF with selected measurements and attempt-level assessment | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/ode/rk4Solver.ts + src/experiments/simple-pendulum (solver, analysis)` | K(0) = π/2 and T(θ₀→0) equals the small-angle period | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/ode/rk4Solver.ts + src/experiments/simple-pendulum (solver, analysis)` | small-angle period for l = 1.00 m, g = 9.8 m/s² is 2.0071 s (hand value) | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/ode/rk4Solver.ts + src/experiments/simple-pendulum (solver, analysis)` | l = 0.2 m, θ₀ = 1°: matches exact period within 0.01 % and 2π√(l/g) within 1 % | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/ode/rk4Solver.ts + src/experiments/simple-pendulum (solver, analysis)` | l = 0.2 m, θ₀ = 5°: matches exact period within 0.01 % and 2π√(l/g) within 1 % | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/ode/rk4Solver.ts + src/experiments/simple-pendulum (solver, analysis)` | l = 0.2 m, θ₀ = 10°: matches exact period within 0.01 % and 2π√(l/g) within 1 % | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/ode/rk4Solver.ts + src/experiments/simple-pendulum (solver, analysis)` | l = 0.5 m, θ₀ = 1°: matches exact period within 0.01 % and 2π√(l/g) within 1 % | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/ode/rk4Solver.ts + src/experiments/simple-pendulum (solver, analysis)` | l = 0.5 m, θ₀ = 5°: matches exact period within 0.01 % and 2π√(l/g) within 1 % | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/ode/rk4Solver.ts + src/experiments/simple-pendulum (solver, analysis)` | l = 0.5 m, θ₀ = 10°: matches exact period within 0.01 % and 2π√(l/g) within 1 % | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/ode/rk4Solver.ts + src/experiments/simple-pendulum (solver, analysis)` | l = 0.8 m, θ₀ = 1°: matches exact period within 0.01 % and 2π√(l/g) within 1 % | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/ode/rk4Solver.ts + src/experiments/simple-pendulum (solver, analysis)` | l = 0.8 m, θ₀ = 5°: matches exact period within 0.01 % and 2π√(l/g) within 1 % | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/ode/rk4Solver.ts + src/experiments/simple-pendulum (solver, analysis)` | l = 0.8 m, θ₀ = 10°: matches exact period within 0.01 % and 2π√(l/g) within 1 % | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/ode/rk4Solver.ts + src/experiments/simple-pendulum (solver, analysis)` | l = 1 m, θ₀ = 1°: matches exact period within 0.01 % and 2π√(l/g) within 1 % | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/ode/rk4Solver.ts + src/experiments/simple-pendulum (solver, analysis)` | l = 1 m, θ₀ = 5°: matches exact period within 0.01 % and 2π√(l/g) within 1 % | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/ode/rk4Solver.ts + src/experiments/simple-pendulum (solver, analysis)` | l = 1 m, θ₀ = 10°: matches exact period within 0.01 % and 2π√(l/g) within 1 % | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/ode/rk4Solver.ts + src/experiments/simple-pendulum (solver, analysis)` | l = 1.5 m, θ₀ = 1°: matches exact period within 0.01 % and 2π√(l/g) within 1 % | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/ode/rk4Solver.ts + src/experiments/simple-pendulum (solver, analysis)` | l = 1.5 m, θ₀ = 5°: matches exact period within 0.01 % and 2π√(l/g) within 1 % | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/ode/rk4Solver.ts + src/experiments/simple-pendulum (solver, analysis)` | l = 1.5 m, θ₀ = 10°: matches exact period within 0.01 % and 2π√(l/g) within 1 % | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/ode/rk4Solver.ts + src/experiments/simple-pendulum (solver, analysis)` | the period is slightly longer at 10° than at 5° (non-linear model) | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/ode/rk4Solver.ts + src/experiments/simple-pendulum (solver, analysis)` | caps catch-up after a long pause at 0.25 s of simulation time | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/ode/rk4Solver.ts + src/experiments/simple-pendulum (solver, analysis)` | conserves energy to 1e-8 relative over 60 s at θ₀ = 10° | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/ode/rk4Solver.ts + src/experiments/simple-pendulum (solver, analysis)` | gives bit-identical states for the same step count, whatever the frame rate | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/ode/rk4Solver.ts + src/experiments/simple-pendulum (solver, analysis)` | accepts the bounds and rejects values outside or non-numeric | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/ode/rk4Solver.ts + src/experiments/simple-pendulum (solver, analysis)` | clamps drag to 10°, refuses release below 1°, and ignores timer input before release | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/ode/rk4Solver.ts + src/experiments/simple-pendulum (solver, analysis)` | locks parameters during a run and freezes motion and stopwatch on Stop | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/ode/rk4Solver.ts + src/experiments/simple-pendulum (solver, analysis)` | passes ideal timings and uses √2 as the required ratio for trials 1–2 | unclassified | passed |
| existing-suite | `src/simulation-core/solvers/ode/rk4Solver.ts + src/experiments/simple-pendulum (solver, analysis)` | fails a pair check even when each trial is individually within 5 % | unclassified | passed |
| existing-suite | `src/experiments/simple-pendulum/pendulumSession.ts + src/store/useWorksheetStore.ts` | accepts confirmed Guided records that follow the plan | unclassified | passed |
| existing-suite | `src/experiments/simple-pendulum/pendulumSession.ts + src/store/useWorksheetStore.ts` | rejects an unknown version as a whole | unclassified | passed |
| existing-suite | `src/experiments/simple-pendulum/pendulumSession.ts + src/store/useWorksheetStore.ts` | rejects a record off the Guided plan as a whole | unclassified | passed |
| existing-suite | `src/experiments/simple-pendulum/pendulumSession.ts + src/store/useWorksheetStore.ts` | rejects records out of order as a whole | unclassified | passed |
| existing-suite | `src/experiments/simple-pendulum/pendulumSession.ts + src/store/useWorksheetStore.ts` | rejects a length outside 0.20–1.50 m as a whole | unclassified | passed |
| existing-suite | `src/experiments/simple-pendulum/pendulumSession.ts + src/store/useWorksheetStore.ts` | rejects a release angle above 10° as a whole | unclassified | passed |
| existing-suite | `src/experiments/simple-pendulum/pendulumSession.ts + src/store/useWorksheetStore.ts` | rejects a zero stopwatch interval as a whole | unclassified | passed |
| existing-suite | `src/experiments/simple-pendulum/pendulumSession.ts + src/store/useWorksheetStore.ts` | rejects a non-numeric field as a whole | unclassified | passed |
| existing-suite | `src/experiments/simple-pendulum/pendulumSession.ts + src/store/useWorksheetStore.ts` | rejects more than six Guided records as a whole | unclassified | passed |
| existing-suite | `src/experiments/simple-pendulum/pendulumSession.ts + src/store/useWorksheetStore.ts` | rejects submitted with fewer than six trials as a whole | unclassified | passed |
| existing-suite | `src/experiments/simple-pendulum/pendulumSession.ts + src/store/useWorksheetStore.ts` | rejects an oversized answer as a whole | unclassified | passed |
| existing-suite | `src/experiments/simple-pendulum/pendulumSession.ts + src/store/useWorksheetStore.ts` | accepts a release on either side of the vertical (\|θ₀\| within 1°–10°) | unclassified | passed |
| existing-suite | `src/experiments/simple-pendulum/pendulumSession.ts + src/store/useWorksheetStore.ts` | restores confirmed trials after a reload but never a provisional reading | unclassified | passed |
| existing-suite | `src/experiments/simple-pendulum/pendulumSession.ts + src/store/useWorksheetStore.ts` | restart clears the stored attempt | unclassified | passed |
| existing-suite | `src/experiments/simple-pendulum/pendulumSession.ts + src/store/useWorksheetStore.ts` | recomputes a submitted assessment instead of trusting it | unclassified | passed |
| existing-suite | `src/experiments/simple-pendulum/pendulumSession.ts + src/store/useWorksheetStore.ts` | discards a passing session whose Open Lab unlock is missing, and Open Lab rows without an unlock | unclassified | passed |
| existing-suite | `src/experiments/simple-pendulum/pendulumSession.ts + src/store/useWorksheetStore.ts` | ignores a malformed stored value | unclassified | passed |
| ai-adapter-agent | `src/services/aiAssistantService.ts` | [normal] a provider answer is passed through | normal | passed |
| ai-adapter-agent | `src/services/aiAssistantService.ts` | [normal] a built-in answer from the backend keeps its degraded flag | normal | passed |
| ai-adapter-agent | `src/services/aiAssistantService.ts` | [boundary] an unknown source is reported as built-in | boundary | passed |
| ai-adapter-agent | `src/services/aiAssistantService.ts` | [boundary] an answer longer than 2000 characters is cut to 2000 | boundary | passed |
| ai-adapter-agent | `src/services/aiAssistantService.ts` | [error] HTTP 429 falls back to built-in guidance | error | passed |
| ai-adapter-agent | `src/services/aiAssistantService.ts` | [error] HTTP 500 falls back to built-in guidance | error | passed |
| ai-adapter-agent | `src/services/aiAssistantService.ts` | [error] an empty answer falls back to built-in guidance | error | passed |
| ai-adapter-agent | `src/services/aiAssistantService.ts` | [error] malformed JSON falls back to built-in guidance | error | passed |
| ai-adapter-agent | `src/services/aiAssistantService.ts` | [error] a network failure falls back to built-in guidance | error | passed |
| ai-adapter-agent | `src/services/aiAssistantService.ts` | [boundary] a 500-character question is sent | boundary | passed |
| ai-adapter-agent | `src/services/aiAssistantService.ts` | [boundary] a 501-character question stays local | boundary | passed |
| ai-adapter-agent | `src/services/aiAssistantService.ts` | [boundary] a context of exactly 16 384 bytes is sent | boundary | passed |
| ai-adapter-agent | `src/services/aiAssistantService.ts` | [boundary] a context of 16 385 bytes stays local | boundary | passed |
| ai-adapter-agent | `src/services/aiAssistantService.ts` | [normal] a stored report returns its id | normal | passed |
| ai-adapter-agent | `src/services/aiAssistantService.ts` | [error] a refused report returns null | error | passed |
| ai-adapter-agent | `src/services/aiAssistantService.ts` | [error] a network failure returns null | error | passed |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | [normal] LENGTH_BOUND midpoint is accepted | normal | passed |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | [boundary] LENGTH_BOUND exact min is accepted | boundary | passed |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | [boundary] LENGTH_BOUND exact max is accepted | boundary | passed |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | [boundary] LENGTH_BOUND min minus rounding noise (1e-12 relative) is accepted | boundary | passed |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | [boundary] LENGTH_BOUND max plus rounding noise (1e-12 relative) is accepted | boundary | passed |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | [error] LENGTH_BOUND just below min (1e-6 relative) is BELOW_MIN | error | passed |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | [error] LENGTH_BOUND just above max (1e-6 relative) is ABOVE_MAX | error | passed |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | [error] LENGTH_BOUND NaN is NOT_A_NUMBER | error | passed |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | [error] LENGTH_BOUND Infinity is NOT_A_NUMBER | error | passed |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | [error] LENGTH_BOUND -Infinity is NOT_A_NUMBER | error | passed |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | [normal] MASS_BOUND midpoint is accepted | normal | passed |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | [boundary] MASS_BOUND exact min is accepted | boundary | passed |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | [boundary] MASS_BOUND exact max is accepted | boundary | passed |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | [boundary] MASS_BOUND min minus rounding noise (1e-12 relative) is accepted | boundary | passed |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | [boundary] MASS_BOUND max plus rounding noise (1e-12 relative) is accepted | boundary | passed |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | [error] MASS_BOUND just below min (1e-6 relative) is BELOW_MIN | error | passed |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | [error] MASS_BOUND just above max (1e-6 relative) is ABOVE_MAX | error | passed |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | [error] MASS_BOUND NaN is NOT_A_NUMBER | error | passed |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | [error] MASS_BOUND Infinity is NOT_A_NUMBER | error | passed |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | [error] MASS_BOUND -Infinity is NOT_A_NUMBER | error | passed |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | [normal] RELEASE_ANGLE_BOUND midpoint is accepted | normal | passed |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | [boundary] RELEASE_ANGLE_BOUND exact min is accepted | boundary | passed |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | [boundary] RELEASE_ANGLE_BOUND exact max is accepted | boundary | passed |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | [boundary] RELEASE_ANGLE_BOUND min minus rounding noise (1e-12 relative) is accepted | boundary | passed |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | [boundary] RELEASE_ANGLE_BOUND max plus rounding noise (1e-12 relative) is accepted | boundary | passed |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | [error] RELEASE_ANGLE_BOUND just below min (1e-6 relative) is BELOW_MIN | error | passed |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | [error] RELEASE_ANGLE_BOUND just above max (1e-6 relative) is ABOVE_MAX | error | passed |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | [error] RELEASE_ANGLE_BOUND NaN is NOT_A_NUMBER | error | passed |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | [error] RELEASE_ANGLE_BOUND Infinity is NOT_A_NUMBER | error | passed |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | [error] RELEASE_ANGLE_BOUND -Infinity is NOT_A_NUMBER | error | passed |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | [normal] validateAgainstBounds collects every issue (length ok, mass ok) | normal | passed |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | [error] validateAgainstBounds collects every issue (length ok, mass bad) | error | passed |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | [error] validateAgainstBounds collects every issue (length bad, mass ok) | error | passed |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | [error] validateAgainstBounds collects every issue (length bad, mass bad) | error | passed |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | [normal] clampToBound keeps an inside value | normal | passed |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | [boundary] clampToBound raises a low value to min | boundary | passed |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | [boundary] clampToBound lowers a high value to max | boundary | passed |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | [error] clampToBound returns the fallback for NaN | error | passed |
| bounds-agent | `src/simulation-core/validation/parameterBounds.ts` | [error] clampToBound returns the fallback for Infinity | error | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] setup: match=true valid=true reading=0s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] setup: match=true valid=true reading=0.01s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [normal] setup: match=true valid=true reading=18.94s | normal | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] setup: match=true valid=false reading=0s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] setup: match=true valid=false reading=0.01s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [error] setup: match=true valid=false reading=18.94s | error | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] setup: match=false valid=true reading=0s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] setup: match=false valid=true reading=0.01s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [error] setup: match=false valid=true reading=18.94s | error | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] setup: match=false valid=false reading=0s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] setup: match=false valid=false reading=0.01s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [error] setup: match=false valid=false reading=18.94s | error | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] armed: match=true valid=true reading=0s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] armed: match=true valid=true reading=0.01s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [normal] armed: match=true valid=true reading=18.94s | normal | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] armed: match=true valid=false reading=0s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] armed: match=true valid=false reading=0.01s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [error] armed: match=true valid=false reading=18.94s | error | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] armed: match=false valid=true reading=0s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] armed: match=false valid=true reading=0.01s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [error] armed: match=false valid=true reading=18.94s | error | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] armed: match=false valid=false reading=0s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] armed: match=false valid=false reading=0.01s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [error] armed: match=false valid=false reading=18.94s | error | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] released: match=true valid=true reading=0s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] released: match=true valid=true reading=0.01s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [normal] released: match=true valid=true reading=18.94s | normal | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] released: match=true valid=false reading=0s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] released: match=true valid=false reading=0.01s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [error] released: match=true valid=false reading=18.94s | error | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] released: match=false valid=true reading=0s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] released: match=false valid=true reading=0.01s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [error] released: match=false valid=true reading=18.94s | error | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] released: match=false valid=false reading=0s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] released: match=false valid=false reading=0.01s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [error] released: match=false valid=false reading=18.94s | error | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] timing: match=true valid=true reading=0s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] timing: match=true valid=true reading=0.01s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [normal] timing: match=true valid=true reading=18.94s | normal | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] timing: match=true valid=false reading=0s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] timing: match=true valid=false reading=0.01s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [error] timing: match=true valid=false reading=18.94s | error | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] timing: match=false valid=true reading=0s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] timing: match=false valid=true reading=0.01s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [error] timing: match=false valid=true reading=18.94s | error | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] timing: match=false valid=false reading=0s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] timing: match=false valid=false reading=0.01s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [error] timing: match=false valid=false reading=18.94s | error | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] provisional: match=true valid=true reading=0s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] provisional: match=true valid=true reading=0.01s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [normal] provisional: match=true valid=true reading=18.94s | normal | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] provisional: match=true valid=false reading=0s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] provisional: match=true valid=false reading=0.01s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [error] provisional: match=true valid=false reading=18.94s | error | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] provisional: match=false valid=true reading=0s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] provisional: match=false valid=true reading=0.01s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [error] provisional: match=false valid=true reading=18.94s | error | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] provisional: match=false valid=false reading=0s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] provisional: match=false valid=false reading=0.01s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [error] provisional: match=false valid=false reading=18.94s | error | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] error: match=true valid=true reading=0s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] error: match=true valid=true reading=0.01s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [normal] error: match=true valid=true reading=18.94s | normal | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] error: match=true valid=false reading=0s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] error: match=true valid=false reading=0.01s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [error] error: match=true valid=false reading=18.94s | error | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] error: match=false valid=true reading=0s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] error: match=false valid=true reading=0.01s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [error] error: match=false valid=true reading=18.94s | error | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] error: match=false valid=false reading=0s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [boundary] error: match=false valid=false reading=0.01s | boundary | passed |
| controls-agent | `src/experiments/simple-pendulum/pendulumControls.ts` | [error] error: match=false valid=false reading=18.94s | error | passed |
| locale-agent | `src/content/localize.tsx + src/store/useLocaleStore.ts` | [boundary] "Trial 1" becomes "Lượt đo 1" | boundary | passed |
| locale-agent | `src/content/localize.tsx + src/store/useLocaleStore.ts` | [normal] "Trial 2" becomes "Lượt đo 2" | normal | passed |
| locale-agent | `src/content/localize.tsx + src/store/useLocaleStore.ts` | [normal] "Trial 3" becomes "Lượt đo 3" | normal | passed |
| locale-agent | `src/content/localize.tsx + src/store/useLocaleStore.ts` | [normal] "Trial 4" becomes "Lượt đo 4" | normal | passed |
| locale-agent | `src/content/localize.tsx + src/store/useLocaleStore.ts` | [normal] "Trial 5" becomes "Lượt đo 5" | normal | passed |
| locale-agent | `src/content/localize.tsx + src/store/useLocaleStore.ts` | [boundary] "Trial 6" becomes "Lượt đo 6" | boundary | passed |
| locale-agent | `src/content/localize.tsx + src/store/useLocaleStore.ts` | [normal] confirmed-trials counter is translated | normal | passed |
| locale-agent | `src/content/localize.tsx + src/store/useLocaleStore.ts` | [normal] degree values keep their number | normal | passed |
| locale-agent | `src/content/localize.tsx + src/store/useLocaleStore.ts` | [normal] plot caption with reference curve | normal | passed |
| locale-agent | `src/content/localize.tsx + src/store/useLocaleStore.ts` | [boundary] surrounding whitespace is preserved | boundary | passed |
| locale-agent | `src/content/localize.tsx + src/store/useLocaleStore.ts` | [boundary] an empty string stays empty | boundary | passed |
| locale-agent | `src/content/localize.tsx + src/store/useLocaleStore.ts` | [boundary] whitespace-only text is returned unchanged | boundary | passed |
| locale-agent | `src/content/localize.tsx + src/store/useLocaleStore.ts` | [error] unknown text falls back to the English source | error | passed |
| locale-agent | `src/content/localize.tsx + src/store/useLocaleStore.ts` | [error] a trial number outside the pattern is not mistranslated | error | passed |
| locale-agent | `src/content/localize.tsx + src/store/useLocaleStore.ts` | [normal] dictionary entry #1 is used in Vietnamese and ignored in English | normal | passed |
| locale-agent | `src/content/localize.tsx + src/store/useLocaleStore.ts` | [normal] dictionary entry #2 is used in Vietnamese and ignored in English | normal | passed |
| locale-agent | `src/content/localize.tsx + src/store/useLocaleStore.ts` | [normal] dictionary entry #3 is used in Vietnamese and ignored in English | normal | passed |
| locale-agent | `src/content/localize.tsx + src/store/useLocaleStore.ts` | [normal] dictionary entry #4 is used in Vietnamese and ignored in English | normal | passed |
| locale-agent | `src/content/localize.tsx + src/store/useLocaleStore.ts` | [normal] dictionary entry #5 is used in Vietnamese and ignored in English | normal | passed |
| locale-agent | `src/content/localize.tsx + src/store/useLocaleStore.ts` | [normal] setLocale("en") stores the choice and sets <html lang> | normal | passed |
| locale-agent | `src/content/localize.tsx + src/store/useLocaleStore.ts` | [normal] setLocale("vi") stores the choice and sets <html lang> | normal | passed |
| locale-agent | `src/content/localize.tsx + src/store/useLocaleStore.ts` | [error] an unsupported locale is ignored | error | passed |
| locale-agent | `src/content/localize.tsx + src/store/useLocaleStore.ts` | [error] blocked storage does not break switching | error | passed |
| ohm-solver-agent | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | [normal] ideal meters, conductor X, U = 2 V gives I = U/R exactly | normal | passed |
| ohm-solver-agent | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | [normal] realistic meters, conductor X, U = 2 V gives I within 1 % of U/R | normal | passed |
| ohm-solver-agent | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | [normal] ideal meters, conductor X, U = 4 V gives I = U/R exactly | normal | passed |
| ohm-solver-agent | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | [normal] realistic meters, conductor X, U = 4 V gives I within 1 % of U/R | normal | passed |
| ohm-solver-agent | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | [normal] ideal meters, conductor X, U = 6 V gives I = U/R exactly | normal | passed |
| ohm-solver-agent | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | [normal] realistic meters, conductor X, U = 6 V gives I within 1 % of U/R | normal | passed |
| ohm-solver-agent | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | [normal] ideal meters, conductor X, U = 8 V gives I = U/R exactly | normal | passed |
| ohm-solver-agent | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | [normal] realistic meters, conductor X, U = 8 V gives I within 1 % of U/R | normal | passed |
| ohm-solver-agent | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | [normal] ideal meters, conductor X, U = 10 V gives I = U/R exactly | normal | passed |
| ohm-solver-agent | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | [normal] realistic meters, conductor X, U = 10 V gives I within 1 % of U/R | normal | passed |
| ohm-solver-agent | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | [normal] ideal meters, conductor Y, U = 2 V gives I = U/R exactly | normal | passed |
| ohm-solver-agent | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | [normal] realistic meters, conductor Y, U = 2 V gives I within 1 % of U/R | normal | passed |
| ohm-solver-agent | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | [normal] ideal meters, conductor Y, U = 4 V gives I = U/R exactly | normal | passed |
| ohm-solver-agent | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | [normal] realistic meters, conductor Y, U = 4 V gives I within 1 % of U/R | normal | passed |
| ohm-solver-agent | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | [normal] ideal meters, conductor Y, U = 6 V gives I = U/R exactly | normal | passed |
| ohm-solver-agent | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | [normal] realistic meters, conductor Y, U = 6 V gives I within 1 % of U/R | normal | passed |
| ohm-solver-agent | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | [normal] ideal meters, conductor Y, U = 8 V gives I = U/R exactly | normal | passed |
| ohm-solver-agent | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | [normal] realistic meters, conductor Y, U = 8 V gives I within 1 % of U/R | normal | passed |
| ohm-solver-agent | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | [normal] ideal meters, conductor Y, U = 10 V gives I = U/R exactly | normal | passed |
| ohm-solver-agent | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | [normal] realistic meters, conductor Y, U = 10 V gives I within 1 % of U/R | normal | passed |
| ohm-solver-agent | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | [boundary] conductor X at U = 0 V draws no current | boundary | passed |
| ohm-solver-agent | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | [boundary] conductor X with switch K open reads I = 0 and U = 0 | boundary | passed |
| ohm-solver-agent | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | [error] conductor X with the supply shorted trips the breaker | error | passed |
| ohm-solver-agent | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | [error] conductor X with no wires is not a working circuit | error | passed |
| ohm-solver-agent | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | [boundary] conductor Y at U = 0 V draws no current | boundary | passed |
| ohm-solver-agent | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | [boundary] conductor Y with switch K open reads I = 0 and U = 0 | boundary | passed |
| ohm-solver-agent | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | [error] conductor Y with the supply shorted trips the breaker | error | passed |
| ohm-solver-agent | `src/simulation-core/solvers/electrical/ohmsLawSolver.ts` | [error] conductor Y with no wires is not a working circuit | error | passed |
| pendulum-model-agent | `src/experiments/simple-pendulum/pendulumModel.ts` | [boundary] small-angle period for l = 0.2 m equals 2π√(l/9.8) = 0.897598 s | boundary | passed |
| pendulum-model-agent | `src/experiments/simple-pendulum/pendulumModel.ts` | [normal] small-angle period for l = 0.35 m equals 2π√(l/9.8) = 1.187410 s | normal | passed |
| pendulum-model-agent | `src/experiments/simple-pendulum/pendulumModel.ts` | [normal] small-angle period for l = 0.5 m equals 2π√(l/9.8) = 1.419227 s | normal | passed |
| pendulum-model-agent | `src/experiments/simple-pendulum/pendulumModel.ts` | [normal] small-angle period for l = 0.8 m equals 2π√(l/9.8) = 1.795196 s | normal | passed |
| pendulum-model-agent | `src/experiments/simple-pendulum/pendulumModel.ts` | [normal] small-angle period for l = 1 m equals 2π√(l/9.8) = 2.007090 s | normal | passed |
| pendulum-model-agent | `src/experiments/simple-pendulum/pendulumModel.ts` | [normal] small-angle period for l = 1.2 m equals 2π√(l/9.8) = 2.198657 s | normal | passed |
| pendulum-model-agent | `src/experiments/simple-pendulum/pendulumModel.ts` | [boundary] small-angle period for l = 1.5 m equals 2π√(l/9.8) = 2.458173 s | boundary | passed |
| pendulum-model-agent | `src/experiments/simple-pendulum/pendulumModel.ts` | [normal] exact period at θ₀ = 1° matches T₀(1 + θ₀²/16) within 0.1 % | normal | passed |
| pendulum-model-agent | `src/experiments/simple-pendulum/pendulumModel.ts` | [normal] exact period at θ₀ = 5° matches T₀(1 + θ₀²/16) within 0.1 % | normal | passed |
| pendulum-model-agent | `src/experiments/simple-pendulum/pendulumModel.ts` | [normal] exact period at θ₀ = 10° matches T₀(1 + θ₀²/16) within 0.1 % | normal | passed |
| pendulum-model-agent | `src/experiments/simple-pendulum/pendulumModel.ts` | [normal] exact period at θ₀ = 15° matches T₀(1 + θ₀²/16) within 0.1 % | normal | passed |
| pendulum-model-agent | `src/experiments/simple-pendulum/pendulumModel.ts` | [boundary] exact period at θ₀ = 20° matches T₀(1 + θ₀²/16) within 0.1 % | boundary | passed |
| pendulum-model-agent | `src/experiments/simple-pendulum/pendulumModel.ts` | [boundary] degrees ↔ radians and grams ↔ kilograms round-trip for 0 | boundary | passed |
| pendulum-model-agent | `src/experiments/simple-pendulum/pendulumModel.ts` | [normal] degrees ↔ radians and grams ↔ kilograms round-trip for 0.05 | normal | passed |
| pendulum-model-agent | `src/experiments/simple-pendulum/pendulumModel.ts` | [normal] degrees ↔ radians and grams ↔ kilograms round-trip for 0.2 | normal | passed |
| pendulum-model-agent | `src/experiments/simple-pendulum/pendulumModel.ts` | [normal] degrees ↔ radians and grams ↔ kilograms round-trip for 12.5 | normal | passed |
| pendulum-model-agent | `src/experiments/simple-pendulum/pendulumModel.ts` | [normal] degrees ↔ radians and grams ↔ kilograms round-trip for 90 | normal | passed |
| timestep-agent | `src/simulation-core/loop/FixedTimestepAccumulator.ts` | [normal] seeded sequence #1 (8 frames) runs 12 steps | normal | passed |
| timestep-agent | `src/simulation-core/loop/FixedTimestepAccumulator.ts` | [normal] seeded sequence #2 (9 frames) runs 11 steps | normal | passed |
| timestep-agent | `src/simulation-core/loop/FixedTimestepAccumulator.ts` | [normal] seeded sequence #3 (10 frames) runs 15 steps | normal | passed |
| timestep-agent | `src/simulation-core/loop/FixedTimestepAccumulator.ts` | [normal] seeded sequence #4 (11 frames) runs 18 steps | normal | passed |
| timestep-agent | `src/simulation-core/loop/FixedTimestepAccumulator.ts` | [normal] seeded sequence #5 (12 frames) runs 22 steps | normal | passed |
| timestep-agent | `src/simulation-core/loop/FixedTimestepAccumulator.ts` | [normal] seeded sequence #6 (13 frames) runs 20 steps | normal | passed |
| timestep-agent | `src/simulation-core/loop/FixedTimestepAccumulator.ts` | [boundary] a delta of exactly cap × dt runs cap steps and keeps no remainder | boundary | passed |
| timestep-agent | `src/simulation-core/loop/FixedTimestepAccumulator.ts` | [boundary] a delta above cap × dt runs cap steps and drops the excess | boundary | passed |
| timestep-agent | `src/simulation-core/loop/FixedTimestepAccumulator.ts` | [boundary] a delta just below one step runs nothing and keeps alpha | boundary | passed |
| timestep-agent | `src/simulation-core/loop/FixedTimestepAccumulator.ts` | [error] consume(0) runs no steps | error | passed |
| timestep-agent | `src/simulation-core/loop/FixedTimestepAccumulator.ts` | [error] consume(-1) runs no steps | error | passed |
| timestep-agent | `src/simulation-core/loop/FixedTimestepAccumulator.ts` | [error] consume(NaN) runs no steps | error | passed |
| timestep-agent | `src/simulation-core/loop/FixedTimestepAccumulator.ts` | [error] consume(Infinity) runs no steps | error | passed |
| timestep-agent | `src/simulation-core/loop/FixedTimestepAccumulator.ts` | [error] stepS = 0 is refused | error | passed |
| timestep-agent | `src/simulation-core/loop/FixedTimestepAccumulator.ts` | [error] stepS = -0.25 is refused | error | passed |
| timestep-agent | `src/simulation-core/loop/FixedTimestepAccumulator.ts` | [error] stepS = NaN is refused | error | passed |
| timestep-agent | `src/simulation-core/loop/FixedTimestepAccumulator.ts` | [error] stepS = Infinity is refused | error | passed |
| timestep-agent | `src/simulation-core/loop/FixedTimestepAccumulator.ts` | [error] maxStepsPerConsume = 0 is refused | error | passed |
| timestep-agent | `src/simulation-core/loop/FixedTimestepAccumulator.ts` | [error] maxStepsPerConsume = 1.5 is refused | error | passed |
| existing-suite | `physix-server/src (app, config, ai, jsonStore, worker entry)` | health endpoint reports the custom backend and JSON storage | unclassified | passed |
| existing-suite | `physix-server/src (app, config, ai, jsonStore, worker entry)` | health reports provider mode, model and release without exposing the key | unclassified | passed |
| existing-suite | `physix-server/src (app, config, ai, jsonStore, worker entry)` | allowed origins accept bare hostnames as HTTPS origins | unclassified | passed |
| existing-suite | `physix-server/src (app, config, ai, jsonStore, worker entry)` | behind a trusted proxy the rate limit is per forwarded client, not per proxy | unclassified | passed |
| existing-suite | `physix-server/src (app, config, ai, jsonStore, worker entry)` | AI assist returns deterministic guidance with no state mutations | unclassified | passed |
| existing-suite | `physix-server/src (app, config, ai, jsonStore, worker entry)` | AI assist validates its contract and rate-limits per client | unclassified | passed |
| existing-suite | `physix-server/src (app, config, ai, jsonStore, worker entry)` | PII scrubbing removes emails and phone numbers | unclassified | passed |
| existing-suite | `physix-server/src (app, config, ai, jsonStore, worker entry)` | content error reports persist atomically with an R-2026 id | unclassified | passed |
| existing-suite | `physix-server/src (app, config, ai, jsonStore, worker entry)` | JsonStore returns an empty list for a missing collection | unclassified | passed |
| existing-suite | `physix-server/src (app, config, ai, jsonStore, worker entry)` | students behind one IP get separate allowances, bounded by a per-IP ceiling | unclassified | passed |
| existing-suite | `physix-server/src (app, config, ai, jsonStore, worker entry)` | CORS preflight allows the anonymous client header | unclassified | passed |
| backend-validation-agent | `physix-server/src/validation.js` | [normal] a valid simple-pendulum request is accepted | normal | passed |
| backend-validation-agent | `physix-server/src/validation.js` | [normal] a valid ohms-law request is accepted | normal | passed |
| backend-validation-agent | `physix-server/src/validation.js` | [boundary] a question of 1 characters is accepted | boundary | passed |
| backend-validation-agent | `physix-server/src/validation.js` | [boundary] a question of 500 characters is accepted | boundary | passed |
| backend-validation-agent | `physix-server/src/validation.js` | [boundary] a question of 501 characters is refused | boundary | passed |
| backend-validation-agent | `physix-server/src/validation.js` | [boundary] stepIndex 0 is accepted | boundary | passed |
| backend-validation-agent | `physix-server/src/validation.js` | [boundary] stepIndex 50 is accepted | boundary | passed |
| backend-validation-agent | `physix-server/src/validation.js` | [error] stepIndex -1 is refused | error | passed |
| backend-validation-agent | `physix-server/src/validation.js` | [error] stepIndex 51 is refused | error | passed |
| backend-validation-agent | `physix-server/src/validation.js` | [error] stepIndex 1.5 is refused | error | passed |
| backend-validation-agent | `physix-server/src/validation.js` | [error] stepIndex "2" is refused | error | passed |
| backend-validation-agent | `physix-server/src/validation.js` | [boundary] a context of exactly 16 384 bytes is accepted | boundary | passed |
| backend-validation-agent | `physix-server/src/validation.js` | [boundary] a context of 16 385 bytes is refused | boundary | passed |
| backend-validation-agent | `physix-server/src/validation.js` | [boundary] multi-byte text is measured in UTF-8 bytes, not characters | boundary | passed |
| backend-validation-agent | `physix-server/src/validation.js` | [error] a blank question is refused | error | passed |
| backend-validation-agent | `physix-server/src/validation.js` | [error] a missing question is refused | error | passed |
| backend-validation-agent | `physix-server/src/validation.js` | [error] an unknown experiment is refused | error | passed |
| backend-validation-agent | `physix-server/src/validation.js` | [error] an array context is refused | error | passed |
| backend-validation-agent | `physix-server/src/validation.js` | [error] a null context is refused | error | passed |
| backend-validation-agent | `physix-server/src/validation.js` | [error] a JSON array body is refused | error | passed |
| backend-validation-agent | `physix-server/src/validation.js` | [error] a null body is refused | error | passed |
| backend-validation-agent | `physix-server/src/validation.js` | [normal] a report with experiment and page is accepted | normal | passed |
| backend-validation-agent | `physix-server/src/validation.js` | [normal] a report without optional fields is accepted | normal | passed |
| backend-validation-agent | `physix-server/src/validation.js` | [boundary] a 2000-character message is accepted | boundary | passed |
| backend-validation-agent | `physix-server/src/validation.js` | [boundary] a 2001-character message is refused | boundary | passed |
| backend-validation-agent | `physix-server/src/validation.js` | [boundary] a 200-character page is accepted | boundary | passed |
| backend-validation-agent | `physix-server/src/validation.js` | [boundary] a 201-character page is refused | boundary | passed |
| backend-validation-agent | `physix-server/src/validation.js` | [error] a blank message is refused | error | passed |
| backend-validation-agent | `physix-server/src/validation.js` | [error] an unknown experiment is refused | error | passed |
| backend-validation-agent | `physix-server/src/validation.js` | [error] a non-object body is refused | error | passed |
| pii-agent | `physix-server/src/pii.js` | [normal] an email is replaced | normal | passed |
| pii-agent | `physix-server/src/pii.js` | [normal] a Vietnamese mobile number is replaced | normal | passed |
| pii-agent | `physix-server/src/pii.js` | [normal] an international number is replaced | normal | passed |
| pii-agent | `physix-server/src/pii.js` | [normal] a student ID is replaced | normal | passed |
| pii-agent | `physix-server/src/pii.js` | [normal] several kinds in one question are all replaced | normal | passed |
| pii-agent | `physix-server/src/pii.js` | [boundary] physics values with units are kept | boundary | passed |
| pii-agent | `physix-server/src/pii.js` | [boundary] a period with decimals is kept | boundary | passed |
| pii-agent | `physix-server/src/pii.js` | [boundary] surrounding whitespace is trimmed | boundary | passed |
| pii-agent | `physix-server/src/pii.js` | [error] a non-string input is converted, not thrown | error | passed |
| rate-limit-agent | `physix-server/src/rateLimit.js` | [normal] limit 1: the first 1 requests in a window are allowed | normal | passed |
| rate-limit-agent | `physix-server/src/rateLimit.js` | [boundary] limit 1: request 2 in the same window is refused | boundary | passed |
| rate-limit-agent | `physix-server/src/rateLimit.js` | [boundary] limit 1: a new window starts at exactly 60 000 ms | boundary | passed |
| rate-limit-agent | `physix-server/src/rateLimit.js` | [normal] limit 20: the first 20 requests in a window are allowed | normal | passed |
| rate-limit-agent | `physix-server/src/rateLimit.js` | [boundary] limit 20: request 21 in the same window is refused | boundary | passed |
| rate-limit-agent | `physix-server/src/rateLimit.js` | [boundary] limit 20: a new window starts at exactly 60 000 ms | boundary | passed |
| rate-limit-agent | `physix-server/src/rateLimit.js` | [normal] limit 120: the first 120 requests in a window are allowed | normal | passed |
| rate-limit-agent | `physix-server/src/rateLimit.js` | [boundary] limit 120: request 121 in the same window is refused | boundary | passed |
| rate-limit-agent | `physix-server/src/rateLimit.js` | [boundary] limit 120: a new window starts at exactly 60 000 ms | boundary | passed |
| rate-limit-agent | `physix-server/src/rateLimit.js` | [normal] separate keys keep separate allowances | normal | passed |
| rate-limit-agent | `physix-server/src/rateLimit.js` | [error] a refused key stays refused until the window ends | error | passed |
| rate-limit-agent | `physix-server/src/rateLimit.js` | [normal] reset() clears every allowance | normal | passed |
| existing-suite | `physix-server/src/worker.js` | only /api paths reach the handler; everything else is a static asset | unclassified | passed |
| existing-suite | `physix-server/src/worker.js` | health reports provider mode, KV storage and release without the key | unclassified | passed |
| existing-suite | `physix-server/src/worker.js` | assistant answers with built-in guidance and rate-limits per CF-Connecting-IP | unclassified | passed |
| existing-suite | `physix-server/src/worker.js` | content-error reports use KV when bound and report 503 when not | unclassified | passed |
| existing-suite | `physix-server/src/worker.js` | oversized and malformed bodies are rejected | unclassified | passed |
