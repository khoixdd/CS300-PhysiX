# SCRUM-101 system and UI tests

## 17 December 2026 integrated run

Tested `ac8b09300079ed4a575e6910b98c482b591b7dfa` on `feat/scrum-101-system-tests` after merging PR #18 and `main` at `5e7b6c2`. Environment: Windows, Node 24.11.1, Playwright 1.64.1, headless Edge 159.0.4402.55 and a local production preview. The public GET checks used the separate deployed build `5e7b6c2`.

| Run | Command | Result |
|---|---|---|
| Build and lint | `npm run build`, `npm run lint` in `physix-platform` | Passed |
| Frontend | `npm test -- --maxWorkers=1` in `physix-platform` | [461 passed](evidence/SCRUM-101/integrated-dec17/frontend.txt). The first run at default concurrency had 460 passes and one failure: T-AI-01 recorded 220.86 ms against the 200 ms loading threshold. The one-worker rerun passed all tests. |
| Backend | `node --test tests/*.test.js tests/generated/*.js` in `physix-server` | [96 passed](evidence/SCRUM-101/integrated-dec17/backend.txt) |
| System/UI | `npm run test:e2e -- --reporter=list` with `PHYSIX_E2E_CHANNEL=msedge` and `PHYSIX_E2E_BASE_URL` pointing to the local preview | [41 passed, 1 skipped](evidence/SCRUM-101/integrated-dec17/browser.txt). The skipped placeholder walkthrough duplicates existing Guided coverage. |
| AI integration | `npm run test:e2e:ai -- --reporter=list` with `PHYSIX_E2E_CHANNEL=msedge` | [5 passed](evidence/SCRUM-101/integrated-dec17/ai.txt) through the real browser and PhysiX backend with a local provider stub. Checks covered both labs, suggestions, provider failure, timeout and stale replies. |
| Public read-only checks | `node scripts/check-deployment.mjs` in `physix-server` | [4 passed](evidence/SCRUM-101/integrated-dec17/deployment.txt) for the SPA route, health, CORS and API 404. |

**F40 · H01/H02.** The Help page opens from the header and provides Student and Teacher guides. The bilingual browser check covers both experiments, timing, circuit controls, the six-trial table, captions and FAQ layout. Returning to Library keeps the chapter and search. The Teacher Guide deep link survives an English-language reload at 390 × 844 without horizontal overflow. Screenshots: [Vietnamese guide](evidence/SCRUM-101/integrated-dec17/help-vi.png), [English guide](evidence/SCRUM-101/integrated-dec17/help-en.png), [Vietnamese FAQ](evidence/SCRUM-101/integrated-dec17/faq-vi.png), [English FAQ](evidence/SCRUM-101/integrated-dec17/faq-en.png), [mobile Teacher Guide](evidence/SCRUM-101/integrated-dec17/teacher-mobile.png).

**F02/F03 · G01–G05, L02–L04.** Grades 10–12 group all 17 catalogue cards once in curriculum order. Grade 11 / Chapter IV shows two cards, including Lesson 23 (Ohm’s Law). Searching for Lesson 23 narrows the results to one. Switching language retains Chapter IV, switching to Grade 10 resets the chapter, and clearing restores all 17 cards. Reload, an unavailable grade, an interrupted curriculum request and an empty search result were also exercised. Screenshots: [Grade 11 / Chapter IV](evidence/SCRUM-101/integrated-dec17/grade-11.png), [no matches](evidence/SCRUM-101/integrated-dec17/no-match.png).

**Proposed workbook revision · TC-UC02-08.** Replace the topic and availability controls in the old case with Grade 11 → Chapter IV → search Lesson 23 → change grade → clear filters. Expected results are two matching cards, one matching card after search, a reset chapter on grade change and all 17 cards after clearing. Keep the availability badges covered by the catalogue test. This records the executable replacement and observed results. The team workbook still needs the corresponding edit.

Functional coverage remains **41/43 (95.35%)** in the [traceability matrix](SCRUM-101_Traceability.md). F28/F29 still need real-provider execution. Linh’s review of the mapping and evidence remains pending.

## 16 December 2026 update

