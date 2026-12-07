# In-class Lab 2 — UI test automation of PhysiX with Cypress

| | |
| --- | --- |
| Course | CS300 — Elements of Software Engineering · Phy6 / Group 04 |
| Students | Trần Thiên Phúc (24125076) · Đặng Trần Tuấn Khôi (24125034) · Trần Đặng Lê Huy (24125057) |
| Track | A: Cypress (JavaScript) |
| System under test | PhysiX MVP 1.1, the browser-based 3D physics laboratory for Grade 11 Physics, deployed at <https://physix.physix.workers.dev> (tag `mvp-1.1`, commit `50fc977`) |
| Tool versions | Cypress 15.21.2, @testing-library/cypress, cypress-real-events, cypress-axe 1.7.0 with axe-core 4.14.1, cypress-mochawesome-reporter 5.0.0, Node.js 22.15.0 |
| Browser | Microsoft Edge 158 (Chromium), Windows 11 Pro. The bundled Electron browser is not used: in headless mode it has no WebGL 2.0, so the 3D workspaces cannot render |
| Date | 2026-12-04 |
| Result | **15 test cases, all passed** (20 Cypress tests, because TC-PEN-01 runs 4 data rows). Bonus accessibility checks: 2 passed. **1 defect found** (DEF-01, colour contrast), fixed after submission on branch `phuc/cypress-physix` and verified on a local build |
| Project folder | [`labs/cypress-physix/`](../) ([README](../README.md): install, run and demo) |

## 1. Scope

The slide's example target was the SauceDemo shop. We applied the same six lab tasks to our own application, PhysiX:

| Lab task (slide) | PhysiX equivalent | Test case |
| --- | --- | --- |
| 1. Successful login → page with 6 items | The library opens with 17 experiments; the "available" filter keeps the 2 runnable ones | TC-LIB-01 |
| 2. Failed login → error message | Closing switch K on an unwired circuit is refused with an error message | TC-OHM-01 |
| 3. Add 2 products → badge shows "2" | Record and confirm a reading → the series counter shows "X (1/5)" | TC-OHM-03 |
| 4. Complete checkout → confirmation | The assistant answers a question from built-in guidance | TC-AI-02 |
| 5. Data-driven test with ≥ 3 rows | Pendulum length validation with 4 data rows from a fixture | TC-PEN-01 |
| 6. Bonus: accessibility check (cypress-axe) | axe-core WCAG 2.x A/AA scan of two pages | TC-A11Y-01, TC-A11Y-02 |

The test set covers **5 features with 3 test cases each**:
1. Experiment library
2. Language
3. Simple Pendulum (Guided)
4. Ohm's Law (Guided)
5. Lab assistant

**Out of scope:**
- the full six-trial pendulum flow and the full Ohm's Law flow (both are covered by the project's Playwright suite);
- Open Lab, the PDF report and physics accuracy (covered by the Vitest scientific tests);
- live AI answers (no provider key is configured in MVP 1.1);
- Firefox and Safari.

## 2. Requirements under test

The requirement IDs come from the PhysiX project documents: Vision v2.6 for NFR-U8, the Use-Case Specification v3.0 for UC01 and UC03.x, and SAD v2.7.

| ID | Requirement | Priority |
| --- | --- | --- |
| UC01 | The library lists every documented Grade 11 experiment, shows honestly which ones can be run, and supports search and filters. | High |
| REQ-LANG | Vietnamese is the default UI language; the VI/EN choice is remembered; switching language keeps the learner's data. | High |
| UC03.1 | Simple Pendulum Guided Lab: only the planned settings of the current trial can be run; Open Lab unlocks only after the Guided assessment passes. | High |
| UC03.2 | Ohm's Law Guided Lab: invalid or out-of-order actions are refused with recoverable feedback; a reading is provisional until confirmed; confirmed readings survive a reload in the same session. | High |
| REQ-AI (Level 2) | The assistant knows the experiment and the current step, is advisory only, and the lab stays usable with built-in guidance when the provider is unavailable. | High |
| NFR-U8 | The assistant opens beside the bench, can be used and closed from the keyboard, and returns focus to its trigger. | Medium |
| WCAG 2.x AA | Pages meet WCAG 2.x level A and AA (bonus check). | Medium |

## 3. Approach

