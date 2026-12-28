# Pendulum model and reference tests

**28 December 2026 · Nguyễn Văn Lê Bảo · PA3**

| Jira task | Evidence | Review finding |
| --- | --- | --- |
| [SCRUM-19](https://physix.atlassian.net/browse/SCRUM-19) · Done | [Model](../../physix-platform/docs/physics/simple-pendulum-model.md), [solver](../../physix-platform/src/experiments/simple-pendulum/pendulumSolver.ts), [simulation](../../physix-platform/src/experiments/simple-pendulum/PendulumExperiment.ts) | The simulation advances the nonlinear pendulum equation in 1 ms RK4 steps. The bob position and the stopwatch use simulation state. |
| [SCRUM-20](https://physix.atlassian.net/browse/SCRUM-20) · Done | [Reference tests](../../physix-platform/tests/scientific/pendulumOde.test.ts), [6 December results](evidence/SCRUM-97/full-suite.json) | All 26 cases in `pendulumOde.test.ts` passed in that run. They include period comparisons, energy drift, equal step counts at different frame rates, bounds and invalid inputs. |

## What changes the period?

For a point mass on a massless, inextensible string with no damping, the equation is θ″ = −(g/L) sin θ. Mass cancels. At L = 1.00 m and g = 9.8 m/s² the small-angle estimate is 2π√(L/g) ≈ 2.0071 s. A finite release angle gives a slightly longer period.

The [independent reference data](../../physix-platform/tests/fixtures/SCRUM-97-pendulum-reference.json) and [6 December comparison log](evidence/SCRUM-97/comparisons.log) give the following values. The scripted stopwatch used ten cycles. Values below are rounded for reading.

| Guided trials | Length (m) | Mass (g) | Release | Nonlinear period (s) | Scripted elapsed time / 10 (s) |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1 | 0.50 | 100 | 10° | 1.421934 | 1.4219 |
| 2 | 1.00 | 100 | 10° | 2.010918 | 2.0109 |
| 3 | 0.80 | 50 | 10° | 1.798620 | 1.7986 |
| 4 | 0.80 | 200 | 10° | 1.798620 | 1.7986 |
| 5 | 0.80 | 100 | 10° | 1.798620 | 1.7986 |
| 6 | 0.80 | 100 | 5° | 1.796051 | 1.7961 |

Trials 3 and 4 isolate mass. Trials 5 and 6 differ by about 0.00257 s per cycle. That difference is small enough for a repeated 10° release to satisfy the 5% timing threshold. The [Guided assessment](../../physix-platform/src/experiments/simple-pendulum/pendulumAnalysis.ts) therefore checks the recorded angle separately. The [SCRUM-97 report](SCRUM-97_Final_Scientific_Validation_Report.md) tracks the P24 retest.

## Counting review for SCRUM-95

The [workspace instructions](../../physix-platform/src/features/pendulum-workspace/PendulumWorkspace.tsx) and [walkthrough captions](../../physix-platform/public/media/pendulum-walkthrough.en.vtt) agree on the timing sequence. Start the stopwatch at a left-to-right crossing of 0° and count **zero**. The reverse crossing is half a cycle. Count **one** on returning to 0° from left to right. Stop on the tenth such return and calculate T = t/10.

This checks the scientific consistency of the instructions. The [workflow record](SCRUM-95_Pendulum_Workflow_Validation.md) and [first-time observation form](../guides/Walkthrough.md) distinguish an independent learner demonstration from a developer’s self-report. No new learner observation or test run was performed for this update.