Local work on feat/scrum-101-system-tests at 87f44f6 plus uncommitted changes. The [current matrix](SCRUM-101_Traceability.md) credits 41/43 features (95.35%) across 104 behavior groups. F28 and F29 remain outside the numerator. This estimate combines the local UI and HTTP tests with read-only checks against the existing public release. Linh's review is pending.

| Area | Evidence and scope |
|---|---|
| Library | [Grade and chapter selection](evidence/SCRUM-101/grade-11-dec16.png) and [empty state](evidence/SCRUM-101/no-match-dec16.png). The topic chips and availability checkbox were removed by request. The old TC-UC02-08 behavior is superseded. Status badges, grade selection, chapter selection and text search remain. |
| F37 | [Pendulum orbit](evidence/SCRUM-101/pendulum-orbit-dec16.png), [reset](evidence/SCRUM-101/pendulum-reset-dec16.png), [Ohm orbit](evidence/SCRUM-101/ohms-law-orbit-dec16.png) and [reset](evidence/SCRUM-101/ohms-law-reset-dec16.png). Pointer and wheel input exercised both benches. The existing scene getter supplied positions, distances and targets without lifting control limits. The bob drag check verifies camera lock, unchanged position and release. The policy on panning during timed measurement remains a separate scope decision. |
| F40 | [Vietnamese help](evidence/SCRUM-101/help-vi-dec16.png) and [English help](evidence/SCRUM-101/help-en-dec16.png) at 1366 × 768. Keyboard and button dismissal retained grade and chapter. The text covers manual timing, circuit wiring, readings, camera gestures and retention. |
| F43 | [Four public GET checks](evidence/SCRUM-101/deployment-dec16.txt) passed for the SPA shell, deep link, immutable script, public health, release, CORS and JSON 404 response. Public release 08d87e0a0d47196a933742734099f4a8057b8909 reported storage none. No deployment, write or provider call was made. |

The first extended zoom test [failed](evidence/SCRUM-101/camera-regression-dec16.txt) when the pendulum target reached 2.500379 m against the 2.5 m limit. The change now enforces bounds after damped frames and input completion. The same tolerance applies on rerun.

[Frontend](evidence/SCRUM-101/frontend-dec16.txt) passed 417 tests and [backend](evidence/SCRUM-101/backend-dec16.txt) passed 23. Build and lint passed. [Full Edge run](evidence/SCRUM-101/browser-dec16.txt) passed 40 tests with no retries and the one duplicate MVP placeholder skipped. The Cypress classroom check and performance measurement script were updated for the removed controls and syntax checked separately. Neither contributed to coverage.

Run from physix-platform on Windows with Node 24.11.1 and Edge 159.0.4402.55. The final command requires internet access and reads the current deployment.

```powershell
npm.cmd run lint
npm.cmd test
npm.cmd --prefix ../physix-server test
$env:PHYSIX_E2E_CHANNEL='msedge'
npx.cmd playwright test --reporter=list --output=reports/s101-verified16
node ../physix-server/scripts/check-deployment.mjs
```

## 14 December 2026 checkpoint

14 December 2026. This update supersedes the initial pendulum checkpoint below. The working tree on feat/scrum-101-system-tests uses 87f44f6 with local application and test changes. Windows, Node 24.11.1, Playwright 1.64.1 and headless Edge 159.0.4402.55. The local Vite production build used the default 1600 × 1000 viewport, 1440 × 810 for manual wiring and the other viewport overrides in the specs. No deployed backend, real provider or production reports were used.

See [the scenario and feature matrix](SCRUM-101_Traceability.md) for 98 checked behaviors, 127 related case IDs and 43 feature entries. The working estimate is **38/43 (88.37%)**. The minimum scenario count has supporting checks for **25/25 units** before review. The workbook references describe related behavior and do not establish full manual case execution. For example, the Open source range test exercises the shared control, and the unavailable media test checks a failed walkthrough rather than a failed 3D asset. The formula checks do not validate all numerical tolerances. F29 and F43 are excluded from the numerator despite partial evidence. F28, F37 and F40 have no credited execution.

