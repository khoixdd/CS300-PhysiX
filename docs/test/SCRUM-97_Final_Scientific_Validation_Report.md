# SCRUM-97 — Final scientific validation

## 28 December 2026 · Review update

**[SCRUM-97](https://physix.atlassian.net/browse/SCRUM-97) · In Review · Nguyễn Văn Lê Bảo · Requested reviewer Võ Quốc Linh**

Bảo submitted the validation package in [PR #16](https://github.com/khoixdd/CS300-PhysiX/pull/16), merged at `d4ea71a`. [Khôi acknowledged the handoff](https://physix.atlassian.net/browse/SCRUM-97?focusedCommentId=10100) on 11 December. [Bảo shared the report, reference data and logs with Linh](https://physix.atlassian.net/browse/SCRUM-97?focusedCommentId=10259) on 28 December. The [PA5 system report](<../../Project Assignments/PA5/PhysiX_System_Test_Report.md>) cites the results and lists SCI-97-01 and SCI-97-02 as closed. **Final scientific approval is still pending for both labs.**

### Pendulum · P24 and manual counting

On [4bc5508](evidence/SCRUM-103-2026-12-27/extra/observations/P24.json), repeating 10° in trial 6 could unlock Open Lab. The [fix](https://github.com/khoixdd/CS300-PhysiX/commit/c185b8e) checks the recorded release magnitude against each target. The solver and the 5% period and pair limits are unchanged. A valid period alone cannot establish that the student changed the angle.

[Production retest](https://physix.atlassian.net/browse/SCRUM-97?focusedCommentId=10406) on 28 December, `c185b8e`, signed-in Edge InPrivate 159.0.4402.78, Vietnamese UI, two fresh tabs. Both attempts retained all six records after refresh.

| Trial 5 → 6 | Measurements | Pairs | Conclusions | Open Lab after refresh | Retest |
| --- | ---: | ---: | ---: | --- | --- |
| 10° → 10° | 5/6 | 3/3 | 4/4 | Direct access blocked | Pass |
| 10° → 5° | 6/6 | 3/3 | 4/4 | Accessible | Pass |

The negative case passed because the application rejected trial 6. Keep these [two retests](SCRUM-32_Execution_2026-12-28.md) separate from the original failure.

[Bảo’s local boundary checks](https://physix.atlassian.net/browse/SCRUM-97?focusedCommentId=10374) on `c185b8e` support ±0.25°, half a keyboard increment. Trials 1–5 allow magnitudes from 9.75° to the 10° drag limit. Trial 6 accepted 4.75° and 5.25° on either side of vertical and rejected 4.74°, 5.26° and 10°. A rejected 5.251° can still display as 5.25°. Compare 5.250° and 5.251° on both sides of vertical on the demo build and check that the message explains which way to move the bob. The two production cases above did not cover this boundary.

**Pendulum finding.** The [reference periods and counting instructions](SCRUM-19_20_Pendulum_References.md) agree with the model. P24 now distinguishes a valid change in angle from a repeat. The automated retest cannot establish a learner’s counting skill. For OBS-97-01, the 6 December Edge drag failed before timing began, so that attempt provides no period measurement. The [18 December Edge retest](evidence/SCRUM-104-2026-12-18/README.md) passed direct drag, release, Retry and the six-trial flow on `3d77aef` at 1600 × 1000. **OBS-97-01 remains open** pending comparison with the original environment by Bảo and Linh.

### Ohm’s Law · precision and instrument assumptions

**Ohm’s Law finding.** The [SCRUM-88 reference comparison](SCRUM-88_Ohm_References.md) accounts for the 198.9 mA observed in O23 with X at 4 V. The later circuit diagnosis preserves the standard circuit equations. The ideal and realistic values differ because the latter includes the meters and leads. The 0.11 Ω series term assumes the standard six-wire circuit. Linh’s [O23 observation](https://physix.atlassian.net/browse/SCRUM-97?focusedCommentId=10152) supports that example. Acceptance of the model assumptions and full measurement series still needs a recorded review.

### Review record

Bảo and Linh should reconcile OBS-97-01 and the rounded angle feedback. Linh should record a decision for each experiment, the reviewed build and any remaining limitations in [SCRUM-97](https://physix.atlassian.net/browse/SCRUM-97) and the [SCRUM-32 execution record](SCRUM-32_Execution_2026-12-28.md). No new browser or application test run is claimed here.

---

## Original validation record · 6 December 2026

The status, working branch, comments, checklist and delivery state below describe the original run before the merge. The 28 December update supersedes those workflow details and preserves the original verdicts.

| Field | Value |
| --- | --- |
| Issue | [SCRUM-97](https://physix.atlassian.net/browse/SCRUM-97), In Progress (unchanged) |
| Assignee verified through Jira | Bảo Nguyễn Văn Lê, account `712020:4ac000ad-3df8-4aa7-b935-8e4e3f702a50` |
| Reviewer requested by issue | Võ Quốc Linh |
| Validation date | 2026-12-06 |
| Base | `main`, `bbfd2e1`, fetched and confirmed equal to `origin/main` |
| Working branch | `feature/SCRUM-97-final-scientific-validation`; uncommitted changes |
| Conclusion | Automated scientific checks pass after the precision correction. Final scientific approval is **pending**, with an unresolved baseline 3D interaction failure. |

### Scope and Jira context

Jira was queried using the verified account ID, without a status filter. All ten assigned issues were retrieved, including descriptions and mapped custom fields; comments were separately requested for each issue (zero comments on all ten). No issue has explicit issue links. SCRUM-97 has no parent Epic or explicit blockers. The practical prerequisites are the completed pendulum model/reference work (SCRUM-19/20) and Ohm solver (SCRUM-88); their Jira status is Done. Human review and inclusion in Linh's final Test Report remain external dependencies.

| Issue | Title | Status | Jira priority |
| --- | --- | --- | --- |
| SCRUM-97 | [S5] Perform Final Scientific Validation of Both Experiments | In Progress | Medium |
| SCRUM-88 | [S4] Implement Ohm's Law Physics Solver and Reference Tests | Done | Medium |
| SCRUM-20 | [PA3] Prepare physics reference tests | Done | Medium |
| SCRUM-19 | [PA3] Implement the first experiment physics model | Done | High |
| SCRUM-65 | PhysiX_Project_Plan.docx | Done | Medium |
| SCRUM-64 | In PhysiX_Vision.docx | Done | Medium |
| SCRUM-63 | In PhysiX_UseCase_Specs.docx | Done | Medium |
| SCRUM-79 | [PA2] Rewrite the Non-Functional Requirements in Vision file | Done | Medium |
| SCRUM-48 | [PA2] Specify measurement/analysis, verifiable NFRs & estimates (Bao) | Done | Medium |
| SCRUM-76 | [PA2] Inventory Grade 11 KNTT experiments — chapters 3–4 | Done | High |

SCRUM-63/64/65 are subtasks of SCRUM-48; their separate descriptions are absent. SCRUM-48 covers measurement use cases, scientific evidence, testable NFRs and estimates; SCRUM-79 refines the NFR acceptance wording; SCRUM-76 covers textbook inventory. Those completed historical artifacts were not rewritten. SCRUM-19/20/88 are exercised again by this validation rather than reopened.

SCRUM-97's description says **High / December 10**, while its structured fields say **Medium / 2026-12-09**. Neither was changed. No Jira status, comment, assignment or issue was written, and no message was sent to another member.

### Requirements and independent references

Requirements were checked in the existing PA4 Vision v2.6 and Use-Case Specification v3.0, the [SAD v2.7](<../../Project Assignments/PA5/04_Rup_Sad/PhysiX_SAD_v2.7.md>), the [pendulum model](../../physix-platform/docs/physics/simple-pendulum-model.md), and the [SCRUM-96 integration report](SCRUM-96_Ohms_Law_Validation_Report.md). Existing PA4 Word artifacts were read without rewriting or exporting them. The canonical shared location of `PHYSIX_PA2_SKILL.md` remains unverified; no new repository link was invented.

**Pendulum:** massless, inextensible string; point bob; planar motion; no damping; fixed gravity 9.8 m/s². The solver integrates θ″ = −(g/l) sin θ at 1 ms. Length is 0.20–1.50 m, mass 0.050–0.200 kg, and release magnitude 1–10 degrees. Measurements use the manual stopwatch interval divided by the requested oscillation count (ten in Guided). It is not an automatic cycle counter.

The fixed [pendulum reference dataset](../../physix-platform/tests/fixtures/SCRUM-97-pendulum-reference.json) was calculated separately from the production code: T_small = 2π√(l/9.8), and T_exact = 4√(l/9.8) ∫₀^(π/2) [1 − sin²(θ₀/2) sin²φ]⁻¹/² dφ, evaluated with composite Simpson integration over 4096 equal intervals using Python's standard `math` module. This differs from the production arithmetic–geometric-mean implementation. No production reference function generated the fixture.

Solver acceptance is within 1% of the small-angle reference over the supported domain; the existing numerical test contract additionally checks 0.01% against the nonlinear exact reference. The scripted operator stops at the nearest 1 ms to ten exact periods, so |t_actual − 10T_exact| ≤ 0.501 ms, including floating-point allowance. This is a test input policy, not a claim about human counting or reaction time. Individual and controlled-pair Guided deviations must each be ≤5%, on unrounded values.

**Ohm's Law:** ohmic X = 20 Ω and Y = 100 Ω at fixed temperature; DC source 0–12 V, with prescribed settings 2, 4, 6, 8 and 10 V. The ammeter is in series and voltmeter parallel. In realistic mode R_A = 0.05 Ω, R_V = 10 MΩ, and the implemented lumped wire assumption is six × 0.01 Ω in series. Thus R_p = 1/(1/R + 1/R_V), I_A = V_source/(R_p + 0.11 Ω), U_V = I_A R_p, and I_mA = 1000 I_A. The ideal mode has R_A = 0, infinite R_V, and zero wire burden, giving I = V_source/R and U = V_source exactly, up to floating-point arithmetic.

The [Ohm reference dataset](../../physix-platform/tests/fixtures/SCRUM-97-ohms-reference.json) contains all ten settings in both modes (20 rows), generated independently using those equations and Python floats, with no production imports. A 1e-12 relative arithmetic allowance compares solver/recordings to this fixture; this is a regression precision allowance, not a new product accuracy requirement. U/I and R_fit = ΣUI/ΣI² must each be within 5% of nominal. Zero-current ratios are undefined (`null`), never fabricated as 0 Ω. The meter reads total branch current, including voltmeter current, so its realistic U/I is R_p, not exactly R.

The existing wire model is a lumped approximation rather than a general circuit-network solver. Invalid-circuit readings are diagnostic states and cannot be committed as valid measurements. These limits should be included in human scientific review.

### Integrated verification and comparisons

The new [33-check integration suite](../../physix-platform/tests/integration/finalScientificValidation.test.tsx) drives actual experiment actions and confirmed snapshots, session serialization/validation, real table components and SVG graphs without mounting a Three.js scene. It checks independent answer keys, deterministic repeated inputs, zero/nonfinite/boundary inputs, immutable rows, unchanged values after formatting, and the resistance threshold just below/above 5%. Existing scientific suites additionally cover energy conservation, frame-rate independence, faults, conversions and workflow errors.

The [execution comparison log](evidence/SCRUM-97/comparisons.log) contains full expected-versus-actual tables. Selected pendulum results are shown below; the deviation column compares the measured period to the small-angle reference used in assessment.

| Trial | l (m) | m (g) | Angle (degrees) | Exact reference (s) | Recorded t/10 (s) | Assessment deviation (%) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 0.50 | 100 | 10 | 1.421933628 | 1.421900000 | 0.188349 |
| 2 | 1.00 | 100 | 10 | 2.010917821 | 2.010900000 | 0.189831 |
| 3 | 0.80 | 50 | 10 | 1.798619578 | 1.798600000 | 0.189628 |
| 4 | 0.80 | 200 | 10 | 1.798619578 | 1.798600000 | 0.189628 |
| 5 | 0.80 | 100 | 10 | 1.798619578 | 1.798600000 | 0.189628 |
| 6 | 0.80 | 100 | 5 | 1.796050625 | 1.796100000 | 0.050368 |

All six solver periods meet both reference thresholds. The controlled-pair required ratios are √2, 1 and 1. A deliberately inconsistent mass pair passes individual checks but fails its pair check and the overall assessment.

| Conductor | Source (V) | Reference U (V) | Actual U (V) | Reference I (A) | Actual I (A) |
| --- | --- | --- | --- | --- | --- |
| X | 2 | 1.989060147 | 1.989060147 | 0.0994532063 | 0.0994532063 |
| X | 4 | 3.978120295 | 3.978120295 | 0.1989064125 | 0.1989064125 |
| X | 6 | 5.967180442 | 5.967180442 | 0.2983596188 | 0.2983596188 |
| X | 8 | 7.956240589 | 7.956240589 | 0.3978128251 | 0.3978128251 |
| X | 10 | 9.945300737 | 9.945300737 | 0.4972660314 | 0.4972660314 |
| Y | 2 | 1.997802395 | 1.997802395 | 0.0199782237 | 0.0199782237 |
| Y | 4 | 3.995604791 | 3.995604791 | 0.0399564475 | 0.0399564475 |
| Y | 6 | 5.993407186 | 5.993407186 | 0.0599346712 | 0.0599346712 |
| Y | 8 | 7.991209582 | 7.991209582 | 0.0799128949 | 0.0799128949 |
| Y | 10 | 9.989011977 | 9.989011977 | 0.0998911187 | 0.0998911187 |

The realistic ratio and fitted resistance are approximately 19.99996000008 Ω (X) and 99.99900001000 Ω (Y), each within 5% of nominal. In ideal mode the ten currents are exactly the V/R references within the arithmetic allowance. Table presentation retains its own rounding; full raw precision is retained in recordings and graph coordinates.

### Defects, changes and retests

| ID | Finding and scope | Ownership / result |
| --- | --- | --- |
| SCI-97-01 | The Ohm solver rounded U, I, mA and power before recording; A and mA were rounded independently. At X / 2 V, the baseline stored 1.989 V, 0.09945 A and 99.45 mA instead of retaining the computed quantities. This violates the no-display-rounding-in-storage criterion. | Fixed within Bảo's SCRUM-97: retain numeric outputs; derive mA from A. [Before-fix](evidence/SCRUM-97/before-fix.json): 11 failed / 22 passed. [After-fix](evidence/SCRUM-97/after-fix.json): 33 passed. Existing UI formatting is preserved. Previously stored rounded sessions remain readable; lost precision cannot be reconstructed retrospectively. |
| SCI-97-02 | Ideal mode used a finite 1e12 Ω voltmeter approximation. Once premature rounding is removed, this adds unintended loading. | Corrected to R_p = R explicitly in ideal mode. All ten ideal reference rows are tested. |
| OBS-97-01 | Existing Playwright direct 3D bob-drag test does not reach Start timer in Edge on this machine; the bob remains armed at 0 degrees. This observation does not establish a solver defect or its root cause. | Unresolved. Reproduced with the original HEAD solver and a fresh production build: [baseline run](evidence/SCRUM-97/playwright-baseline-drag.json). [Patched run](evidence/SCRUM-97/playwright.json): same failure, three other workflows pass. No fix or Jira assignment was fabricated. Team triage/assignment is pending; scene and browser-test ownership must be coordinated. |

The only production change is in `simulation-core/solvers/electrical/ohmsLawSolver.ts`. No scene, workflow gating, assessment thresholds, UI copy, provider integration, schema or dependency declaration changed. This avoids overlapping other members' implementation work. The Sprint 5 history since `mvp-1.0` was reviewed for domain/core/store changes: the relevant later commit adds pendulum session persistence and assistant infrastructure; full-session restoration and raw-value preservation are covered here.

### Execution evidence and reproduction

Environment: Windows, Node **22.15.0** supplied through `npx --package=node@22.15.0 --call`, npm 11.20.0, committed lockfile (`npm ci`), Vitest 5.0.5, Playwright 1.64.1, installed Microsoft Edge. This is correctness evidence, not a performance benchmark or cross-browser certification.

| Check | Result / evidence |
| --- | --- |
| New integrated validation | 33 passed; [after-fix JSON](evidence/SCRUM-97/after-fix.json), [comparison log](evidence/SCRUM-97/comparisons.log) |
| Full frontend Vitest suite | 174 passed, 0 failed; [full-suite JSON](evidence/SCRUM-97/full-suite.json) |
| ESLint | Pass after sorting the new test's imports |
| TypeScript / production build | `npm run build` (`tsc -b && vite build`) passes |
| Formatting | Targeted Prettier check of changed TypeScript files passes |
| Existing browser workflows | 3 passed, 1 failed; [Playwright JSON](evidence/SCRUM-97/playwright.json). Full Ohm Guided flow, six-trial pendulum flow and direct Open Lab guard pass; direct 3D drag fails on baseline too. |

From `physix-platform/`, with Node 22.15.0 active:

```powershell
npm ci
npm test -- --reporter=json --outputFile=../docs/test/evidence/SCRUM-97/full-suite.json
npm test -- tests/integration/finalScientificValidation.test.tsx --reporter=json --outputFile=../docs/test/evidence/SCRUM-97/after-fix.json
node node_modules/vitest/vitest.mjs run tests/integration/finalScientificValidation.test.tsx --silent=false --disableConsoleIntercept --reporter=verbose
npm run lint
npm run build
node node_modules/prettier/bin/prettier.cjs --check tests/integration/finalScientificValidation.test.tsx src/simulation-core/solvers/electrical/ohmsLawSolver.ts
```

Browser execution used an external temporary Playwright config importing the repository config, overriding `use.channel` to `msedge`, and setting absolute `testDir` and `webServer.cwd` to the application package. Command: `node node_modules/@playwright/test/cli.js test --config=<temporary-config> --reporter=json ohms-law-guided.spec.ts pendulum-guided.spec.ts`. `PLAYWRIGHT_JSON_OUTPUT_FILE` selected the evidence path. Production preview was built locally; no deployment or external API mutation was performed. The baseline retest replaced only the newly edited solver with its HEAD version temporarily, then restored its exact patched bytes in `finally`.

Initial setup attempts encountered a nested `npm exec` argument error and a temporary-config web-server working-directory error; neither ran application tests. Corrected commands above produced the recorded results. A focused scientific rerun made during the temporary baseline comparison also reproduced the same 11 rounding failures; `comparisons.log` was subsequently regenerated against the restored fix. No failed run is claimed as passing.

Existing warnings remain: Vite native-config compatibility notices, a minified 3D chunk over 500 kB, and npm's 12 dependency advisories (9 moderate, 2 high, 1 critical). No audit fix or dependency upgrade was attempted. Backend code is unchanged; backend tests, performance benchmarking, Firefox/Safari and production deployment were not run for this task.

### Acceptance checklist and review record

| SCRUM-97 acceptance criterion | Evidence / disposition |
| --- | --- |
| Six Guided pendulum configurations | Fixed fixture, actual simulation/stopwatch/confirmation loop; pass |
| Pendulum reference tolerance | ≤1% small-angle and <0.01% exact checks; pass |
| Individual and controlled-pair assessment | Six individual / three pair checks, inconsistent-pair negative case and independent conclusion key; pass |
| X and Y at five prescribed voltages | Twenty fixture cases across ideal and realistic modes; ten actual recorded points per mode; pass |
| Approved instrument assumptions and equations | R_A/R_V and DC calculations verified; lumped wire approximation explicitly disclosed for reviewer confirmation |
| Ohm calculation and resistance tolerances | Each U/I and fitted R within 5%; threshold-neighbour and zero-current cases; pass |
| Identical inputs give identical outputs | Repeated solver inputs/simulation runs; pass within this runtime; no cross-engine bitwise claim |
| Correct units and conversions | SI datasets, exact A-to-mA conversion, displayed kg-to-g conversion and existing conversion tests; pass |
| Display rounding preserves stored data | SCI-97-01 fixed; frozen rows and serialized/restored data retain raw values; pass |
| Graphs represent recorded measurements | Actual SVG coordinates checked against raw records; existing browser result flows pass |
| Physics independent of rendering | Domain/core tests execute without a Three.js scene; pass |
| Defects documented, assigned and retested | SCI-97-01/02 fixed and retested within assigned task. OBS-97-01 documented and baseline-retested; team assignment/root-cause resolution pending |
| Both experiments have documented scientific approval | **Pending human approval**, including model/wire assumptions and unresolved interaction observation |
| Results provided to Linh for final Test Report | Review package prepared here; **delivery/acknowledgement pending**. No message sent or delivery claimed |

| Review item | Reviewer / status |
| --- | --- |
| Scientific model and numeric validation | Bảo Nguyễn Văn Lê — prepared by automation on the assigned branch; human review not asserted |
| Final scientific approval of both experiments | Võ Quốc Linh / designated content expert — pending; no signature recorded |
| Integration into final Test Report | Võ Quốc Linh — pending; cite this branch's eventual reviewed commit, not the unchanged base commit |

This package is ready for review. SCRUM-97 remains In Progress, and final release approval is not granted by these automated results.
