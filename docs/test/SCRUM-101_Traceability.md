# SCRUM-101 system test traceability

17 December 2026. Owner Huy. Review by Võ Quốc Linh pending. Read with the [execution notes](SCRUM-101_System_Testing.md) and [PA5 scope matrix](../../Project%20Assignments/PA5/PhysiX_PA5_Scope_and_Acceptance_Matrix.md).

## Results

The working estimate remains **41/43 = 95.35%**. F28 and F29 still require evidence from the real provider. F43 was verified against the existing public release. The updated F02/F03 and F40 checks ran against the integrated local production bundle. This measures feature exercise coverage and is pending reviewer approval.

The rows describe observable behaviors across multiple scripts. Language variants, repeated voltages and N values count once per behavior. 25 of 25 units have at least five linked groups before reviewer validation. References indicate related cases, including partial coverage. They do not assign a pass to a whole workbook row. UC09 covers the API only. P01 and P02 extend the stopwatch cases with SCRUM-95 guidance. The same direct-entry check is counted once as I06 (also called P10 in the first run).

## Use cases

| Unit | Groups | Remaining to five | Scenario IDs |
|---|---:|---:|---|
| UC02 | 11 | 0 | C01, C02, C03, C05, L01, L02, L03, L04, I04, H01, H02 |
| UC02-EXT1 | 5 | 0 | G01, G02, G03, G04, G05 |
| UC02-EXT2 | 6 | 0 | C04, L01, L02, L03, L04, L05 |
| UC03.1.1 | 7 | 0 | I01, I02, I03, I04, I05, I06, I07 |
| UC03.1.2 | 10 | 0 | P03, P04, P06, P07, P11, P12, P13, P17, R01, V01 |
| UC03.1.2-INC1 | 5 | 0 | P06, P11, P12, P14, P15 |
| UC03.1.2-INC2 | 5 | 0 | P06, P13, P16, P17, P18 |
| UC03.1.2-INC3 | 6 | 0 | P01, P02, P03, P04, P06, P07 |
| UC03.1.3 | 6 | 0 | I06, P05, P08, P09, P20, P22 |
| UC03.1.4 | 5 | 0 | P08, P19, P20, P21, P23 |
| UC03.2.1 | 7 | 0 | I01, I02, I03, I04, I05, I06, I07 |
| UC03.2.2 | 13 | 0 | O06, O08, O09, O10, O11, O12, O13, O14, O15, W02, O19, O20, V01 |
| UC03.2.2-INC1 | 6 | 0 | O02, O06, O07, W01, W02, W03 |
| UC03.2.2-INC2 | 5 | 0 | O07, O09, O19, O20, O21 |
| UC03.2.2-INC3 | 7 | 0 | O04, O08, O09, O10, O11, O12, O15 |
| UC03.2.3 | 7 | 0 | I06, O01, O02, O03, O04, O05, O21 |
| UC03.2.4 | 5 | 0 | O01, O05, O16, O17, O18 |
| UC03.x.1-INC1 | 5 | 0 | I01, I05, I08, I09, I10 |
| UC03.x.1-INC2 | 6 | 0 | I02, I03, I07, I08, I09, I10 |
| UC05 | 10 | 0 | P17, A01, A03, A06, A07, A08, A09, B07, A10, A13 |
| UC05-EXT1 | 6 | 0 | A01, A03, A08, A09, A10, A14 |
| UC05-EXT2 | 5 | 0 | A02, A03, A11, A12, A14 |
| UC05-EXT3 | 5 | 0 | A04, A05, A06, A10, A13 |
| UC08 | 5 | 0 | E01, E02, E03, E04, E05 |
| UC09 | 5 | 0 | B01, B02, B03, B04, B05 |

## Feature inventory

