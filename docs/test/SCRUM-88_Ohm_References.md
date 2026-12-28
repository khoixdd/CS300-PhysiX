# SCRUM-88 · Ohm’s Law solver and reference tests

**28 December 2026 · Nguyễn Văn Lê Bảo · [SCRUM-88](https://physix.atlassian.net/browse/SCRUM-88) · Done**

## Reference currents for the standard six-wire circuit

The [reference dataset](../../physix-platform/tests/fixtures/SCRUM-97-ohms-reference.json) covers both meter modes for X (20 Ω) and Y (100 Ω). The first column gives the **supply setting**. Currents are shown to one decimal place, as in the [series table](../../physix-platform/src/features/ohms-law-workspace/OhmsSeriesTable.tsx).

| Supply (V) | X ideal (mA) | X realistic (mA) | Y ideal (mA) | Y realistic (mA) |
| ---: | ---: | ---: | ---: | ---: |
| 2 | 100.0 | 99.5 | 20.0 | 20.0 |
| 4 | 200.0 | 198.9 | 40.0 | 40.0 |
| 6 | 300.0 | 298.4 | 60.0 | 59.9 |
| 8 | 400.0 | 397.8 | 80.0 | 79.9 |
| 10 | 500.0 | 497.3 | 100.0 | 99.9 |

For ideal meters, I = V_supply / R and U = V_supply. In realistic mode the parallel resistance is Rₚ = 1 / (1/R + 1/10⁷) Ω when R is expressed in ohms. The model adds 0.05 Ω for the ammeter and 6 × 0.01 Ω for the leads. Thus I = V_supply / (Rₚ + 0.11 Ω) and U = I × Rₚ. The 28 December arithmetic check reproduced U, I and 1000 × I for all 20 fixture rows. This check evaluated the formulas against the stored references without running the application.

## Following one reading through the application

For X with a 4 V supply in realistic mode, the [comparison log](evidence/SCRUM-97/comparisons.log) gives 3.9781203 V across the branch and 0.1989064 A through the ammeter. The table displays **3.98 V and 198.9 mA**. The [I–U graph](../../physix-platform/src/features/ohms-law-workspace/OhmsIUPlot.tsx) plots the recorded voltage and current in mA. The [resistance analysis](../../physix-platform/src/experiments/ohms-law/ohmsLawAnalysis.ts) uses unrounded volts and amperes for U/I and the fit Σ(UI)/Σ(I²). Dividing the supply setting by the displayed current would include the series burden.

[O23 on 4bc5508](evidence/SCRUM-103-2026-12-27/extra/observations/O23.json) recorded 198.9 → 0.0 → 198.9 mA as switch K opened and closed. [Linh’s review](https://physix.atlassian.net/browse/SCRUM-97?focusedCommentId=10152) records that progress stayed at X 1/5. This is one interaction check. The [6 December run](evidence/SCRUM-97/full-suite.json) separately recorded 11 passing solver cases and 32 passing Guided flow cases.

## Later circuit changes

[SCRUM-89 integration](https://github.com/khoixdd/CS300-PhysiX/commit/acf9aaa) centralized [circuit diagnosis](../../physix-platform/src/simulation-core/solvers/electrical/circuitDiagnosis.ts). In the [solver](../../physix-platform/src/simulation-core/solvers/electrical/ohmsLawSolver.ts) at `d741c5d`, the valid, correctly polarized circuit still uses the equations above and counts the actual leads. The six-wire assumption applies to the standard setup. Use the [diagnosis tests](../../physix-platform/tests/scientific/circuitDiagnosis.test.ts) for wiring faults and the [solver tests](../../physix-platform/tests/scientific/ohmsLawSolver.test.ts) for electrical outputs. Final review of the lead model and both experiments remains with [SCRUM-97](SCRUM-97_Final_Scientific_Validation_Report.md).