| Run | Actual result |
|---|---|
| Build and ESLint | Passed. Vite reported a configuration migration warning and large chunks. |
| [Frontend](evidence/SCRUM-101/frontend.txt) | 417 passed |
| [Backend](evidence/SCRUM-101/backend.txt) | 23 passed including the [7 HTTP checks](evidence/SCRUM-101/http.txt) |
| [Grade and chapter update](evidence/SCRUM-101/grade.txt) | 17 passed including G01–G05. This focused rerun overlaps the earlier full suite. |
| [Earlier complete browser suite](evidence/SCRUM-101/browser.txt) | 32 passed, zero failed, zero retries. One placeholder MVP walkthrough intentionally skipped because the catalogue and pendulum specs implement it. |

Run from physix-platform with dependencies installed, Edge available and port 5173 free. Playwright builds and serves the app. All HTTP checks use real loopback listeners, isolated temporary JSON files and explicit test configurations. The no-storage case passes a null store. The rate limit is two requests for the fixture only.

```powershell
npm.cmd run build
npm.cmd run lint
npm.cmd test
npm.cmd --prefix ../physix-server test
node --test ../physix-server/tests/system-http.test.js
$env:PHYSIX_E2E_CHANNEL='msedge'
npx.cmd playwright test --reporter=list --output=reports/s101-complete
npx.cmd playwright test --reporter=list curriculum catalog library-intro locale --output=reports/grade-review
```

Evidence includes [empty results](evidence/SCRUM-101/no-match.png), [pendulum](evidence/SCRUM-101/simple-pendulum.png), [Ohm](evidence/SCRUM-101/ohms-law.png), [manual wiring](evidence/SCRUM-101/manual-wiring.png), [Open points](evidence/SCRUM-101/ohm-open.png), [assistant](evidence/SCRUM-101/assistant.png) and [PDF recovery](evidence/SCRUM-101/export.png).

The first lookup of voltmeter returned zero cards. Indexing apparatus names fixed it. A review button unmounted and lost focus before Escape. Focus now moves to the first available action when review changes. Other interim problems included a TypeScript field type, overlapping preview lifetimes, a missing timer button on rejected release, and ambiguous meter selectors matching table cells. The final run used a single preview and scoped locators. Browser media failure and PDF URL failure are deliberate test inputs.

### Source reconciliation and remaining work

The four local files in Project Assignments/PA5/Huy were read without edits. The workbook PhysiX_Test_Cases_2 (1).xlsx, sheet Test cases, has 693 Not Run entries. Compared by ID and columns A–E, 46 supplied cases are new or changed relative to PA4. All 122 referenced IDs exist in this supplied version. The Test Plan, Use Case Specification v3.0 and Vision v2.6 cover broader product requirements. The PA5 matrix defines the active automated scope.