| ID | PA5 feature | Executed groups | Counted |
|---|---|---|---|
| F01 | Catalogue availability, only two executable demos and safe planned-preview navigation | C01, C02, C03 | Yes |
| F02 | Grade 11 curriculum organization and applicable grade/chapter/lesson filtering | G01, G02, G03, G04, G05 | Yes |
| F03 | Search by supported name/apparatus/keyword, filter combination, no-match and clear/recovery | C04, C05, L01, L02, L03, L04, L05 | Yes |
| F04 | Pendulum objectives, apparatus, theory, SI/display units and supported limits | I01, I02, I07, I08, I10 | Yes |
| F05 | Pendulum Introduction Back/Start and visible/guarded Open Lab entry | I04, I05 | Yes |
| F06 | Six prescribed Pendulum setups, state progression and invalid/out-of-order parameter guards | P06, P11, P12, P14, P15, P17 | Yes |
| F07 | Valid bob drag/release, angle constraints and separation of motion from stopwatch | P03, P06, P13, P16, P18 | Yes |
| F08 | Manual N=10 timing, keyboard shortcut and no automatic theoretical stop | P02, P03, P06 | Yes |
| F09 | Pendulum provisional reading, Retry versus confirmation and immutable recorded rows | P04, P07 | Yes |
| F10 | Pendulum same-session unlock and direct-URL bypass prevention | I06, P05, P20 | Yes |
| F11 | Pendulum Open Lab supported l/m/angle/N inputs, N=5/20 and invalid-N rejection | P08, P09, P22 | Yes |
| F12 | Open Lab manual t/N recording, mode separation and no Guided assessment side effect | P05, P08 | Yes |
| F13 | Pendulum labelled table/plot and comparison of compatible snapshots | P08, P23 | Yes |
| F14 | Pendulum individual and controlled-pair calculations with exact specified tolerances | P23 | Yes |
| F15 | Four conclusion groups, incomplete/fail/pass outcomes and correct completion/unlock | P19, P20 | Yes |
| F16 | Ohm objectives, apparatus/polarity, conductor/meter model and units | I01, I02, I07, I08, I10 | Yes |
| F17 | Ohm Introduction Back/Start and visible/guarded Open Lab entry | I04, I05 | Yes |
| F18 | Valid wiring plus actionable fault diagnosis, polarity and accepted series topology | O02, O06, O07, W01, W02, W03 | Yes |
| F19 | Ohm six-step guards and safe switch/conductor transitions | O06, O14 | Yes |
| F20 | X/Y five-voltage sequence, ±0.05 V match, duplicate/out-of-order rejection | O08, O15, O20 | Yes |
| F21 | Live U/I, meter assumptions, raw-value precision, units and valid recording gate | O07, O09, O19 | Yes |
| F22 | Ohm provisional/Confirm/Measure Again and pending-row control locks | O09, O10, O11, O12, O15 | Yes |
| F23 | Ohm same-session unlock, guarded direct entry and mode separation | I06, O01, O05 | Yes |
| F24 | Ohm Open Lab supported free settings/wiring, validation and multi-point recording | O02, O03, O04, O05, O21 | Yes |
| F25 | Ohm conductor/mode-labelled table, I–U plot and compatible series comparison | O16 | Yes |
| F26 | Resistance/5% assessment, conclusions and incomplete/fail/pass outcomes | O01, O16, O17, O18 | Yes |
| F27 | AI panel context identity, open/close/focus/keyboard operation beside both benches | A01, A07, A08, A09 | Yes |
| F28 | Actual frontend–backend–provider request/reply in both demos and modes | Real provider evidence pending | No |
| F29 | Live context, provisional/confirmed/unmeasured distinctions and grounded explanations | A10, A11, A12 | No |
| F30 | Allowed suggestion, Apply/Ignore, confirmation, state/step/lock/staleness revalidation | P17, A04, A05, A06, A10, A13 | Yes |
| F31 | AI validation/loading/timeout/offline/rate-limit/failure recovery without corrupting lab state | A02, A03, A14 | Yes |
| F32 | Existing Pendulum PDF record selection/preview from unchanged confirmed snapshots | E01, E02 | Yes |
| F33 | Existing Pendulum PDF download, empty selection, generation failure and return navigation | E02, E03, E04, E05 | Yes |
| F34 | Default VI, remembered VI/EN switch, translated UI/instructions and preserved lab state | C04, I03, P02, P21, I09, I10 | Yes |
| F35 | Both labs restore valid confirmed records/progress/conclusions in the same tab; reject corrupt/provisional restore | P07, P21, O05, O12 | Yes |
| F36 | Restart/Cancel/confirm and exit preserve or clear only intended mode/attempt data and earned unlocks | O13 | Yes |
| F37 | Camera default view/orbit/bounded pan/zoom and isolation from apparatus drag | V01, P16 | Yes |
| F38 | Shared instruction/control panels, phase instructions, toolbar/actions and remembered panel preference | P01 | Yes |
| F39 | Loading/render/WebGL failure recovery with readable fallback and retained valid records | R01 | Yes |
| F40 | In-app Help/navigation instructions accurately describe current controls, timing and retention | H01, H02 | Yes |
| F41 | AI backend contract, payload validation/limits, sanitization, failure/rate limiting and server-side credentials | B07 | Yes |
| F42 | Existing feedback API configured/no-store/invalid/not-found behavior, without claiming reporting UI/email | B01, B02, B03, B04, B05 | Yes |
| F43 | Public SPA/API routing, health/release metadata and intended origin/security/error responses | B06, D01, D02, D03, D04 | Yes |