- **Tests:** one Cypress spec per feature in `cypress/e2e/`. They run against the live deployment by default; `npm run test:local` targets a local preview instead.
- **Queries:** elements are found by accessible role and name, using Testing Library's `cy.findByRole` (for example the button "Lab assistant"). The tests therefore also check that the controls are labelled for screen readers.
- **Keyboard:** Cypress normally fires synthetic events. The keyboard tests (Enter, Escape) use `cypress-real-events` to send real key presses through the Chrome DevTools Protocol.
- **Language and data:** the custom command `cy.openPhysix(route, locale)` sets the UI language before the page loads. Cypress clears storage between tests, so every test starts with an empty session.
- **Test data:** `cypress/fixtures/pendulum-lengths.json` holds the data rows for TC-PEN-01.
- **Verdicts:** every expected result is an assertion written before the run, and retries are disabled (`retries: 0`).
- **Report:** an HTML report is written to `cypress/reports/index.html` after each run, with screenshots of failures.

## 4. Test cases

Shared precondition for every test case: the browser can reach <https://physix.physix.workers.dev>, starts with empty storage, and has a 1600 × 1000 viewport.

### Feature 1 — Experiment library (`01-library.cy.js`)

| Field | TC-LIB-01: The library lists 17 experiments and the filter keeps the 2 runnable ones |
| --- | --- |
| Requirement | UC01 · Priority: High |
| Preconditions | UI language Vietnamese; the library `/` is open. |
| Test data | Filter "Có thể thực hiện" (Available) |
| Steps | 1. Count the experiment cards. 2. Tick "Có thể thực hiện". 3. Count the cards again. |
| Expected result | Step 1: **17 cards**. Step 3: **2 cards**, "Con lắc đơn" and "Định luật Ohm". |
| Postconditions | No data is stored. |
| Actual result / status | As expected. **Pass** |

| Field | TC-LIB-02: Search ignores Vietnamese accents |
| --- | --- |
| Requirement | UC01 · Priority: Medium |
| Preconditions | UI language Vietnamese; library open. |
| Test data | Search text `con lac` (no accents) |
| Steps | 1. Type the text in "Tìm thí nghiệm". 2. Click "Tìm hiểu thí nghiệm" on the result. |
| Expected result | Exactly **1 card**, "Con lắc đơn"; its introduction page shows the button "Bắt đầu có hướng dẫn". |
| Postconditions | No data is stored. |
| Actual result / status | As expected. **Pass** |

| Field | TC-LIB-03: A planned experiment cannot be started; an unknown lab route returns to the library |
| --- | --- |
| Requirement | UC01 (honest availability) · Priority: Medium |
| Preconditions | UI language English; library open. |
| Test data | Search `sound`; route `/#/experiments/boyle-law` |
| Steps | 1. Search "sound" and open "Explore experiment". 2. Open `/#/experiments/boyle-law` directly. |
| Expected result | Step 1: the button **"Interactive experiment coming soon" is disabled**. Step 2: the app returns to `#/` with all 17 cards. |
| Postconditions | No data is stored. |
| Actual result / status | As expected. **Pass** |

### Feature 2 — Language (`02-language.cy.js`)

| Field | TC-LANG-01: A first visit opens in Vietnamese |
| --- | --- |
| Requirement | REQ-LANG · Priority: High |
| Preconditions | No stored language preference. |
| Test data | — |
| Steps | 1. Open `/`. |
| Expected result | `<html lang="vi">`; the "Ngôn ngữ" selector shows `vi`; the heading "Con lắc đơn" is visible. |
| Postconditions | No preference is stored. |
| Actual result / status | As expected. **Pass** |

| Field | TC-LANG-02: The English choice is remembered after a reload |
| --- | --- |
| Requirement | REQ-LANG · Priority: High |
| Preconditions | No stored preference; library open in Vietnamese. |
| Test data | Language `en` |
| Steps | 1. Choose `en` in "Ngôn ngữ". 2. Reload the page. |
| Expected result | After step 1, `<html lang="en">`. After step 2, the "Language" selector still shows **`en`** and "Simple Pendulum" is visible. |
| Postconditions | Preference `en` is stored in the browser. |
| Actual result / status | As expected. **Pass** |

| Field | TC-LANG-03: Switching language keeps a prepared pendulum length |
| --- | --- |
| Requirement | REQ-LANG (no data loss) · Priority: High |
| Preconditions | Simple Pendulum Guided Lab open in Vietnamese. |
| Test data | Length `0.5` m |
| Steps | 1. Enter 0.5 in "Chiều dài theo mét" and leave the field. 2. Switch the language to `en`. |
| Expected result | The field, now labelled "Length in metres", still shows **0.50**. |
| Postconditions | The prepared length is kept. |
| Actual result / status | As expected. **Pass** |