The [grade filter](evidence/SCRUM-101/grade-11.png) adds coverage for TC-UC02-EXT1-01 through -05. The implementation keeps all 17 cards on first use to match TC-UC02-01. It uses a chapter selector, a coming-soon state for Grades 6–9 and a retryable curriculum index. These differ from the Grade 6 default, expandable tree and placeholder cards described in UC02. G03 checks reload in the same browser, not browser process restart. The pendulum is a Chapter I activity with no assigned lesson number. The chapter and lesson order follows the Kết nối tri thức indexes for [Grade 10](https://www.vietjack.com/vat-li-10-kn/index.jsp), [Grade 11](https://www.vietjack.com/vat-li-11-kn/index.jsp) and [Grade 12](https://www.vietjack.com/vat-li-12-kn/index.jsp). Live provider evidence, learner observation, scientific sign-off and Linh's review remain separate.

## Earlier pendulum checkpoint


14 December 2026 · Huy · review pending with Võ Quốc Linh. First increment against the [PA5 matrix](../../Project%20Assignments/PA5/PhysiX_PA5_Scope_and_Acceptance_Matrix.md). Application baseline 87f44f6 plus local test changes on feat/scrum-101-system-tests. Windows, Node 24.11.1, Playwright 1.64.1, headless Edge 159.0.4402.55, local production preview.

From physix-platform with dependencies installed and port 5173 free, run in PowerShell

```powershell
npm.cmd run build
npm.cmd run lint
npm.cmd test
$env:PHYSIX_E2E_CHANNEL='msedge'
npx.cmd playwright test --reporter=list --output=reports/s101-initial
npx.cmd playwright test --reporter=list pendulum-guided --output=reports/s101-final
```

## Traceability for this increment

[M](../../physix-platform/tests/e2e/manual-counting.spec.ts) and [G](../../physix-platform/tests/e2e/pendulum-guided.spec.ts) identify the executable specs. TC references identify the related PA4 workbook cases, not a claim that the entire original case was repeated. P01–P02 are additional SCRUM-95 guidance checks. Repeated languages, N values and six prescribed trials are data variants. A row describes one behavioral assertion group.

| ID / spec | UC and related case | Feature | Expected behavior checked |
|---|---|---|---|
| P01 M keyboard | UC03.1.2-INC3, SCRUM-95 | F38 | Enter and Space expand and collapse the guide with instructions shown and hidden. The stopwatch stays at zero and direct Open entry remains guarded. |
| P02 M phase reference | UC03.1.2-INC3, SCRUM-95 | F08, F34 | The guide labels 0 → right, half ← and 1 → right. It explicitly skips the reverse crossing and calls for a manual stop at 10. |
| P03 M timing | TC-UC03.1.2-04, TC-UC03.1.2-INC3-03 | F07, F08 | Release and guide use leave the clock at zero. After T and 40 additional seconds with the guide open, Stop stays enabled and the reading exceeds 40 s. |
| P04 M Retry | TC-UC03.1.2-07, TC-UC03.1.2-INC3-05 | F09 | Explicit T freezes time. Opening the guide preserves it. Retry clears the provisional value without confirming it. |
| P05 G Library | TC-UC03.1.3-01, TC-UC03.1.3-05 | F10, F12 | After a real Guided pass, toggling the Open guide leaves the serialized worksheet and unlock map unchanged. |
| P06 G Library | TC-UC03.1.2-01, TC-UC03.1.2-INC3-02 | F06, F08 | T starts and stops six prescribed trials. Confirmation advances to conclusions. |
| P07 G direct 3D | TC-UC03.1.2-07, TC-UC03.1.2-INC3-05 | F09, F35 | After a confirmed first row, retry the next reading and reload. Exactly one row survives. |
| P08 G Open Lab | TC-UC03.1.3-02 | F11, F12 | The guide and timer cue follow N. Record with buttons, reload, verify stored N and compare displayed T against t/N to two decimals for 5 and 20. |
| P09 G Open Lab | TC-UC03.1.3-03 | F11 | 0, -1, 2.5 and Infinity mark N invalid and disable Run. |
| P10 G direct Open | TC-UC03.1.3-06 | F10 | A fresh tab is redirected to the introduction. |

M uses VI at 1600×1000 and EN at 1024×768. G uses 1600×1000 by default and 1024×768 for selected N. M and the long G flow bypass WebGL and advance the real solver with a virtual clock. Direct drag uses WebGL. The isolated selected-N test seeds only the session unlock. Button tests exercise recording arithmetic, not human timing accuracy. No external provider or learner participation is implied.

## Execution

Build and lint passed after sorting imports. Vitest passed 417/417. The first focused attempt failed all three new tests because the selectors assumed a mounted reading inside a collapsed stopwatch. The corrected setup opens the instrument first. No product change was required.

[Full run](evidence/SCRUM-101/full.txt) passed 19 with one deliberately skipped duplicate MVP walkthrough and no retries. [Focused rerun](evidence/SCRUM-101/pendulum.txt) passed 6/6 after adding P05 and the P08 guide assertion. These six overlap the full run. P01–P10 passed in the applicable runs. See [VI expanded](evidence/SCRUM-101/guide-vi-Enter.png), [VI collapsed](evidence/SCRUM-101/guide-vi-Space.png), [EN collapsed](evidence/SCRUM-101/guide-en-Enter.png), [EN expanded](evidence/SCRUM-101/guide-en-Space.png) and [manual stop](evidence/SCRUM-101/manual-stop.png).

This is a partial mapping. Global functional coverage is pending reconciliation of all 43 features against actual runs, including backend evidence. The threshold is 35/43 and five distinct scenarios for each of 25 UC units. The display checks do not independently establish learner comprehension, the absence of every possible automatic counter, or scientific approval by Bảo.
