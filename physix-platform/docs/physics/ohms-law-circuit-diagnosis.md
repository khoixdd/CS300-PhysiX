# Ohm's Law circuit diagnosis

The Ohm's Law bench decides whether the student's wiring is correct, and explains what is wrong, in one pure module: [`circuitDiagnosis.ts`](../../src/simulation-core/solvers/electrical/circuitDiagnosis.ts). The Guided readiness check (whether switch K may close), the solver's fault code ([`ohmsLawSolver.ts`](../../src/simulation-core/solvers/electrical/ohmsLawSolver.ts)), the circuit checklist and the status message all read the same result, so they cannot disagree.

## Why it was rewritten (07/Dec/2026)

The previous check compared the wires with two fixed paths around the loop, and both assumed correct meter polarity. A reversed ammeter, an ammeter in parallel, a voltmeter in series and a single loose terminal therefore all failed the same way and showed the same generic message ("the main loop is not closed" / "Incomplete Circuit"). The solver also had a second, separate set of heuristics.

## Model

The bench has five two-terminal parts:

| Part | Terminals | Polarised |
| --- | --- | --- |
| Source | `ps_pos` (red +), `ps_neg` (black −) | yes |
| Switch K | `sw_in` (left), `sw_out` (right) | no |
| Ammeter | `amm_pos` (red +), `amm_neg` (black −) | yes |
| Conductor X / Y | `res_in` (right-hand), `res_out` (left-hand) | no |
| Voltmeter | `volt_pos` (red +), `volt_neg` (black −) | yes |

Wires join terminals into electrical nodes (union–find). The circuit is correct when:

1. source, switch K, ammeter and conductor form **one series loop**, in any order (a series circuit does not depend on the order of its parts);
2. current, which leaves the source at +, **enters the ammeter at red (+)**;
3. the voltmeter is connected **across the conductor only**, with red (+) on the conductor's higher-potential side, the side current enters from.

The loop is followed from the source's + terminal through one part at a time. The voltmeter is used only when no loop part continues, which is how a voltmeter in series is detected. The terminal where current enters the conductor is recorded, so the voltmeter's polarity can be checked whatever the order of the loop.

## Problems reported (in fixing order)

| Code | Readiness issue | Meaning |
| --- | --- | --- |
| `SOURCE_SHORTED` | `SHORT_CIRCUIT` | Wires join the source's + and − terminals. |
| `AMMETER_ACROSS_SOURCE` | `SHORT_CIRCUIT` | The ammeter is connected straight across the source. |
| `PART_BYPASSED` | `BYPASS` | A wire joins both terminals of the conductor, the ammeter or switch K. |
| `AMMETER_PARALLEL` | `AMMETER_PARALLEL` | The ammeter is across the conductor or switch K. |
| `VOLTMETER_IN_SERIES` | `VOLTMETER_IN_SERIES` | The loop closes only through the voltmeter. |
| `LOOP_BRANCHED` | `INCOMPLETE` | Three or more loop terminals meet at one point. |
| `TERMINAL_UNCONNECTED` | `INCOMPLETE` | Loop terminals without a wire, starting where the current stops. |
| `PART_NOT_IN_LOOP` | `AMMETER_NOT_SERIES` (ammeter) or `INCOMPLETE` | The loop closes without the switch, ammeter or conductor. |
| `SOURCE_REVERSED` | `SOURCE_REVERSED` | Both meters see current from the wrong side: the source leads are swapped (one fix, so one message). |
| `AMMETER_REVERSED` | `AMMETER_REVERSED` | Current enters the ammeter at black (−). |
| `VOLTMETER_UNCONNECTED` | `VOLTMETER_NOT_PARALLEL` | A voltmeter terminal has no wire. |
| `VOLTMETER_MISPLACED` | `VOLTMETER_NOT_PARALLEL` | The voltmeter is across the ammeter, switch K, the source, the ammeter and conductor together, or a single point. |
| `VOLTMETER_REVERSED` | `VOLTMETER_REVERSED` | Voltmeter red (+) is on the conductor's lower-potential side. |

Each problem carries the parts and terminals involved. [`ohmsLawCopy.ts`](../../src/features/ohms-law-workspace/ohmsLawCopy.ts) (`problemCopy`) turns it into a title, the physical explanation and a concrete fix that names the terminals as students see them on the bench (for example "the ammeter's black (−) terminal"), in English and Vietnamese. A refused "Close Switch" shows the same title and fix.

## Solver behaviour

- **Short circuits:** a source short or an ammeter across the source trips the breaker. With K closed, a jumper or an ammeter across the conductor also trips it (`SHORT_CIRCUIT` / `AMMETER_PARALLEL`).
- **Incomplete or wrong loops:** an incomplete loop reads 0 A (`INCOMPLETE_WIRING`), and a voltmeter in series reads about 0.6 µA (`VOLTMETER_SERIES`). An empty bench with K open is the normal starting state (`SWITCH_OPEN`).
- **Reversed meters:** a reversed ammeter reads a negative current, and a reversed voltmeter a negative voltage (`REVERSED_POLARITY`). The Guided flow never reaches either state, because K cannot close on a circuit that is not ready.

## Tests

[`tests/scientific/circuitDiagnosis.test.ts`](../../tests/scientific/circuitDiagnosis.test.ts) uses the physical rules above as the oracle. It covers:

- three correct circuits, including the ammeter after the conductor and the switch on the − side;
- every problem code;
- the student-facing copy in both languages;
- solver and notice agreement.

The earlier cases in [`ohmsLawGuidedFlow.test.ts`](../../tests/scientific/ohmsLawGuidedFlow.test.ts) and [`ohmsLawSolver.test.ts`](../../tests/scientific/ohmsLawSolver.test.ts) still pass unchanged.