### Feature 3 — Simple Pendulum, Guided (`03-pendulum.cy.js`)

| Field | TC-PEN-01: Run is enabled only for the planned trial-1 length (data-driven) |
| --- | --- |
| Requirement | UC03.1 · Priority: High · Lab task 5 |
| Preconditions | Pendulum Guided Lab open in English, at trial 1 (planned length 0.50 m). The same procedure runs once for each row of `pendulum-lengths.json`. |
| Test data | D1 `0.5` → shown 0.50, Run **enabled** (planned value)<br>D2 `0.555` → shown 0.555, Run **disabled** (outside the tolerance)<br>D3 `1.0` → shown 1.00, Run **disabled** (allowed range 0.2–1.5 m, but this is trial 2's length)<br>D4 `0.8` → shown 0.80, Run **disabled** (a later trial's length) |
| Steps | For each row: 1. Enter the length in "Length in metres". 2. Leave the field. 3. Check the "Run" button. |
| Expected result | The field shows the row's formatted value, and "Run" is enabled or disabled exactly as the row says. |
| Postconditions | No trial is recorded. |
| Actual result / status | 4 of 4 rows as expected. **Pass** |

| Field | TC-PEN-02: Open Lab cannot be opened before the Guided assessment passes |
| --- | --- |
| Requirement | UC03.1 (Open Lab after Guided) · Priority: High |
| Preconditions | No Guided assessment has passed (empty session). |
| Test data | Route `/#/lab/pendulum/open` |
| Steps | 1. Open the Open Lab route directly. |
| Expected result | Redirect to `#/experiments/simple-pendulum`; the introduction shows **"Start Guided"**. |
| Postconditions | Open Lab stays locked. |
| Actual result / status | As expected. **Pass** |

| Field | TC-PEN-03: The 3D bench and its essential controls are present |
| --- | --- |
| Requirement | UC03.1 · Priority: High |
| Preconditions | Pendulum Guided Lab open in English, in a browser with WebGL 2.0. |
| Test data | — |
| Steps | 1. Wait for the 3D view. 2. Look for the essential controls. |
| Expected result | A visible `<canvas>`; the buttons "Library", "Lab assistant" and "Default view" and the field "Mass in grams" exist; **no** "WebGL unavailable" message. |
| Postconditions | — |
| Actual result / status | As expected. **Pass** |

### Feature 4 — Ohm's Law, Guided (`04-ohms-law.cy.js`)

Shared precondition for this feature: the Ohm's Law Guided Lab is open in Vietnamese and shows "Bước 1" (step 1).

| Field | TC-OHM-01: Switch K cannot close on an unwired bench |
| --- | --- |
| Requirement | UC03.2 (refused invalid action) · Priority: High · Lab task 2 |
| Preconditions | Step 1; no wires connected. |
| Test data | — |
| Steps | 1. Check "Tiếp theo" (Next). 2. Click "Đóng khóa K" (Close switch K). |
| Expected result | "Tiếp theo" is disabled; an alert shows **"Chưa đóng được khóa K…"**; the lab stays at step 1. |
| Postconditions | The circuit is unchanged. |
| Actual result / status | As expected. **Pass** |

| Field | TC-OHM-02: Only the next planned voltage (2 V) can be recorded |
| --- | --- |
| Requirement | UC03.2 (step order) · Priority: High |
| Preconditions | "Nối dây mẫu" (Auto-wire) → Next → "Đóng khóa K" → Next; now at step 3. |
| Test data | Voltage 4 V (the planned next value is 2 V) |
| Steps | 1. Choose 4V. 2. Check "Ghi số liệu" (Record). |
| Expected result | "Ghi số liệu" is **disabled**, and the message "Mức điện áp kế tiếp là 2 V" (the next voltage is 2 V) is shown. |
| Postconditions | No reading is recorded. |
| Actual result / status | As expected. **Pass** |

| Field | TC-OHM-03: A confirmed reading survives a reload, a provisional one does not |
| --- | --- |
| Requirement | UC03.2 (provisional rows, session persistence) · Priority: High · Lab task 3 |
| Preconditions | At step 3, as in TC-OHM-02. |
| Test data | 2 V (record and confirm); 4 V (record only) |
| Steps | 1. Choose 2V, click "Ghi số liệu", then "Xác nhận" (Confirm). 2. Choose 4V and click "Ghi số liệu" without confirming. 3. Reload the page. |
| Expected result | After step 1 the counter shows **"X (1/5)"**. After step 2 there is 1 provisional row. After step 3: still step 3, still **"X (1/5)"**, **no** provisional row, and the next voltage to measure is **4 V**. |
| Postconditions | 1 confirmed reading is kept in the browser session. |
| Actual result / status | As expected. **Pass** |