## Assertions and related test cases

See the [17 December integrated run](SCRUM-101_System_Testing.md#17-december-2026-integrated-run) for the current UI evidence and the proposed replacement steps for TC-UC02-08. Earlier logs remain available in the execution notes. The links below locate the executable steps and data.

| ID | Script | Related case IDs | Features | Verified outcome |
|---|---|---|---|---|
| C01 | [catalog](../../physix-platform/tests/e2e/catalog.spec.ts) | TC-UC02-01 | F01 | Registry order and 17 cards |
| C02 | [catalog](../../physix-platform/tests/e2e/catalog.spec.ts) | TC-UC02-01 | F01 | Two available badges and no legacy toolbar checkboxes or topic chips |
| C03 | [catalog](../../physix-platform/tests/e2e/catalog.spec.ts) | TC-UC02-05 | F01 | Heat previews have no start link and a planned URL returns to the library |
| C04 | [catalog](../../physix-platform/tests/e2e/catalog.spec.ts) | TC-UC02-EXT2-03 | F03, F34 | Accent-free Vietnamese query after locale change |
| C05 | [catalog](../../physix-platform/tests/e2e/catalog.spec.ts) | TC-UC02-03 | F03 | UC identifier selects the correct title |
| L01 | [library-intro](../../physix-platform/tests/e2e/library-intro.spec.ts) | TC-UC02-03, TC-UC02-EXT2-02 | F03 | Apparatus lookup in VI and EN |
| L02 | [library-intro](../../physix-platform/tests/e2e/library-intro.spec.ts) | TC-UC02-EXT2-01, TC-UC02-03, TC-UC02-EXT2-03 | F03 | Mixed case, spaces and grade selection |
| L03 | [library-intro](../../physix-platform/tests/e2e/library-intro.spec.ts) | TC-UC02-04, TC-UC02-EXT2-04 | F03 | Search outside the selected grade yields an empty state |
| L04 | [library-intro](../../physix-platform/tests/e2e/library-intro.spec.ts) | TC-UC02-04, TC-UC02-EXT2-04 | F03 | Clear resets text and selected grade |
| L05 | [library-intro](../../physix-platform/tests/e2e/library-intro.spec.ts) | TC-UC02-EXT2-05 | F03 | Special and long strings then valid search |
| I01 | [library-intro](../../physix-platform/tests/e2e/library-intro.spec.ts) | TC-UC03.1.1-01, TC-UC03.2.1-01, TC-UC03.x.1-INC1-01, TC-UC03.x.1-INC1-02 | F04, F16 | Correct four apparatus items per demo |
| I02 | [library-intro](../../physix-platform/tests/e2e/library-intro.spec.ts) | TC-UC03.1.1-01, TC-UC03.2.1-01, TC-UC03.x.1-INC2-02, TC-UC03.x.1-INC2-04 | F04, F16 | Formula, angle and assumptions or meter placement |
| I03 | [library-intro](../../physix-platform/tests/e2e/library-intro.spec.ts) | TC-UC03.1.1-01, TC-UC03.2.1-01, TC-UC03.x.1-INC2-05 | F34 | Switch language and check the translated introduction |
| I04 | [library-intro](../../physix-platform/tests/e2e/library-intro.spec.ts) | TC-UC02-07, TC-UC03.1.1-02, TC-UC03.2.1-02 | F05, F17 | Back restores catalogue and Start reaches correct Guided URL |
| I05 | [library-intro](../../physix-platform/tests/e2e/library-intro.spec.ts) | TC-UC03.1.1-03, TC-UC03.2.1-06, TC-UC03.x.1-INC1-05 | F05, F17 | Seek actual video and preserve session. Only pendulum displays demo counts |
| I06 | [library-intro](../../physix-platform/tests/e2e/library-intro.spec.ts) | TC-UC03.1.1-04, TC-UC03.2.1-03, TC-UC03.1.3-06, TC-UC03.2.3-05 | F10, F23 | Both direct Open URLs redirect while locked |
| I07 | [library-intro](../../physix-platform/tests/e2e/library-intro.spec.ts) | TC-UC03.1.1-01, TC-UC03.2.1-01, TC-UC03.x.1-INC2-01, TC-UC03.x.1-INC2-03 | F04, F16 | Three objectives include manual timing or paired readings |
| P01 | [manual-counting](../../physix-platform/tests/e2e/manual-counting.spec.ts) | TC-UC03.1.2-INC3-01 | F38 | Keyboard guide with hidden and visible instructions |
| P02 | [manual-counting](../../physix-platform/tests/e2e/manual-counting.spec.ts) | TC-UC03.1.2-INC3-02 | F08, F34 | Zero, half and same-direction return |
| P03 | [manual-counting](../../physix-platform/tests/e2e/manual-counting.spec.ts) | TC-UC03.1.2-04, TC-UC03.1.2-INC3-03 | F07, F08 | Release does not start timing and 40 seconds do not stop it |
| P04 | [manual-counting](../../physix-platform/tests/e2e/manual-counting.spec.ts) | TC-UC03.1.2-07, TC-UC03.1.2-INC3-05 | F09 | Retry discards provisional time |
| P05 | [pendulum-guided](../../physix-platform/tests/e2e/pendulum-guided.spec.ts) | TC-UC03.1.3-01, TC-UC03.1.3-05 | F10, F12 | Guide preserves passed worksheet and unlock |
| P06 | [pendulum-guided](../../physix-platform/tests/e2e/pendulum-guided.spec.ts) | TC-UC03.1.2-01, TC-UC03.1.2-INC1-01, TC-UC03.1.2-INC2-05, TC-UC03.1.2-INC3-02 | F06, F07, F08 | Enter six prescribed setups, keyboard release and T timing |
| P07 | [pendulum-guided](../../physix-platform/tests/e2e/pendulum-guided.spec.ts) | TC-UC03.1.2-07, TC-UC03.1.2-INC3-05 | F09, F35 | Retry and reload keep the confirmed trial |
| P08 | [pendulum-guided](../../physix-platform/tests/e2e/pendulum-guided.spec.ts) | TC-UC03.1.3-02, TC-UC03.1.4-10 | F11, F12, F13 | N-dependent cues, t/N, restored table and plot |
| P09 | [pendulum-guided](../../physix-platform/tests/e2e/pendulum-guided.spec.ts) | TC-UC03.1.3-03 | F11 | Reject invalid N |
| P11 | [assistant-guards](../../physix-platform/tests/e2e/assistant-guards.spec.ts) | TC-UC03.1.2-INC1-03, TC-UC03.1.2-02 | F06 | Bounds accepted while incorrect targets block Run |
| P12 | [assistant-guards](../../physix-platform/tests/e2e/assistant-guards.spec.ts) | TC-UC03.1.2-INC1-04, TC-UC03.1.2-03 | F06 | Reject length and mass outside limits then recover |
| P13 | [assistant-guards](../../physix-platform/tests/e2e/assistant-guards.spec.ts) | TC-UC03.1.2-09, TC-UC03.1.2-INC2-04 | F07 | Refuse release after half-degree movement |
| P14 | [pendulum-guided](../../physix-platform/tests/e2e/pendulum-guided.spec.ts) | TC-UC03.1.2-INC1-05 | F06 | Non-numeric input shows valid bounds |
| P15 | [pendulum-guided](../../physix-platform/tests/e2e/pendulum-guided.spec.ts) | TC-UC03.1.2-INC1-02 | F06 | Slider snaps and releases near target |
| P16 | [pendulum-guided](../../physix-platform/tests/e2e/pendulum-guided.spec.ts) | TC-UC03.1.2-INC2-01 | F07, F37 | Real bob drag locks the camera until release and starts motion |
| P17 | [pendulum-guided](../../physix-platform/tests/e2e/pendulum-guided.spec.ts) | TC-UC03.1.2-INC2-03, TC-UC03.1.2-06, TC-UC05-23 | F06, F30 | Run locks length and assistant |
| P18 | [pendulum-guided](../../physix-platform/tests/e2e/pendulum-guided.spec.ts) | TC-UC03.1.2-INC2-02 | F07 | Last trial releases at five degrees |
| P19 | [pendulum-guided](../../physix-platform/tests/e2e/pendulum-guided.spec.ts) | TC-UC03.1.4-05 | F15 | Incomplete conclusions block submission |
| P20 | [pendulum-guided](../../physix-platform/tests/e2e/pendulum-guided.spec.ts) | TC-UC03.1.4-01, TC-UC03.1.3-01 | F15, F10 | Pass four groups to enter Open |
| P21 | [pendulum-guided](../../physix-platform/tests/e2e/pendulum-guided.spec.ts) | TC-UC03.1.4-01 | F34, F35 | Return to all six Guided readings after language change |
| P22 | [pendulum-guided](../../physix-platform/tests/e2e/pendulum-guided.spec.ts) | TC-UC03.1.3-07 | F11 | Count disabled after Run |
| E01 | [pendulum-guided](../../physix-platform/tests/e2e/pendulum-guided.spec.ts) | TC-UC08-01 | F32 | Preview six confirmed trials |
| E02 | [pendulum-guided](../../physix-platform/tests/e2e/pendulum-guided.spec.ts) | TC-UC08-06 | F32, F33 | Deselect one, cancel and retain Guided pass |
| E03 | [pendulum-guided](../../physix-platform/tests/e2e/pendulum-guided.spec.ts) | TC-UC08-04 | F33 | Empty selection disables download |
| E04 | [pendulum-guided](../../physix-platform/tests/e2e/pendulum-guided.spec.ts) | TC-UC08-05 | F33 | One injected browser PDF URL failure leaves preview intact |
| E05 | [pendulum-guided](../../physix-platform/tests/e2e/pendulum-guided.spec.ts) | TC-UC08-01 | F33 | Retry downloads PDF and returns to results |
| O01 | [ohms-law-guided](../../physix-platform/tests/e2e/ohms-law-guided.spec.ts) | TC-UC03.2.3-01, TC-UC03.2.4-01 | F23, F26 | Reload passed Guided assessment then enter Open |
| O02 | [ohms-law-guided](../../physix-platform/tests/e2e/ohms-law-guided.spec.ts) | TC-UC03.2.3-03, TC-UC03.2.2-INC1-04 | F18, F24 | Clear wires, refuse closing, restore sample and lock rewiring |
| O03 | [ohms-law-guided](../../physix-platform/tests/e2e/ohms-law-guided.spec.ts) | TC-UC03.2.3-02 | F24 | Open fine control reaches 12, zero and 0.2 V |
| O04 | [ohms-law-guided](../../physix-platform/tests/e2e/ohms-law-guided.spec.ts) | TC-UC03.2.3-04, TC-UC03.2.2-INC3-04 | F24 | Open provisional reading locks slider until retry |
| O05 | [ohms-law-guided](../../physix-platform/tests/e2e/ohms-law-guided.spec.ts) | TC-UC03.2.3-02, TC-UC03.2.4-01 | F23, F24, F35 | Open accepts 4 then 2 V, restores two rows and preserves Guided pass |
| O06 | [ohms-law-guided](../../physix-platform/tests/e2e/ohms-law-guided.spec.ts) | TC-UC03.2.2-02, TC-UC03.2.2-INC1-04 | F18, F19 | Six leads pending, Next blocked and switch refused |
| O07 | [ohms-law-guided](../../physix-platform/tests/e2e/ohms-law-guided.spec.ts) | TC-UC03.2.2-INC1-02, TC-UC03.2.2-INC2-05 | F18, F21 | Six sample connections and zero current with K open |
| O08 | [ohms-law-guided](../../physix-platform/tests/e2e/ohms-law-guided.spec.ts) | TC-UC03.2.2-07, TC-UC03.2.2-INC3-03 | F20 | Reject 4 V while waiting for 2 V |
| O09 | [ohms-law-guided](../../physix-platform/tests/e2e/ohms-law-guided.spec.ts) | TC-UC03.2.2-15, TC-UC03.2.2-INC3-02, TC-UC03.2.2-INC2-04 | F21, F22 | Compare provisional U and I to live meter strings with units |
| O10 | [ohms-law-guided](../../physix-platform/tests/e2e/ohms-law-guided.spec.ts) | TC-UC03.2.2-15, TC-UC03.2.2-INC3-06 | F22 | Pending values lock presets and switch without incrementing count |
| O11 | [ohms-law-guided](../../physix-platform/tests/e2e/ohms-law-guided.spec.ts) | TC-UC03.2.2-09, TC-UC03.2.2-INC3-04 | F22 | Measure again removes pending row |
| O12 | [ohms-law-guided](../../physix-platform/tests/e2e/ohms-law-guided.spec.ts) | TC-UC03.2.2-16, TC-UC03.2.2-INC3-01 | F22, F35 | Reload restores three confirmed values and discards the pending fourth |
| O13 | [ohms-law-guided](../../physix-platform/tests/e2e/ohms-law-guided.spec.ts) | TC-UC03.2.2-12 | F36 | Cancel restart keeps current step |
| O14 | [ohms-law-guided](../../physix-platform/tests/e2e/ohms-law-guided.spec.ts) | TC-UC03.2.2-10 | F19 | Changing conductor requires K open and zero supply |
| O15 | [ohms-law-guided](../../physix-platform/tests/e2e/ohms-law-guided.spec.ts) | TC-UC03.2.2-01, TC-UC03.2.2-INC3-01 | F20, F22 | Complete both prescribed series and open K to access results |
| O16 | [ohms-law-guided](../../physix-platform/tests/e2e/ohms-law-guided.spec.ts) | TC-UC03.2.4-01 | F25, F26 | Both series pass and I–U axes carry units |
| O17 | [ohms-law-guided](../../physix-platform/tests/e2e/ohms-law-guided.spec.ts) | TC-UC03.2.4-02 | F26 | Block incomplete conclusions |
| O18 | [ohms-law-guided](../../physix-platform/tests/e2e/ohms-law-guided.spec.ts) | TC-UC03.2.4-03, TC-UC03.2.4-08 | F26 | One wrong Vietnamese answer yields one flagged group then correction passes |
| A01 | [assistant-guards](../../physix-platform/tests/e2e/assistant-guards.spec.ts) | TC-UC05-16, TC-UC05-EXT1-05, TC-UC05-EXT1-01, TC-UC05-EXT1-02 | F27 | First trial hint identifies 0.50 m, 100 g and 10 degrees |
| A02 | [assistant-guards](../../physix-platform/tests/e2e/assistant-guards.spec.ts) | TC-UC05-EXT2-02, TC-UC05-EXT2-05 | F31 | Local formula explanation preserves worksheet |
| A03 | [assistant-guards](../../physix-platform/tests/e2e/assistant-guards.spec.ts) | TC-UC05-09, TC-UC05-EXT1-04, TC-UC05-EXT2-03 | F31 | Block blanks, limit length and answer offline without a fabricated reading |
| A04 | [assistant-guards](../../physix-platform/tests/e2e/assistant-guards.spec.ts) | TC-UC05-EXT3-03 | F30 | Ignore retains original length |
| A05 | [assistant-guards](../../physix-platform/tests/e2e/assistant-guards.spec.ts) | TC-UC05-EXT3-04 | F30 | Escape and reopen discard unconfirmed review |
| A06 | [assistant-guards](../../physix-platform/tests/e2e/assistant-guards.spec.ts) | TC-UC05-29, TC-UC05-EXT3-01, TC-UC05-EXT3-05 | F30 | Confirmation applies validated values and Run locks assistant |
| A07 | [accessibility-rendering](../../physix-platform/tests/e2e/accessibility-rendering.spec.ts) | TC-UC05-02 | F27 | Keyboard access and focus restoration beside bench |
| A08 | [accessibility-rendering](../../physix-platform/tests/e2e/accessibility-rendering.spec.ts) | TC-UC05-15, TC-UC05-17, TC-UC05-EXT1-02 | F27 | Ohm context updates from step one to two |
| A09 | [accessibility-rendering](../../physix-platform/tests/e2e/accessibility-rendering.spec.ts) | TC-UC05-15, TC-UC05-EXT1-01 | F27 | Circuit explanation has no apply or record action |
| R01 | [accessibility-rendering](../../physix-platform/tests/e2e/accessibility-rendering.spec.ts) | TC-UC03.1.2-11 | F39 | WebGL failure explains recovery and keeps both workspaces usable |
| B01 | [system-http](../../physix-server/tests/system-http.test.js) | TC-UC09-01 | F42 | Submit and retrieve an actual local report |
| B02 | [system-http](../../physix-server/tests/system-http.test.js) | TC-UC09-01 | F42 | Read back redacted contact details |
| B03 | [system-http](../../physix-server/tests/system-http.test.js) | TC-UC09-03 | F42 | Invalid requests consume no IDs and upper boundary succeeds |
| B04 | [system-http](../../physix-server/tests/system-http.test.js) | TC-UC09-01 | F42 | Missing ID returns 404 |
| B05 | [system-http](../../physix-server/tests/system-http.test.js) | TC-UC09-04 | F42 | No storage returns 503 for both methods |
| B06 | [system-http](../../physix-server/tests/system-http.test.js) | API | F43 | Local health metadata and unknown route cache policy |
| B07 | [system-http](../../physix-server/tests/system-http.test.js) | TC-UC05-09, TC-UC05-10 | F41 | Blank rejection, built-in answer and configured rate limit |
| P23 | [pendulum-guided](../../physix-platform/tests/e2e/pendulum-guided.spec.ts) | TC-UC03.1.4-07 | F13, F14 | Three controlled pairs match trials 1–2, 3–4 and 5–6 and each assessment passes |
| A10 | [ohms-law-guided](../../physix-platform/tests/e2e/ohms-law-guided.spec.ts) | TC-UC05-19, TC-UC05-25, TC-UC05-EXT1-01, TC-UC05-EXT3-05 | F29, F30 | Built-in hint flags provisional state and offers no action |
| A11 | [ohms-law-guided](../../physix-platform/tests/e2e/ohms-law-guided.spec.ts) | TC-UC05-EXT2-01 | F29 | Meter model explains both internal resistances while a point is pending |
| A12 | [ohms-law-guided](../../physix-platform/tests/e2e/ohms-law-guided.spec.ts) | TC-UC05-EXT2-05 | F29 | Explain I–U slope without saving the pending row |
| W01 | [ohms-law-guided](../../physix-platform/tests/e2e/ohms-law-guided.spec.ts) | TC-UC03.2.2-INC1-01, TC-UC03.2.2-INC1-05 | F18 | Follow all 12 endpoints including shared nodes to complete the virtual sample |
| W02 | [ohms-law-guided](../../physix-platform/tests/e2e/ohms-law-guided.spec.ts) | TC-UC03.2.2-INC1-03, TC-UC03.2.2-02 | F18 | First complete lead leaves five pending and cannot advance |
| W03 | [ohms-law-guided](../../physix-platform/tests/e2e/ohms-law-guided.spec.ts) | TC-UC03.2.2-INC1-02 | F18 | Clear complete manual circuit and recover with sample |
| I08 | [library-intro](../../physix-platform/tests/e2e/library-intro.spec.ts) | TC-UC03.x.1-INC1-04, TC-UC03.x.1-INC2-03 | F04, F16 | Failed walkthrough media leaves written apparatus and objectives accessible. No 3D asset claim |
| I09 | [library-intro](../../physix-platform/tests/e2e/library-intro.spec.ts) | TC-UC03.x.1-INC1-01, TC-UC03.x.1-INC1-02, TC-UC03.x.1-INC2-05 | F34 | Vietnamese equipment and model terms correspond to the correct experiment |
| I10 | [library-intro](../../physix-platform/tests/e2e/library-intro.spec.ts) | TC-UC03.x.1-INC1-05, TC-UC03.x.1-INC2-05 | F04, F16, F34 | Recover the actual movie after reload, retain English apparatus, model and objective |
| A13 | [assistant-guards](../../physix-platform/tests/e2e/assistant-guards.spec.ts) | TC-UC05-20, TC-UC05-EXT3-02 | F30 | An out-of-range free-text request does not replace the validated built-in card |
| A14 | [assistant-guards](../../physix-platform/tests/e2e/assistant-guards.spec.ts) | TC-UC05-EXT2-05, TC-UC05-EXT1-01 | F31 | Changing from formula to counting explanation retains the original worksheet |
| O19 | [ohms-law-guided](../../physix-platform/tests/e2e/ohms-law-guided.spec.ts) | TC-UC03.2.2-INC2-05, TC-UC03.2.2-08 | F21 | With open circuit the 2 V preset changes the source only and recording stays disabled |
| O20 | [ohms-law-guided](../../physix-platform/tests/e2e/ohms-law-guided.spec.ts) | TC-UC03.2.2-INC2-04, TC-UC03.2.2-07 | F20 | 4.0 V output remains distinct from required 2 V target |
| O21 | [ohms-law-guided](../../physix-platform/tests/e2e/ohms-law-guided.spec.ts) | TC-UC03.2.2-INC2-03, TC-UC03.2.3-02 | F24 | Shared source control displays upper bound 12.0 V in Open mode |
| G01 | [curriculum](../../physix-platform/tests/e2e/curriculum.spec.ts) | TC-UC02-EXT1-01 | F02 | All 17 cards occur once across Grades 10–12 in textbook chapter order |
| G02 | [curriculum](../../physix-platform/tests/e2e/curriculum.spec.ts) | TC-UC02-EXT1-02, proposed TC-UC02-08 revision | F02, F03 | Grade 11 / Chapter IV shows two cards including Lesson 23. Search narrows the list, language switching retains the chapter and changing grade resets the chapter |
| G03 | [curriculum](../../physix-platform/tests/e2e/curriculum.spec.ts) | TC-UC02-EXT1-03 | F02 | Reload keeps Grade 10 and invalid stored grades fall back to all |
| G04 | [curriculum](../../physix-platform/tests/e2e/curriculum.spec.ts) | TC-UC02-EXT1-04 | F02 | Grade 6 shows an unavailable state with no launch links and an exit to Grade 11 |
| G05 | [curriculum](../../physix-platform/tests/e2e/curriculum.spec.ts) | TC-UC02-EXT1-05 | F02 | Aborted curriculum request offers a successful retry with query and grade intact |
| V01 | [camera-help](../../physix-platform/tests/e2e/camera-help.spec.ts) | UC03.1.2, UC03.2.2 | F37 | Both 3D views rotate, pan within bounds, zoom and return to the initial view |
| H01 | [camera-help](../../physix-platform/tests/e2e/camera-help.spec.ts) | UC02, SCRUM-35 | F40 | Student and teacher guides in VI and EN cover both labs. FAQ items use bold questions and separate answer paragraphs. Returning to Library retains the selected chapter and search |
| H02 | [camera-help](../../physix-platform/tests/e2e/camera-help.spec.ts) | UC02, SCRUM-35 | F40 | The direct Teacher Guide link works at 390 px, survives a language switch and reload, and keeps the Ohm demo and the six-trial table reachable without horizontal overflow |
| D01 | [deployment](../../physix-server/scripts/check-deployment.mjs) | API | F43 | SPA and deep link load the same immutable script |
| D02 | [deployment](../../physix-server/scripts/check-deployment.mjs) | API | F43 | Public health returns release metadata and JSON with no-store |
| D03 | [deployment](../../physix-server/scripts/check-deployment.mjs) | API | F43 | Allowed origin receives CORS permission and an unrelated origin does not |
| D04 | [deployment](../../physix-server/scripts/check-deployment.mjs) | API | F43 | Unknown API returns JSON 404 with expected headers |