### Feature 5 — Lab assistant (`05-assistant.cy.js`)

| Field | TC-AI-01: The assistant opens from the keyboard beside the bench |
| --- | --- |
| Requirement | NFR-U8 · Priority: Medium |
| Preconditions | Pendulum Guided Lab open in English. |
| Test data | Real key press Enter |
| Steps | 1. Focus "Lab assistant" (`aria-expanded="false"`). 2. Press Enter. |
| Expected result | The dialog "Lab assistant" is visible; `aria-expanded="true"`; focus moves into the panel; there is **no** modal overlay, so the lab stays usable. |
| Postconditions | The panel is open. |
| Actual result / status | As expected. **Pass** |

| Field | TC-AI-02: Without live AI the assistant answers from built-in guidance |
| --- | --- |
| Requirement | REQ-AI (fallback) · Priority: High · Lab task 4 |
| Preconditions | Pendulum Guided Lab open in English; no AI provider key in production (MVP 1.1). |
| Test data | Suggested question "How does the timer work?"; typed question "Why does length matter?" |
| Steps | 1. Open the assistant. 2. Click the suggested question. 3. Type the question and press Enter. |
| Expected result | Step 2: the answer contains **"start the stopwatch yourself"**. Step 3: the status says **"Live AI is unavailable"**, and the lab stays usable. |
| Postconditions | No simulation value has changed. |
| Actual result / status | As expected. **Pass** |

| Field | TC-AI-03: The Ohm's Law assistant follows the step, never acts on the circuit, and Escape closes it |
| --- | --- |
| Requirement | REQ-AI (context-aware, advisory only), NFR-U8 · Priority: High |
| Preconditions | Ohm's Law Guided Lab open in English. |
| Test data | Real key presses Enter and Escape |
| Steps | 1. Open the assistant with Enter. 2. Click "Auto-wire", then "Next step". 3. Look for action buttons in the panel. 4. Focus a suggested question and press Escape. |
| Expected result | Step 1: the panel shows "Step 1/6". Step 2: it shows **"Step 2/6"**. Step 3: **no** Confirm, Record or Apply button in the panel. Step 4: the panel closes, focus returns to "Lab assistant", and `aria-expanded="false"`. |
| Postconditions | The circuit changed only through the learner's own clicks. |
| Actual result / status | As expected. **Pass** |

### Bonus — Accessibility (`06-accessibility.cy.js`)

| ID | Check | Expected result | Status |
| --- | --- | --- | --- |
| TC-A11Y-01 | axe-core scan of the library (Vietnamese), WCAG 2.x A/AA rules | No critical or serious violations | **Pass** |
| TC-A11Y-02 | axe-core scan of the pendulum Guided Lab, same rules | No critical or serious violations | **Pass** |

In the submitted run on the live mvp-1.1 site, colour contrast was excluded from these two checks because it failed (DEF-01 below). After the fix, the exclusion was removed and both checks pass with all WCAG 2.x A/AA rules on a local build. `npm run test:defects` keeps a contrast-only regression check. Automated rules find only part of the accessibility problems; they do not replace a manual keyboard and screen-reader review.

## 5. Results

| Spec | Test cases | Cypress tests | Passed | Failed |
| --- | --- | --- | --- | --- |
| `01-library.cy.js` | TC-LIB-01 to 03 | 3 | 3 | 0 |
| `02-language.cy.js` | TC-LANG-01 to 03 | 3 | 3 | 0 |
| `03-pendulum.cy.js` | TC-PEN-01 (4 rows), 02, 03 | 6 | 6 | 0 |
| `04-ohms-law.cy.js` | TC-OHM-01 to 03 | 3 | 3 | 0 |
| `05-assistant.cy.js` | TC-AI-01 to 03 | 3 | 3 | 0 |
| `06-accessibility.cy.js` | TC-A11Y-01, 02 (bonus) | 2 | 2 | 0 |
| **Total** | **15 test cases + 2 bonus checks** | **20** | **20** | **0** |

**How these results were obtained:** the test cases did not all pass on the first run. The first runs exposed faults in the test code, which we fixed before recording the results above:
- the Electron browser had no WebGL, so we switched the runs to Edge;
- one button name matched several buttons;
- synthetic key presses did not trigger the keyboard handlers, so we switched to real key presses;
- Cypress's visibility check failed on headings inside a scrolling panel.

None of these faults was in PhysiX.

**Recorded runs:**

| Run | Target | Result | Evidence |
| --- | --- | --- | --- |
| Submitted run, 2026-12-04 | Live site, mvp-1.1 (contrast excluded from the bonus checks) | 20 passed, 0 failed, in one run of `npm test` (55 s) | [`evidence/cypress-run.txt`](evidence/cypress-run.txt), [`evidence/run-report.html`](evidence/run-report.html), [`evidence/run-report-summary.png`](evidence/run-report-summary.png) |
| DEF-01 check, 2026-12-04 | Live site, mvp-1.1 | 2 failed (51 + 13 elements below 4.5:1) | Section 6 |
| After the DEF-01 fix, 2026-12-04 | Local production build (`vite preview`), contrast included | 20 passed, 0 failed; DEF-01 check 2 passed | [`evidence/cypress-run-local-after-DEF-01.txt`](evidence/cypress-run-local-after-DEF-01.txt) |

![HTML run report of the submitted run](evidence/run-report-summary.png)

## 6. Defects found

| Field | DEF-01: Secondary text colour contrast is below WCAG 2.x AA |
| --- | --- |
| Found by | axe-core rule `color-contrast` (WCAG 1.4.3), `cypress/defects/DEF-01-colour-contrast.cy.js` |
| Severity / priority | Medium / Medium. The text is readable, but it fails for users with low vision and on low-quality projectors in classrooms |
| Steps | 1. Open the library (Vietnamese). 2. Run axe with the `color-contrast` rule. Repeat on `/#/lab/pendulum/guided`. |
| Expected | Normal text has a contrast ratio of at least 4.5:1. |
| Actual | **51 elements** on the library page and **13** in the pendulum Guided Lab fail. For example: card descriptions `#7a89a1` on white = 3.54:1; card footers `#9aa4b5` on white = 2.51:1; the "available" filter `#8692a6` on `#f5f7fb` = 2.93:1; filter chips `#66758d` on `#f5f7fb` = 4.35:1. |
| Suggested fix | Darken the grey and blue secondary text colours in the CSS until each is at least 4.5:1, then remove the `color-contrast` exclusion from the bonus checks. |
| Fix | All low-contrast secondary text colours were replaced with `#5f6d84` (at least 4.67:1 on every light surface used), `--muted` became `#5a6880` and `--blue` became `#3462d0` (4.92:1 on the lightest blue tint, 5.52:1 for white text on blue buttons). Files: `physix-platform/src/index.css`, `src/App.css`, `src/features/pendulum-workspace/pendulum-workspace.css` |
| Verification | On a local production build: the DEF-01 check passes on both pages; all 20 Cypress tests pass with contrast included; PhysiX lint and the 141 Vitest tests pass; the project's Playwright E2E suite passes (13 passed, 1 skipped placeholder, Edge 158). The Ohm's Law workspace was not scanned for contrast |
| Status | **Fixed, not yet deployed.** The live site keeps the old colours until the branch is merged to `main`, which deploys automatically |

## 7. Limitations

- The tests run against the live deployment. A redeploy that changes texts or labels can make a test fail without a real defect.
- Only Edge 158 (Chromium) was used. Electron cannot render the 3D workspaces in headless mode; Firefox and Safari were not tested.
- The tests check behaviour in the user interface, not physics accuracy. Physics accuracy is covered by the project's 141 Vitest tests.
- `npm audit` reports moderate advisories in development-only dependencies (glob and minimatch, pulled in by the report generator). They do not affect PhysiX.

## Revision history

| Version | Date | Author | Changes |
| --- | --- | --- | --- |
| 1.0 | 2026-12-04 | Trần Thiên Phúc, Đặng Trần Tuấn Khôi, Trần Đặng Lê Huy | Submitted version: 15 test cases, results, DEF-01 found |
| 1.1 | 2026-12-04 | Trần Thiên Phúc | After submission: one combined run recorded with evidence; DEF-01 fixed and verified on a local build; contrast re-enabled in the bonus checks |
| 1.2 | 2026-12-07 | Trần Thiên Phúc | Re-run after the laboratory UX update (commit d479490: shared workspace shell, docked collapsible panels, specific wiring messages). No test case changed: the accessible names the tests use were kept. On a local production build in Edge 158: 20/20 tests and the DEF-01 contrast check 2/2 pass. The first run of the bonus accessibility check failed on the new layout (a low-contrast heading and a non-focusable scroll panel); both were fixed in the application before the commit. |
